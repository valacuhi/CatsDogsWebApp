import random
from .base_agent import BaseAgent

class MCTSAgent(BaseAgent):
    def __init__(self, simulations=1000, name="Monte Carlo"):
        super().__init__(name)
        self.simulations = simulations

    def get_move(self, game_state, player_id: int):
        moves = game_state.get_available_moves()
        if not moves or game_state.check_win()[0] != 0:
            return None
            
        human_team = 1 if player_id == 2 else 2
        best_move = None
        best_score = -float('inf')
        
        sims_per_move = max(10, self.simulations // len(moves))
        original_board = [row[:] for row in game_state.board]
        
        for r, c in moves:
            score = 0
            for _ in range(sims_per_move):
                # Restore board for simulation
                for ir in range(game_state.rows):
                    for ic in range(game_state.cols):
                        game_state.board[ir][ic] = original_board[ir][ic]
                
                game_state.board[r][c] = player_id
                current_player = human_team
                last_m = (r, c)
                
                while True:
                    winner, _ = game_state.check_win(last_move=last_m)
                    if winner != 0:
                        if winner == player_id:
                            score += 1
                        elif winner == human_team:
                            score -= 2 # Penalize losses heavier
                        break
                        
                    temp_moves = game_state.get_available_moves()
                    if not temp_moves:
                        break # draw
                        
                    nr, nc = random.choice(temp_moves)
                    game_state.board[nr][nc] = current_player
                    last_m = (nr, nc)
                    current_player = 1 if current_player == 2 else 2
            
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
            for _ in range(sims_per_move):
                for ir in range(game_state.rows):
                    for ic in range(game_state.cols):
                        game_state.board[ir][ic] = original_board[ir][ic]
                game_state.board[r][c] = ai_team
                cur = opponent_team
                last_m = (r, c)
                while True:
                    winner, _ = game_state.check_win(last_move=last_m)
                    if winner != 0:
                        if winner == ai_team:
                            total_score += 1
                        elif winner == opponent_team:
                            total_score -= 2
                        break
                    avail = game_state.get_available_moves()
                    if not avail:
                        break
                    nr2, nc2 = random.choice(avail)
                    game_state.board[nr2][nc2] = cur
                    last_m = (nr2, nc2)
                    cur = 1 if cur == 2 else 2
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
