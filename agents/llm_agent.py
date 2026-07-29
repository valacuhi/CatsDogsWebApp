import os
import requests
import re
from dotenv import load_dotenv
from .base_agent import BaseAgent
from .minimax_agent import MinimaxAgent

load_dotenv()

class LLMAgent(BaseAgent):
    def __init__(self, provider="OpenRouter", model_name="google/gemini-2.5-flash", temperature=0.2, prompt_prefix="", fallback_enabled=True, name="LLMAgent"):
        super().__init__(name)
        self.provider = provider
        self.model_name = model_name
        self.temperature = float(temperature)
        self.prompt_prefix = prompt_prefix
        self.fallback_enabled = fallback_enabled
        self.last_fallback_used = None

    def get_evaluated_moves(self, game_state, player_id, depth=2):
        moves = game_state.get_available_moves()
        evals = []
        mm = MinimaxAgent(depth=depth)
        human_team = 1 if player_id == 2 else 2
        
        for r, c in moves:
            game_state.board[r][c] = player_id
            score = mm.minimax(game_state, depth - 1, False, -float('inf'), float('inf'), player_id, human_team)
            game_state.board[r][c] = 0
            if score > 50:
                score += 100 # Emphasize winning
            evals.append(((r, c), score))
        evals.sort(key=lambda x: x[1], reverse=True)
        return evals

    def format_board(self, board):
        symbols = {0: '.', 1: 'C', 2: 'D'}
        rows_str = []
        for r in range(len(board)):
            row = [symbols[board[r][c]] for c in range(len(board[0]))]
            rows_str.append(f"Row {r:02d}: " + "  ".join(row))
        return "\n".join(rows_str)

    def get_move(self, game_state, player_id: int):
        self.last_fallback_used = None
        evals = self.get_evaluated_moves(game_state, player_id, depth=2)
        if not evals:
            return None
        
        safe = [m for m, s in evals if s > -50] or [m for m, s in evals]
        m_str = "\n".join([f"({r}, {c}) [{'Advantageous' if s>0 else 'Safe'}]" for (r,c), s in evals if (r,c) in safe][:7])
        
        player_symbol = 'C' if player_id == 1 else 'D'
        opponent_symbol = 'D' if player_id == 1 else 'C'
        
        prompt = f"""You are the "Grandmaster AI" playing a specialized {game_state.rows}x{game_state.cols} version of Tic-Tac-Toe (Cats vs Dogs).
You are playing as '{player_symbol}'. The opponent is '{opponent_symbol}'. Empty spaces are '.'.

{self.prompt_prefix}

Winning Conditions:
- Horizontal win require {game_state.win_h} in a row.
- Vertical win require {game_state.win_v} in a column.
- Diagonal win require {game_state.win_d} in a diagonal line.

Current Board State:
{self.format_board(game_state.board)}

{"[OPPONENT LAST MOVE] Row " + str(game_state.last_move[0]) + ", Column " + str(game_state.last_move[1]) if game_state.last_move else ""}

Top Recommended Legal Moves (Row, Column):
{m_str}

Instructions:
1. Choose the best legal move from the recommended options or board state.
2. Provide your brief strategy reasoning.
3. Your VERY LAST LINE must strictly format the move as:
"MOVE: r, c" (where r is row index, c is column index).
"""
        try:
            result_text = ""
            if self.provider == "OpenRouter":
                api_key = os.environ.get("OPENROUTER_API_KEY")
                if not api_key:
                    raise ValueError("OPENROUTER_API_KEY not found in environment.")
                url = "https://openrouter.ai/api/v1/chat/completions"
                headers = {
                    "Content-Type": "application/json",
                    "Authorization": f"Bearer {api_key}",
                    "HTTP-Referer": "http://15.204.82.82:8004",
                    "X-Title": "CatDogs AI Workbench"
                }
                data = {
                    "model": self.model_name,
                    "messages": [{"role": "user", "content": prompt}],
                    "temperature": self.temperature
                }
                response = requests.post(url, headers=headers, json=data, timeout=12)
                response.raise_for_status()
                res_json = response.json()
                result_text = res_json["choices"][0]["message"]["content"]

            elif self.provider == "Local Ollama":
                url = "http://localhost:11434/api/chat"
                data = {
                    "model": self.model_name,
                    "messages": [{"role": "user", "content": prompt}],
                    "stream": False,
                    "options": {"temperature": self.temperature}
                }
                response = requests.post(url, json=data, timeout=10)
                response.raise_for_status()
                result_text = response.json()["message"]["content"]
            else:
                raise ValueError(f"Unsupported AI Provider: {self.provider}")

            # Parse move from text response
            match = re.search(r"MOVE:\s*(\d+),\s*(\d+)", result_text, re.IGNORECASE)
            if match:
                r, c = int(match.group(1)), int(match.group(2))
                raw_moves = [m[0] for m in evals]
                if (r, c) in raw_moves:
                    return (r, c)
            
            print(f"LLMAgent formatting mismatch: {result_text[:100]}")
            if self.fallback_enabled:
                self.last_fallback_used = "Minimax(d=4)"
                mm = MinimaxAgent(depth=4)
                return mm.get_move(game_state, player_id)
            else:
                raise ValueError("LLM returned unparseable move format.")

        except Exception as e:
            print(f"LLMAgent API Exception ({self.provider}): {e}")
            if self.fallback_enabled:
                self.last_fallback_used = "Minimax(d=4)"
                mm = MinimaxAgent(depth=4)
                return mm.get_move(game_state, player_id)
            else:
                raise ValueError(f"Connection error to {self.provider}: {e}")
