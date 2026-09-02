from pydantic import BaseModel, Field
from typing import List, Optional, Tuple

class NewGameRequest(BaseModel):
    variant: str = Field(default="15x3", description="15x3 or 12x4")
    
    # Player 1 Independent Config
    player1_type: str = Field(default="Human", description="Human, Server, OpenRouter")
    player1_algorithm: Optional[str] = Field(default="Minimax", description="Minimax or MCTS")
    player1_minimax_depth: int = Field(default=4, ge=1, le=9)
    player1_mcts_simulations: int = Field(default=1000, ge=100, le=3000)
    player1_openrouter_model: str = Field(default="google/gemini-2.5-flash-lite")
    player1_custom_model: Optional[str] = Field(default=None)
    player1_temperature: float = Field(default=0.2, ge=0.0, le=1.0)
    player1_fallback_enabled: bool = Field(default=True)
    player1_timeout: int = Field(default=12, ge=3, le=120)

    # Player 2 Independent Config
    player2_type: str = Field(default="Server", description="Human, Server, OpenRouter")
    player2_algorithm: Optional[str] = Field(default="Minimax", description="Minimax or MCTS")
    player2_minimax_depth: int = Field(default=4, ge=1, le=9)
    player2_mcts_simulations: int = Field(default=1000, ge=100, le=3000)
    player2_openrouter_model: str = Field(default="google/gemini-2.5-flash-lite")
    player2_custom_model: Optional[str] = Field(default=None)
    player2_temperature: float = Field(default=0.2, ge=0.0, le=1.0)
    player2_fallback_enabled: bool = Field(default=True)
    player2_timeout: int = Field(default=12, ge=3, le=120)

    # Shared Settings
    centaur_mode: bool = Field(default=False)
    tournament_target: int = Field(default=3, ge=1, le=11)
    auto_advance: bool = Field(default=True)
    starting_player: int = Field(default=1, ge=1, le=2)
    first_move_mode: str = Field(default="loser_alt", description="loser_alt, cat, dog, alternate, random")
    balancing_mode: str = Field(default="none", description="none, pie, big_pie, grand_pie")
    walls_mode: str = Field(default="none", description="none, 3_random, 5_random, 7_random")

class MoveRequest(BaseModel):
    session_id: str
    row: Optional[int] = None
    col: Optional[int] = None

class PieSwapRequest(BaseModel):
    session_id: str

class WallPlacementRequest(BaseModel):
    session_id: str
    r1: int
    c1: int
    r2: int
    c2: int

class UpdateOpponentsRequest(BaseModel):
    session_id: str
    player1_type: Optional[str] = None
    player1_algorithm: Optional[str] = None
    player1_minimax_depth: Optional[int] = None
    player1_mcts_simulations: Optional[int] = None
    player1_openrouter_model: Optional[str] = None
    player1_custom_model: Optional[str] = None
    player1_temperature: Optional[float] = None
    player1_fallback_enabled: Optional[bool] = None
    player1_timeout: Optional[int] = None

    player2_type: Optional[str] = None
    player2_algorithm: Optional[str] = None
    player2_minimax_depth: Optional[int] = None
    player2_mcts_simulations: Optional[int] = None
    player2_openrouter_model: Optional[str] = None
    player2_custom_model: Optional[str] = None
    player2_temperature: Optional[float] = None
    player2_fallback_enabled: Optional[bool] = None
    player2_timeout: Optional[int] = None

class AISuggestionRequest(BaseModel):
    session_id: str

class GameStateResponse(BaseModel):
    session_id: str
    rows: int
    cols: int
    win_v: int
    win_h: int
    win_d: int
    board: List[List[int]]
    walls: List[List[int]] = Field(default_factory=list)
    current_turn: int
    last_move: Optional[Tuple[int, int]] = None
    winner: int
    winning_line: Optional[List[Tuple[int, int]]] = None
    is_draw: bool
    move_count: int = 0
    pie_swapped: bool = False
    pie_rule_available: bool = False
    pie_stage: str = "none" # "none", "pie_move1", "big_pie_move2", "grand_pie_move1", "grand_pie_move2"
    wall_placement_pending: bool = False
    last_action_log: Optional[str] = None
    last_latency_ms: Optional[float] = None
    fallback_used: Optional[str] = None
