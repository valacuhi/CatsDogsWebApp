import math
import random
from .base_agent import BaseAgent

class MinimaxAgent(BaseAgent):
    def __init__(self, depth=4, name="Minimax"):
        super().__init__(name)
        self.depth = depth

    def get_move(self, game_state, player_id: int):
        best_eval = -math.inf
        best_move = None
        moves = game_state.get_available_moves()
        
        if not moves or game_state.check_win()[0] != 0:
            return None
            
        random.shuffle(moves)
        alpha = -math.inf
        beta = math.inf
        human_team = 1 if player_id == 2 else 2
        
        for r, c in moves:
            game_state.board[r][c] = player_id
            eval_score = self.minimax(game_state, self.depth - 1, False, alpha, beta, player_id, human_team)
            game_state.board[r][c] = 0
            
            if eval_score > best_eval:
                best_eval = eval_score
                best_move = (r, c)
            alpha = max(alpha, eval_score)
            
        if best_move is None and moves:
            best_move = moves[0]
            
        return best_move

    def minimax(self, game_state, depth, is_maximizing, alpha, beta, ai_team, human_team):
        winner, _ = game_state.check_win()
        if winner == ai_team:
            return 100 + depth  # AI wins
        elif winner == human_team:
            return -100 - depth # Human wins
        elif game_state.is_draw():
            return 0
        
        if depth == 0:
            return 0
            
        moves = game_state.get_available_moves()
        if not moves:
            return 0

        if is_maximizing:
            max_eval = -math.inf
            for r, c in moves:
                game_state.board[r][c] = ai_team
                eval_score = self.minimax(game_state, depth - 1, False, alpha, beta, ai_team, human_team)
                game_state.board[r][c] = 0
                max_eval = max(max_eval, eval_score)
                alpha = max(alpha, eval_score)
                if beta <= alpha:
                    break
            return max_eval
        else:
            min_eval = math.inf
            for r, c in moves:
                game_state.board[r][c] = human_team
                eval_score = self.minimax(game_state, depth - 1, True, alpha, beta, ai_team, human_team)
                game_state.board[r][c] = 0
                min_eval = min(min_eval, eval_score)
                beta = min(beta, eval_score)
                if beta <= alpha:
                    break
            return min_eval

    def _invert_board(self, game_state):
        """Invert all placed stones (1 <-> 2) in-place."""
        for rr in range(game_state.rows):
            for cc in range(game_state.cols):
                if game_state.board[rr][cc] == 1:
                    game_state.board[rr][cc] = 2
                elif game_state.board[rr][cc] == 2:
                    game_state.board[rr][cc] = 1

    def should_swap(self, game_state, player_id: int, pie_stage: str) -> bool:
        """
        Game-theoretic Pie Rule swap decision via dual branch Minimax evaluation.
        Compares eval_keep (play as current team from this position) vs
        eval_swap (after inverting all board marks, play as the opponent's team).
        Returns True if swapping is the better strategic choice.
        """
        opponent_id = 1 if player_id == 2 else 2
        eval_depth = min(self.depth - 1, 3)  # cap to avoid excessive latency on deep settings

        # --- Branch 1: Keep Role (stay as player_id, find best next move) ---
        eval_keep = -math.inf
        for r, c in game_state.get_available_moves():
            game_state.board[r][c] = player_id
            score = self.minimax(game_state, eval_depth, False, -math.inf, math.inf, player_id, opponent_id)
            game_state.board[r][c] = 0
            eval_keep = max(eval_keep, score)

        # --- Branch 2: Swap Move (invert all stones, play as opponent_id's team) ---
        self._invert_board(game_state)
        eval_swap = -math.inf
        swapped_as = opponent_id  # AI will be this team after swap
        swapped_vs = player_id
        for r, c in game_state.get_available_moves():
            game_state.board[r][c] = swapped_as
            score = self.minimax(game_state, eval_depth, False, -math.inf, math.inf, swapped_as, swapped_vs)
            game_state.board[r][c] = 0
            eval_swap = max(eval_swap, score)

        # Restore original board
        self._invert_board(game_state)

        return eval_swap > eval_keep
