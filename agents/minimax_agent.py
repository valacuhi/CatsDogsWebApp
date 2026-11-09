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
            eval_score = self.minimax(game_state, self.depth - 1, False, alpha, beta, player_id, human_team, last_move=(r, c))
            game_state.board[r][c] = 0
            
            if eval_score > best_eval:
                best_eval = eval_score
                best_move = (r, c)
            alpha = max(alpha, eval_score)
            
        if best_move is None and moves:
            best_move = moves[0]
            
        return best_move

    def evaluate_board(self, game_state, ai_team: int, human_team: int) -> float:
        """
        Positional heuristic evaluation at depth == 0.
        Scores unblocked potential lines (skipping lines cut by Bone Walls) and center control.
        Clamped strictly to (-85, +85) so terminal wins (+100) always dominate.
        """
        score = 0.0

        # Helper to score a window of length win_len
        def score_window(counts, win_len):
            ai_count = counts.get(ai_team, 0)
            human_count = counts.get(human_team, 0)
            if ai_count > 0 and human_count > 0:
                return 0.0 # Contested, nobody can win through this window
            if ai_count > 0:
                if ai_count == win_len - 1:
                    return 35.0
                elif ai_count == win_len - 2:
                    return 12.0
                elif ai_count == 1:
                    return 2.0
                return float(ai_count * 2)
            elif human_count > 0:
                # Slightly higher defensive penalty to block opponent threats
                if human_count == win_len - 1:
                    return -40.0
                elif human_count == win_len - 2:
                    return -14.0
                elif human_count == 1:
                    return -2.5
                return float(-human_count * 2.5)
            return 0.0

        # 1. Horizontal windows (win_h)
        for r in range(game_state.rows):
            for c in range(game_state.cols - game_state.win_h + 1):
                blocked = False
                counts = {}
                for i in range(game_state.win_h):
                    if i > 0 and game_state.is_edge_blocked(r, c + i - 1, r, c + i):
                        blocked = True
                        break
                    v = game_state.board[r][c + i]
                    counts[v] = counts.get(v, 0) + 1
                if not blocked:
                    score += score_window(counts, game_state.win_h)

        # 2. Vertical windows (win_v)
        for r in range(game_state.rows - game_state.win_v + 1):
            for c in range(game_state.cols):
                blocked = False
                counts = {}
                for i in range(game_state.win_v):
                    if i > 0 and game_state.is_edge_blocked(r + i - 1, c, r + i, c):
                        blocked = True
                        break
                    v = game_state.board[r + i][c]
                    counts[v] = counts.get(v, 0) + 1
                if not blocked:
                    score += score_window(counts, game_state.win_v)

        # 3. Down-Right Diagonal windows (win_d)
        for r in range(game_state.rows - game_state.win_d + 1):
            for c in range(game_state.cols - game_state.win_d + 1):
                blocked = False
                counts = {}
                for i in range(game_state.win_d):
                    if i > 0 and game_state.is_diagonal_blocked(r + i - 1, c + i - 1, r + i, c + i):
                        blocked = True
                        break
                    v = game_state.board[r + i][c + i]
                    counts[v] = counts.get(v, 0) + 1
                if not blocked:
                    score += score_window(counts, game_state.win_d)

        # 4. Up-Right Diagonal windows (win_d)
        for r in range(game_state.win_d - 1, game_state.rows):
            for c in range(game_state.cols - game_state.win_d + 1):
                blocked = False
                counts = {}
                for i in range(game_state.win_d):
                    if i > 0 and game_state.is_diagonal_blocked(r - i + 1, c + i - 1, r - i, c + i):
                        blocked = True
                        break
                    v = game_state.board[r - i][c + i]
                    counts[v] = counts.get(v, 0) + 1
                if not blocked:
                    score += score_window(counts, game_state.win_d)

        # 5. Center-Column / Active Corridor bonus
        center_c = (game_state.cols - 1) / 2.0
        center_r = (game_state.rows - 1) / 2.0
        for r in range(game_state.rows):
            for c in range(game_state.cols):
                val = game_state.board[r][c]
                if val != 0:
                    dist = abs(c - center_c) + (abs(r - center_r) / game_state.rows)
                    pos_val = max(0.0, 1.5 - dist)
                    if val == ai_team:
                        score += pos_val
                    elif val == human_team:
                        score -= pos_val

        return max(-85.0, min(85.0, score))

    def minimax(self, game_state, depth, is_maximizing, alpha, beta, ai_team, human_team, last_move=None):
        winner, _ = game_state.check_win(last_move=last_move)
        if winner == ai_team:
            return 100 + depth  # AI wins
        elif winner == human_team:
            return -100 - depth # Human wins
        elif game_state.is_draw():
            return 0
        
        if depth == 0:
            return self.evaluate_board(game_state, ai_team, human_team)
            
        moves = game_state.get_available_moves()
        if not moves:
            return 0

        if is_maximizing:
            max_eval = -math.inf
            for r, c in moves:
                game_state.board[r][c] = ai_team
                eval_score = self.minimax(game_state, depth - 1, False, alpha, beta, ai_team, human_team, last_move=(r, c))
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
                eval_score = self.minimax(game_state, depth - 1, True, alpha, beta, ai_team, human_team, last_move=(r, c))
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
