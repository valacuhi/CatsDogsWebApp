class BaseAgent:
    def __init__(self, name="BaseAgent"):
        self.name = name

    def get_move(self, game_state, player_id: int):
        """
        Abstract method to be overridden by subclasses.
        Should return (row, col) tuple or None.
        """
        raise NotImplementedError("Subclasses must implement get_move()")
