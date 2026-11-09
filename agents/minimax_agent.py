import math
import random
from .base_agent import BaseAgent

class MinimaxAgent(BaseAgent):
    def __init__(self, depth=4, name="Minimax"):
        super().__init__(name)
        self.depth = depth
        self._ctx_gs = None
        self._windows = []
        self._cell_windows = {}
        self._cell_weight = []

    # ------------------------------------------------------------------
    # v1.4.2: per-turn precomputation (windows are static for a given board
    # geometry + walls, so we build them ONCE instead of at every leaf node)
    # ------------------------------------------------------------------
    def _prepare(self, gs):
        windows = []
        for r in range(gs.rows):
            for c in range(gs.cols - gs.win_h + 1):
                if not any(gs.is_edge_blocked(r, c + i - 1, r, c + i) for i in range(1, gs.win_h)):
                    windows.append((gs.win_h, tuple((r, c + i) for i in range(gs.win_h))))
        for r in range(gs.rows - gs.win_v + 1):
            for c in range(gs.cols):
                if not any(gs.is_edge_blocked(r + i - 1, c, r + i, c) for i in range(1, gs.win_v)):
                    windows.append((gs.win_v, tuple((r + i, c) for i in range(gs.win_v))))
        for r in range(gs.rows - gs.win_d + 1):
            for c in range(gs.cols - gs.win_d + 1):
                if not any(gs.is_diagonal_blocked(r + i - 1, c + i - 1, r + i, c + i) for i in range(1, gs.win_d)):
                    windows.append((gs.win_d, tuple((r + i, c + i) for i in range(gs.win_d))))
        for r in range(gs.win_d - 1, gs.rows):
            for c in range(gs.cols - gs.win_d + 1):
                if not any(gs.is_diagonal_blocked(r - i + 1, c + i - 1, r - i, c + i) for i in range(1, gs.win_d)):
                    windows.append((gs.win_d, tuple((r - i, c + i) for i in range(gs.win_d))))
        cell_windows = {(r, c): [] for r in range(gs.rows) for c in range(gs.cols)}
        for w in windows:
            for rc in w[1]:
                cell_windows[rc].append(w)
        center_c = (gs.cols - 1) / 2.0
        center_r = (gs.rows - 1) / 2.0
        weights = []
        for r in range(gs.rows):
            for c in range(gs.cols):
                dist = abs(c - center_c) + (abs(r - center_r) / gs.rows)
                weights.append((r, c, max(0.0, 1.5 - dist)))
        self._windows = windows
        self._cell_windows = cell_windows
        self._cell_weight = [w for w in weights if w[2] > 0]
        self._ctx_gs = gs

    def _priority(self, board, r, c, me, opp):
        """Cheap tactical priority of playing (r, c) for `me` (used for move ordering)."""
        p = 0.0
        for wlen, coords in self._cell_windows[(r, c)]:
            mc = 0
            oc = 0
            for rr, cc in coords:
                v = board[rr][cc]
                if v == me:
                    mc += 1
                elif v == opp:
                    oc += 1
            if mc and oc:
                continue
            if mc:
                p += 2000.0 if mc == wlen - 1 else (60.0 if mc == wlen - 2 else 6.0)
            elif oc:
                p += 1000.0 if oc == wlen - 1 else (50.0 if oc == wlen - 2 else 5.0)
            else:
                p += 1.0
        return p

    def _eval(self, board, ai_team, human_team):
        score = 0.0
        for wlen, coords in self._windows:
            a = 0
            h = 0
            for r, c in coords:
                v = board[r][c]
                if v == ai_team:
                    a += 1
                elif v == human_team:
                    h += 1
            if a and h:
                continue
            if a:
                score += 35.0 if a == wlen - 1 else (12.0 if a == wlen - 2 else (2.0 if a == 1 else a * 2.0))
            elif h:
                score -= 40.0 if h == wlen - 1 else (14.0 if h == wlen - 2 else (2.5 if h == 1 else h * 2.5))
        for r, c, w in self._cell_weight:
            v = board[r][c]
            if v == ai_team:
                score += w
            elif v == human_team:
                score -= w
        return max(-85.0, min(85.0, score))

    @staticmethod
    def _expand(gs, avail, r, c):
        """Place-bookkeeping for the proximity move set. Returns cells newly added."""
        added = []
        board = gs.board
        for dr in (-1, 0, 1):
            nr = r + dr
            if nr < 0 or nr >= gs.rows:
                continue
            for dc in (-1, 0, 1):
                nc = c + dc
                if 0 <= nc < gs.cols and board[nr][nc] == 0 and (nr, nc) not in avail:
                    avail.add((nr, nc))
                    added.append((nr, nc))
        avail.discard((r, c))
        return added

    def get_move(self, game_state, player_id: int):
        moves = game_state.get_available_moves()
        if not moves or game_state.check_win()[0] != 0:
            return None

        self._prepare(game_state)
        human_team = 1 if player_id == 2 else 2
        random.shuffle(moves)  # random tie-breaking among equal-priority moves
        moves.sort(key=lambda rc: self._priority(game_state.board, rc[0], rc[1], player_id, human_team), reverse=True)

        avail = set(moves)
        best_eval = -math.inf
        best_move = None
        alpha = -math.inf
        beta = math.inf

        for r, c in moves:
            game_state.board[r][c] = player_id
            added = self._expand(game_state, avail, r, c)
            eval_score = self._search(game_state, self.depth - 1, False, alpha, beta, player_id, human_team, (r, c), avail)
            avail.add((r, c))
            for a in added:
                avail.discard(a)
            game_state.board[r][c] = 0

            if eval_score > best_eval:
                best_eval = eval_score
                best_move = (r, c)
            alpha = max(alpha, eval_score)

        if best_move is None and moves:
            best_move = moves[0]
        return best_move

    def _search(self, gs, depth, is_max, alpha, beta, ai_team, human_team, last_move, avail):
        winner, _ = gs.check_win_from(last_move[0], last_move[1])
        if winner == ai_team:
            return 100 + depth
        elif winner == human_team:
            return -100 - depth
        if depth == 0:
            return self._eval(gs.board, ai_team, human_team)
        if not avail:
            return 0

        me, opp = (ai_team, human_team) if is_max else (human_team, ai_team)
        board = gs.board
        ordered = sorted(avail, key=lambda rc: self._priority(board, rc[0], rc[1], me, opp), reverse=True)

        if is_max:
            best = -math.inf
            for r, c in ordered:
                board[r][c] = me
                added = self._expand(gs, avail, r, c)
                v = self._search(gs, depth - 1, False, alpha, beta, ai_team, human_team, (r, c), avail)
                avail.add((r, c))
                for a in added:
                    avail.discard(a)
                board[r][c] = 0
                if v > best:
                    best = v
                if v > alpha:
                    alpha = v
                if beta <= alpha:
                    break
            return best
        best = math.inf
        for r, c in ordered:
            board[r][c] = me
            added = self._expand(gs, avail, r, c)
            v = self._search(gs, depth - 1, True, alpha, beta, ai_team, human_team, (r, c), avail)
            avail.add((r, c))
            for a in added:
                avail.discard(a)
            board[r][c] = 0
            if v < best:
                best = v
            if v < beta:
                beta = v
            if beta <= alpha:
                break
        return best

    def evaluate_board(self, game_state, ai_team: int, human_team: int) -> float:
        """Positional heuristic (open windows + center control), clamped to (-85, +85)."""
        self._prepare(game_state)
        return self._eval(game_state.board, ai_team, human_team)

    def minimax(self, game_state, depth, is_maximizing, alpha, beta, ai_team, human_team, last_move=None):
        """Backward-compatible entry point (used by LLM pre-eval and Pie-Rule swap evaluation)."""
        if self._ctx_gs is not game_state:
            self._prepare(game_state)
        if last_move is None:
            winner, _ = game_state.check_win()
            if winner == ai_team:
                return 100 + depth
            if winner == human_team:
                return -100 - depth
            if depth == 0:
                return self._eval(game_state.board, ai_team, human_team)
            avail = set(game_state.get_available_moves())
            if not avail:
                return 0
            me, opp = (ai_team, human_team) if is_maximizing else (human_team, ai_team)
            best = -math.inf if is_maximizing else math.inf
            for r, c in sorted(avail, key=lambda rc: self._priority(game_state.board, rc[0], rc[1], me, opp), reverse=True):
                game_state.board[r][c] = me
                local = set(avail)
                self._expand(game_state, local, r, c)
                v = self._search(game_state, depth - 1, not is_maximizing, alpha, beta, ai_team, human_team, (r, c), local)
                game_state.board[r][c] = 0
                if is_maximizing:
                    best = max(best, v); alpha = max(alpha, v)
                else:
                    best = min(best, v); beta = min(beta, v)
                if beta <= alpha:
                    break
            return best
        avail = set(game_state.get_available_moves())
        return self._search(game_state, depth, is_maximizing, alpha, beta, ai_team, human_team, last_move, avail)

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
