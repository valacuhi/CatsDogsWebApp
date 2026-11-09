import random
from .base_agent import BaseAgent

class MCTSAgent(BaseAgent):
    def __init__(self, simulations=1000, name="Monte Carlo"):
        super().__init__(name)
        self.simulations = simulations

    @staticmethod
    def _random_rollout(game_state, first_player, last_m, empties):
        """
        Play random moves to the end on game_state.board (mutates it; caller restores).
        `empties` = list of empty cells (shuffled in place). Returns winner (0 = draw).
        v1.4.2: shuffling the empty list once replaces a full-board neighbour scan per step.
        """
        board = game_state.board
        cur = first_player
        check = game_state.check_win_from
        random.shuffle(empties)
        for nr, nc in empties:
            board[nr][nc] = cur
            w = check(nr, nc)[0]
            if w != 0:
                return w
            cur = 1 if cur == 2 else 2
        return 0

    def get_move(self, game_state, player_id: int):
        moves = game_state.get_available_moves()
        if not moves or game_state.check_win()[0] != 0:
            return None
            
        human_team = 1 if player_id == 2 else 2

        # v1.4.2: Tier 3+ (>= 500 sims) performs a fast 1-ply tactical check first:
        # take an immediate win, otherwise block the opponent's immediate win.
        if self.simulations >= 500:
            for team in (player_id, human_team):
                for r, c in moves:
                    game_state.board[r][c] = team
                    won = game_state.check_win_from(r, c)[0] == team
                    game_state.board[r][c] = 0
                    if won:
                        return (r, c)

        best_move = None
        best_score = -float('inf')
        
        sims_per_move = max(10, self.simulations // len(moves))
        original_board = [row[:] for row in game_state.board]
        
        for r, c in moves:
            score = 0
            game_state.board[r][c] = player_id
            if game_state.check_win_from(r, c)[0] == player_id:
                game_state.board[r][c] = 0
                return (r, c)
            base_empties = [(ir, ic) for ir in range(game_state.rows) for ic in range(game_state.cols)
                            if game_state.board[ir][ic] == 0]
            game_state.board[r][c] = 0
            for _ in range(sims_per_move):
                game_state.board[r][c] = player_id
                empties = base_empties[:]
                winner = self._random_rollout(game_state, human_team, (r, c), empties)
                if winner == player_id:
                    score += 1
                elif winner == human_team:
                    score -= 2  # Penalize losses heavier
                # restore: clear every cell that was filled during the rollout
                game_state.board[r][c] = 0
                for er, ec in empties:
                    game_state.board[er][ec] = 0

            if score > best_score:
                best_score = score
                best_move = (r, c)

        # Restore original board completely after all simulations
        game_state.board = [row[:] for row in original_board]
        
        if best_move is None and moves:
            best_move = random.choice(moves)
            
        return best_move

    def _rollout_score(self, game_state, ai_team: int, opponent_team: int, n_sims: int) -> float:
        """Run n_sims random rollouts from current board position as ai_team. Returns win score."""
        original_board = [row[:] for row in game_state.board]
        moves = game_state.get_available_moves()
        if not moves:
            return 0.0
        total_score = 0
        sims_per_move = max(5, n_sims // max(1, len(moves)))
        for r, c in moves:
            game_state.board[r][c] = ai_team
            if game_state.check_win_from(r, c)[0] == ai_team:
                total_score += sims_per_move
                game_state.board[r][c] = 0
                continue
            base_empties = [(ir, ic) for ir in range(game_state.rows) for ic in range(game_state.cols)
                            if game_state.board[ir][ic] == 0]
            game_state.board[r][c] = 0
            for _ in range(sims_per_move):
                game_state.board[r][c] = ai_team
                empties = base_empties[:]
                winner = self._random_rollout(game_state, opponent_team, (r, c), empties)
                if winner == ai_team:
                    total_score += 1
                elif winner == opponent_team:
                    total_score -= 2
                game_state.board[r][c] = 0
                for er, ec in empties:
                    game_state.board[er][ec] = 0
        game_state.board = [row[:] for row in original_board]
        return total_score

    def should_swap(self, game_state, player_id: int, pie_stage: str) -> bool:
        """
        Pie Rule swap decision via Monte Carlo dual-branch evaluation.
        Splits simulation budget evenly between:
          - Branch 1 (Keep): stay as player_id, run rollouts from current board.
          - Branch 2 (Swap): invert board stones, run rollouts as opponent_id.
        Returns True if swapping wins more simulated games.
        """
        opponent_id = 1 if player_id == 2 else 2
        half_sims = max(40, self.simulations // 4)  # reasonable budget per branch

        # Branch 1: Keep Role
        score_keep = self._rollout_score(game_state, player_id, opponent_id, half_sims)

        # Branch 2: Swap — invert the board
        for rr in range(game_state.rows):
            for cc in range(game_state.cols):
                if game_state.board[rr][cc] == 1:
                    game_state.board[rr][cc] = 2
                elif game_state.board[rr][cc] == 2:
                    game_state.board[rr][cc] = 1

        score_swap = self._rollout_score(game_state, opponent_id, player_id, half_sims)

        # Restore board
        for rr in range(game_state.rows):
            for cc in range(game_state.cols):
                if game_state.board[rr][cc] == 1:
                    game_state.board[rr][cc] = 2
                elif game_state.board[rr][cc] == 2:
                    game_state.board[rr][cc] = 1

        return score_swap > score_keep
