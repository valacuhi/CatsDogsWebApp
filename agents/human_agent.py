from .base_agent import BaseAgent

class HumanAgent(BaseAgent):
    def __init__(self, name="Human"):
        super().__init__(name)

    def get_move(self, game_state, player_id: int):
        # Human moves are submitted directly via UI
        return None
