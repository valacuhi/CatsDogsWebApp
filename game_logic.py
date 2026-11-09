import math
import random
from typing import Set, Tuple, List, Optional

class GameState:
    def __init__(self, rows=15, cols=3, win_v=4, win_h=3, win_d=3, starting_player=1, walls=None):
        self.rows = rows
        self.cols = cols
        self.win_v = win_v
        self.win_h = win_h
        self.win_d = win_d
        # 0 = Empty, 1 = Cat (Player 1), 2 = Dog (Player 2 / AI)
        self.board = [[0 for _ in range(self.cols)] for _ in range(self.rows)]
        self.current_turn = starting_player
        self.last_move = None
        self.move_count = 0
        self.pie_swapped = False
        # Set of canonical edge tuples: ((r1, c1), (r2, c2)) with (r1, c1) < (r2, c2)
        self.walls: Set[Tuple[Tuple[int, int], Tuple[int, int]]] = set()
        if walls:
            for w in walls:
                if len(w) == 4:
                    self.add_wall(w[0], w[1], w[2], w[3])
                elif len(w) == 2:
                    self.add_wall(w[0][0], w[0][1], w[1][0], w[1][1])

    @staticmethod
    def _canonical_edge(r1: int, c1: int, r2: int, c2: int) -> Tuple[Tuple[int, int], Tuple[int, int]]:
        p1 = (r1, c1)
        p2 = (r2, c2)
        return (p1, p2) if p1 < p2 else (p2, p1)

    def add_wall(self, r1: int, c1: int, r2: int, c2: int) -> bool:
        """Adds an orthogonal barrier wall between adjacent cells (r1, c1) and (r2, c2)."""
        if abs(r1 - r2) + abs(c1 - c2) != 1:
            return False
        if not (0 <= r1 < self.rows and 0 <= c1 < self.cols and 0 <= r2 < self.rows and 0 <= c2 < self.cols):
            return False
        edge = self._canonical_edge(r1, c1, r2, c2)
        self.walls.add(edge)
        return True

    def remove_wall(self, r1: int, c1: int, r2: int, c2: int) -> bool:
        edge = self._canonical_edge(r1, c1, r2, c2)
        if edge in self.walls:
            self.walls.remove(edge)
            return True
        return False

    def is_edge_blocked(self, r1: int, c1: int, r2: int, c2: int) -> bool:
        """Checks if a direct orthogonal step between adjacent cells is blocked by a wall."""
        return self._canonical_edge(r1, c1, r2, c2) in self.walls

    def is_diagonal_blocked(self, r1: int, c1: int, r2: int, c2: int) -> bool:
        """
        Checks if a diagonal step between (r1, c1) and (r2, c2) is blocked.
        A diagonal is ONLY blocked if 2 or more touching/cornered walls meet at the shared vertex.
        """
        dr = r2 - r1
        dc = c2 - c1
        if abs(dr) != 1 or abs(dc) != 1:
            return False

        min_r, max_r = min(r1, r2), max(r1, r2)
        min_c, max_c = min(c1, c2), max(c1, c2)

        # 4 edges touching the vertex between (min_r, min_c), (min_r, max_c), (max_r, min_c), (max_r, max_c)
        h1 = self._canonical_edge(min_r, min_c, max_r, min_c)  # Left horizontal wall
        h2 = self._canonical_edge(min_r, max_c, max_r, max_c)  # Right horizontal wall
        v1 = self._canonical_edge(min_r, min_c, min_r, max_c)  # Top vertical wall
        v2 = self._canonical_edge(max_r, min_c, max_r, max_c)  # Bottom vertical wall

        touching_count = sum(1 for e in (h1, h2, v1, v2) if e in self.walls)
        return touching_count >= 2

    def reset(self, starting_player=1, preserve_walls=True):
        self.board = [[0 for _ in range(self.cols)] for _ in range(self.rows)]
        self.current_turn = starting_player
        self.last_move = None
        self.move_count = 0
        self.pie_swapped = False
        if not preserve_walls:
            self.walls.clear()

    def make_move(self, r: int, c: int, player: int) -> bool:
        if 0 <= r < self.rows and 0 <= c < self.cols and self.board[r][c] == 0:
            self.board[r][c] = player
            self.last_move = (r, c)
            self.move_count += 1
            return True
        return False

    def pie_swap(self, next_turn: int = 1) -> bool:
        """
        Executes Pie Rule mark inversion.
        - If move_count == 1: inverts the single placed stone (1 -> 2 or 2 -> 1) and sets current_turn to next_turn (default 1).
        - If move_count >= 2: inverts ALL occupied stones (1 <-> 2) and sets current_turn to next_turn (default 1).
        """
        if self.move_count == 0 or self.pie_swapped:
            return False

        if self.move_count == 1:
            for r in range(self.rows):
                for c in range(self.cols):
                    if self.board[r][c] != 0:
                        self.board[r][c] = 3 - self.board[r][c]
                        self.current_turn = next_turn
                        self.last_move = (r, c)
                        self.pie_swapped = True
                        return True
        else:
            # Full board mark inversion (1 <-> 2)
            for r in range(self.rows):
                for c in range(self.cols):
                    if self.board[r][c] == 1:
                        self.board[r][c] = 2
                    elif self.board[r][c] == 2:
                        self.board[r][c] = 1
            self.current_turn = next_turn
            self.pie_swapped = True
            return True
        return False

    def check_win_from(self, r: int, c: int):
        """
        Fast localized win check around the recently played cell (r, c).
        Returns (winning_player, [(r1, c1), ...]) or (0, None).
        Respects straight wall breaks and cornered-wall diagonal blocks.
        """
        p = self.board[r][c]
        if p == 0:
            return 0, None

        # 1. Horizontal check: line of length self.win_h passing through (r, c)
        min_start_c = max(0, c - self.win_h + 1)
        max_start_c = min(c, self.cols - self.win_h)
        for sc in range(min_start_c, max_start_c + 1):
            win = True
            for i in range(self.win_h):
                if self.board[r][sc + i] != p:
                    win = False
                    break
                if i > 0 and self.is_edge_blocked(r, sc + i - 1, r, sc + i):
                    win = False
                    break
            if win:
                return p, [(r, sc + i) for i in range(self.win_h)]

        # 2. Vertical check: line of length self.win_v passing through (r, c)
        min_start_r = max(0, r - self.win_v + 1)
        max_start_r = min(r, self.rows - self.win_v)
        for sr in range(min_start_r, max_start_r + 1):
            win = True
            for i in range(self.win_v):
                if self.board[sr + i][c] != p:
                    win = False
                    break
                if i > 0 and self.is_edge_blocked(sr + i - 1, c, sr + i, c):
                    win = False
                    break
            if win:
                return p, [(sr + i, c) for i in range(self.win_v)]

        # 3. Down-Right Diagonal (\): line of length self.win_d passing through (r, c)
        # Point on diagonal: (r + k, c + k)
        # Find valid start index k_start such that k_start <= 0 <= k_start + win_d - 1
        min_k = max(-r, -c, 1 - self.win_d)
        max_k = min(self.rows - 1 - r - (self.win_d - 1), self.cols - 1 - c - (self.win_d - 1), 0)
        for k in range(min_k, max_k + 1):
            sr, sc = r + k, c + k
            win = True
            for i in range(self.win_d):
                cr, cc = sr + i, sc + i
                if self.board[cr][cc] != p:
                    win = False
                    break
                if i > 0 and self.is_diagonal_blocked(cr - 1, cc - 1, cr, cc):
                    win = False
                    break
            if win:
                return p, [(sr + i, sc + i) for i in range(self.win_d)]

        # 4. Up-Right Diagonal (/): line of length self.win_d passing through (r, c)
        # Point on diagonal: (r - k, c + k)
        min_k = max(r - (self.rows - 1), -c, 1 - self.win_d)
        max_k = min(r - (self.win_d - 1), self.cols - 1 - c - (self.win_d - 1), 0)
        for k in range(min_k, max_k + 1):
            sr, sc = r - k, c + k
            win = True
            for i in range(self.win_d):
                cr, cc = sr - i, sc + i
                if self.board[cr][cc] != p:
                    win = False
                    break
                if i > 0 and self.is_diagonal_blocked(cr + 1, cc - 1, cr, cc):
                    win = False
                    break
            if win:
                return p, [(sr - i, sc + i) for i in range(self.win_d)]

        return 0, None

    def check_win(self, last_move=None):
        """
        Scans the board and returns (winning_player, [(r1, c1), ...]) or (0, None).
        If last_move=(r, c) is supplied, runs localized check_win_from for speed.
        Respects straight wall breaks and cornered-wall diagonal blocks.
        """
        if last_move is not None:
            lr, lc = last_move
            return self.check_win_from(lr, lc)

        # Full scan fallback
        # Horizontal: win_h
        for r in range(self.rows):
            for c in range(self.cols - self.win_h + 1):
                p = self.board[r][c]
                if p != 0:
                    win = True
                    for i in range(1, self.win_h):
                        if self.board[r][c+i] != p or self.is_edge_blocked(r, c+i-1, r, c+i):
                            win = False
                            break
                    if win:
                        return p, [(r, c+i) for i in range(self.win_h)]

        # Vertical: win_v
        for r in range(self.rows - self.win_v + 1):
            for c in range(self.cols):
                p = self.board[r][c]
                if p != 0:
                    win = True
                    for i in range(1, self.win_v):
                        if self.board[r+i][c] != p or self.is_edge_blocked(r+i-1, c, r+i, c):
                            win = False
                            break
                    if win:
                        return p, [(r+i, c) for i in range(self.win_v)]

        # Diagonal: win_d
        for r in range(self.rows - self.win_d + 1):
            for c in range(self.cols - self.win_d + 1):
                # Down-right
                p = self.board[r][c]
                if p != 0:
                    win = True
                    for i in range(1, self.win_d):
                        if self.board[r+i][c+i] != p or self.is_diagonal_blocked(r+i-1, c+i-1, r+i, c+i):
                            win = False
                            break
                    if win:
                        return p, [(r+i, c+i) for i in range(self.win_d)]

                # Up-right (from bottom-left component)
                start_r = r + self.win_d - 1
                p_ur = self.board[start_r][c]
                if p_ur != 0:
                    win = True
                    for i in range(1, self.win_d):
                        curr_r = start_r - i + 1
                        curr_c = c + i - 1
                        next_r = start_r - i
                        next_c = c + i
                        if self.board[next_r][next_c] != p_ur or self.is_diagonal_blocked(curr_r, curr_c, next_r, next_c):
                            win = False
                            break
                    if win:
                        return p_ur, [(start_r - i, c+i) for i in range(self.win_d)]

        return 0, None

    def is_draw(self) -> bool:
        for r in range(self.rows):
            for c in range(self.cols):
                if self.board[r][c] == 0:
                    return False
        return True

    def get_available_moves(self):
        """
        Optimized Proximity-Based Search.
        Only considers empty cells touching an existing piece.
        If board is empty, returns the middle cell.
        """
        moves = []
        has_piece = False

        for r in range(self.rows):
            for c in range(self.cols):
                if self.board[r][c] != 0:
                    has_piece = True
                    break
            if has_piece:
                break

        if not has_piece:
            return [(self.rows // 2, self.cols // 2)]

        for r in range(self.rows):
            for c in range(self.cols):
                if self.board[r][c] == 0:
                    is_proximate = False
                    for dr in [-1, 0, 1]:
                        for dc in [-1, 0, 1]:
                            if dr == 0 and dc == 0:
                                continue
                            nr, nc = r + dr, c + dc
                            if 0 <= nr < self.rows and 0 <= nc < self.cols:
                                if self.board[nr][nc] != 0:
                                    is_proximate = True
                                    break
                        if is_proximate:
                            break
                    if is_proximate:
                        moves.append((r, c))
        return moves

    def to_dict(self):
        winner, winning_line = self.check_win()
        # Format walls as list of [r1, c1, r2, c2]
        walls_list = [[e[0][0], e[0][1], e[1][0], e[1][1]] for e in sorted(self.walls)]
        return {
            "rows": self.rows,
            "cols": self.cols,
            "win_v": self.win_v,
            "win_h": self.win_h,
            "win_d": self.win_d,
            "board": self.board,
            "walls": walls_list,
            "current_turn": self.current_turn,
            "last_move": self.last_move,
            "winner": winner,
            "winning_line": winning_line,
            "is_draw": self.is_draw() and winner == 0,
            "move_count": self.move_count,
            "pie_swapped": self.pie_swapped
        }
