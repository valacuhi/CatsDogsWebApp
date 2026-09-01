import math
import random

class GameState:
    def __init__(self, rows=15, cols=3, win_v=4, win_h=3, win_d=3, starting_player=1):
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

    def reset(self, starting_player=1):
        self.board = [[0 for _ in range(self.cols)] for _ in range(self.rows)]
        self.current_turn = starting_player
        self.last_move = None
        self.move_count = 0
        self.pie_swapped = False

    def make_move(self, r: int, c: int, player: int) -> bool:
        if 0 <= r < self.rows and 0 <= c < self.cols and self.board[r][c] == 0:
            self.board[r][c] = player
            self.last_move = (r, c)
            self.move_count += 1
            return True
        return False

    def pie_swap(self) -> bool:
        """
        Executes the Pie Rule (Swap).
        Available only when exactly 1 move has been made on the board (by Player 1).
        Converts the opening stone to Player 2's mark (2), and passes the turn to Player 1 (1).
        """
        if self.move_count != 1 or self.pie_swapped:
            return False
        for r in range(self.rows):
            for c in range(self.cols):
                if self.board[r][c] != 0:
                    self.board[r][c] = 2
                    self.current_turn = 1
                    self.last_move = (r, c)
                    self.pie_swapped = True
                    return True
        return False

    def check_win(self):
        """
        Scans the board and returns (winning_player, [(r1, c1), ...]) or (0, None).
        """
        # Horizontal: win_h
        for r in range(self.rows):
            for c in range(self.cols - self.win_h + 1):
                if self.board[r][c] != 0:
                    win = True
                    for i in range(1, self.win_h):
                        if self.board[r][c+i] != self.board[r][c]:
                            win = False
                            break
                    if win:
                        return self.board[r][c], [(r, c+i) for i in range(self.win_h)]

        # Vertical: win_v
        for r in range(self.rows - self.win_v + 1):
            for c in range(self.cols):
                if self.board[r][c] != 0:
                    win = True
                    for i in range(1, self.win_v):
                        if self.board[r+i][c] != self.board[r][c]:
                            win = False
                            break
                    if win:
                        return self.board[r][c], [(r+i, c) for i in range(self.win_v)]

        # Diagonal: win_d
        for r in range(self.rows - self.win_d + 1):
            for c in range(self.cols - self.win_d + 1):
                # Down-right
                if self.board[r][c] != 0:
                    win = True
                    for i in range(1, self.win_d):
                        if self.board[r+i][c+i] != self.board[r][c]:
                            win = False
                            break
                    if win:
                        return self.board[r][c], [(r+i, c+i) for i in range(self.win_d)]

                # Up-right (from bottom-left component)
                if self.board[r + self.win_d - 1][c] != 0:
                    win = True
                    for i in range(1, self.win_d):
                        if self.board[r + self.win_d - 1 - i][c+i] != self.board[r + self.win_d - 1][c]:
                            win = False
                            break
                    if win:
                        return self.board[r + self.win_d - 1][c], [(r + self.win_d - 1 - i, c+i) for i in range(self.win_d)]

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
        return {
            "rows": self.rows,
            "cols": self.cols,
            "win_v": self.win_v,
            "win_h": self.win_h,
            "win_d": self.win_d,
            "board": self.board,
            "current_turn": self.current_turn,
            "last_move": self.last_move,
            "winner": winner,
            "winning_line": winning_line,
            "is_draw": self.is_draw() and winner == 0,
            "move_count": self.move_count,
            "pie_swapped": self.pie_swapped
        }
