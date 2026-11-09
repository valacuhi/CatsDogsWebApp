import os
import requests
import json
import re
from dotenv import load_dotenv
from .base_agent import BaseAgent
from .minimax_agent import MinimaxAgent

load_dotenv()

class LLMAgent(BaseAgent):
    def __init__(self, provider="OpenRouter", model_name="google/gemini-2.5-flash-lite", temperature=0.2, timeout=12, prompt_prefix="", fallback_enabled=True, minimax_depth=4, name="LLMAgent"):
        super().__init__(name)
        self.provider = provider
        self.model_name = model_name
        self.temperature = float(temperature)
        self.timeout = int(timeout)
        self.prompt_prefix = prompt_prefix
        self.fallback_enabled = fallback_enabled
        self.minimax_depth = int(minimax_depth)
        self.last_fallback_used = None

    def get_evaluated_moves(self, game_state, player_id, depth=None):
        if depth is None:
            depth = min(self.minimax_depth, 4)
        moves = game_state.get_available_moves()
        evals = []
        mm = MinimaxAgent(depth=depth)
        human_team = 1 if player_id == 2 else 2
        
        for r, c in moves:
            game_state.board[r][c] = player_id
            score = mm.minimax(game_state, depth - 1, False, -float('inf'), float('inf'), player_id, human_team, last_move=(r, c))
            game_state.board[r][c] = 0
            if score > 50:
                score += 100
            evals.append(((r, c), score))
        evals.sort(key=lambda x: x[1], reverse=True)
        return evals

    def format_walls(self, walls):
        if not walls:
            return "None (Open board with no obstacle walls)"
        wall_lines = []
        for w in sorted(walls):
            if len(w) == 4:
                wall_lines.append(f"Barrier between cell ({w[0]},{w[1]}) and cell ({w[2]},{w[3]})")
            elif len(w) == 2:
                wall_lines.append(f"Barrier between cell ({w[0][0]},{w[0][1]}) and cell ({w[1][0]},{w[1][1]})")
        return "\n".join(wall_lines)

    def format_board(self, board):
        symbols = {0: '.', 1: 'C', 2: 'D'}
        rows_str = []
        for r in range(len(board)):
            row = [symbols[board[r][c]] for c in range(len(board[0]))]
            rows_str.append(f"Row {r:02d}: " + "  ".join(row))
        return "\n".join(rows_str)

    def parse_move_from_text(self, text: str, legal_moves):
        # 1. Check for MOVE: r, c
        match = re.search(r"MOVE:\s*(\d+),\s*(\d+)", text, re.IGNORECASE)
        if match:
            r, c = int(match.group(1)), int(match.group(2))
            if (r, c) in legal_moves:
                return (r, c)

        # 2. Check for tuple format (r, c)
        match_tuple = re.findall(r"\((\d+),\s*(\d+)\)", text)
        for r_str, c_str in reversed(match_tuple):
            r, c = int(r_str), int(c_str)
            if (r, c) in legal_moves:
                return (r, c)

        # 3. Check for JSON format {"row": r, "col": c}
        match_json = re.search(r'\{[^{}]*"row"\s*:\s*(\d+)[^{}]*"col"\s*:\s*(\d+)[^{}]*\}', text, re.IGNORECASE)
        if match_json:
            r, c = int(match_json.group(1)), int(match_json.group(2))
            if (r, c) in legal_moves:
                return (r, c)

        return None

    def get_move(self, game_state, player_id: int):
        self.last_fallback_used = None
        evals = self.get_evaluated_moves(game_state, player_id)
        if not evals:
            return None
        
        legal_moves = [m[0] for m in evals]
        safe = [m for m, s in evals if s > -50] or legal_moves
        m_str = "\n".join([f"({r}, {c}) [{'Advantageous' if s>0 else 'Safe'}]" for (r,c), s in evals if (r,c) in safe][:7])
        
        player_symbol = 'C' if player_id == 1 else 'D'
        opponent_symbol = 'D' if player_id == 1 else 'C'
        
        walls_info = self.format_walls(getattr(game_state, "walls", []))

        prompt = f"""You are the "Grandmaster AI" playing a specialized {game_state.rows}x{game_state.cols} version of Tic-Tac-Toe (Cats vs Dogs).
You are playing as '{player_symbol}'. The opponent is '{opponent_symbol}'. Empty spaces are '.'.

{self.prompt_prefix}

Winning Conditions:
- Horizontal win requires {game_state.win_h} in a row.
- Vertical win requires {game_state.win_v} in a column.
- Diagonal win requires {game_state.win_d} in a diagonal line.

Terrain Obstacles (Bone Walls 🦴):
A bone wall placed between adjacent cells blocks horizontal and vertical connections across that boundary.
Diagonal lines are blocked only if 2 or more bone walls meet at that shared corner vertex.
Active Bone Walls:
{walls_info}

Current Board State:
{self.format_board(game_state.board)}

{"[OPPONENT LAST MOVE] Row " + str(game_state.last_move[0]) + ", Column " + str(game_state.last_move[1]) if game_state.last_move else ""}

Top Recommended Legal Moves (Row, Column):
{m_str}

Instructions:
1. Choose the best legal move from the recommended options (taking care not to play into paths blocked by Bone Walls).
2. Write down your brief strategy reasoning.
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
                response = requests.post(url, headers=headers, json=data, timeout=self.timeout)
                if response.status_code != 200:
                    err_msg = f"HTTP {response.status_code}: {response.text[:120]}"
                    raise ValueError(err_msg)
                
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
                response = requests.post(url, json=data, timeout=self.timeout)
                response.raise_for_status()
                result_text = response.json()["message"]["content"]
            else:
                raise ValueError(f"Unsupported AI Provider: {self.provider}")

            # Parse move from text response
            move = self.parse_move_from_text(result_text, legal_moves)
            if move:
                return move
            
            error_details = f"Unparseable LLM output: '{result_text[:80]}...'"
            if self.fallback_enabled:
                self.last_fallback_used = f"Minimax(d={self.minimax_depth})"
                mm = MinimaxAgent(depth=self.minimax_depth)
                return mm.get_move(game_state, player_id)
            else:
                raise ValueError(error_details)

        except Exception as e:
            err_str = str(e)
            print(f"LLMAgent Error ({self.model_name}): {err_str}")
            if self.fallback_enabled:
                self.last_fallback_used = f"Minimax(d={self.minimax_depth})"
                mm = MinimaxAgent(depth=self.minimax_depth)
                return mm.get_move(game_state, player_id)
            else:
                raise ValueError(f"LLM API Error: {err_str}")
