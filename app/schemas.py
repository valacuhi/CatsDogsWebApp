from pydantic import BaseModel, Field
from typing import List, Optional, Tuple

class NewGameRequest(BaseModel):
    variant: str = Field(default="15x3", description="15x3 or 12x4")
    player1_type: str = Field(default="Human", description="Human, Server, OpenRouter")
    player1_algorithm: Optional[str] = Field(default="Minimax", description="Minimax or MCTS")
    player2_type: str = Field(default="Server", description="Human, Server, OpenRouter")
    player2_algorithm: Optional[str] = Field(default="Minimax", description="Minimax or MCTS")
    openrouter_model: str = Field(default="google/gemini-2.5-flash")
    custom_openrouter_model: Optional[str] = Field(default=None)
    minimax_depth: int = Field(default=4, ge=1, le=9)
    mcts_simulations: int = Field(default=1000, ge=100, le=3000)
    llm_temperature: float = Field(default=0.2, ge=0.0, le=1.0)
    centaur_mode: bool = Field(default=False)

class MoveRequest(BaseModel):
    session_id: str
    row: Optional[int] = None
    col: Optional[int] = None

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
    current_turn: int
    last_move: Optional[Tuple[int, int]] = None
    winner: int
    winning_line: Optional[List[Tuple[int, int]]] = None
    is_draw: bool
    last_action_log: Optional[str] = None
    last_latency_ms: Optional[float] = None
    fallback_used: Optional[str] = None
