import os
import sys
import shutil
import time
import uuid
from typing import Dict, Optional
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse

# Ensure root folder is in sys.path
BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
if BASE_DIR not in sys.path:
    sys.path.insert(0, BASE_DIR)

from game_logic import GameState
from agents import MinimaxAgent, MCTSAgent, LLMAgent
from app.schemas import NewGameRequest, MoveRequest, PieSwapRequest, AISuggestionRequest, GameStateResponse

app = FastAPI(title="Cats vs Dogs AI Workbench API", version="1.1.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Auto-copy audio files on startup if available in temp_repo
def copy_audio_assets():
    src_audio = os.path.join(BASE_DIR, "temp_repo", "Audio")
    dst_audio = os.path.join(BASE_DIR, "static", "audio")
    if os.path.exists(src_audio):
        os.makedirs(dst_audio, exist_ok=True)
        for fname in os.listdir(src_audio):
            s_file = os.path.join(src_audio, fname)
            d_file = os.path.join(dst_audio, fname)
            if os.path.isfile(s_file) and not os.path.exists(d_file):
                shutil.copy2(s_file, d_file)
        print("✅ Audio assets initialized in static/audio/")

copy_audio_assets()

@app.on_event("startup")
def startup_event():
    copy_audio_assets()

# In-memory storage for active game sessions
class GameSession:
    def __init__(self, session_id: str, req: NewGameRequest):
        self.session_id = session_id
        self.config = req
        start_p = req.starting_player if req.starting_player in (1, 2) else 1
        if req.variant == "12x4":
            self.game = GameState(rows=12, cols=4, win_v=4, win_h=4, win_d=4, starting_player=start_p)
        else:
            self.game = GameState(rows=15, cols=3, win_v=4, win_h=3, win_d=3, starting_player=start_p)
        p_name = "Cat 🐱" if start_p == 1 else "Dog 🐶"
        self.last_log = f"Game initialized. {p_name} makes the first move."
        self.last_latency_ms = 0.0
        self.fallback_used = None

    def is_pie_available(self) -> bool:
        return (
            self.config.first_move_mode == "pie"
            and self.game.move_count == 1
            and not self.game.pie_swapped
            and self.game.current_turn == 2
            and self.game.check_win()[0] == 0
        )

sessions: Dict[str, GameSession] = {}

def get_agent_instance(player_id: int, session: GameSession):
    req = session.config
    is_p1 = (player_id == 1)

    player_type = req.player1_type if is_p1 else req.player2_type
    algorithm = req.player1_algorithm if is_p1 else req.player2_algorithm
    depth = req.player1_minimax_depth if is_p1 else req.player2_minimax_depth
    sims = req.player1_mcts_simulations if is_p1 else req.player2_mcts_simulations
    model_sel = req.player1_openrouter_model if is_p1 else req.player2_openrouter_model
    custom_model = req.player1_custom_model if is_p1 else req.player2_custom_model
    temp = req.player1_temperature if is_p1 else req.player2_temperature
    fallback = req.player1_fallback_enabled if is_p1 else req.player2_fallback_enabled
    timeout = req.player1_timeout if is_p1 else req.player2_timeout

    if player_type == "Server":
        algo = algorithm or "Minimax"
        if algo == "MCTS":
            return MCTSAgent(simulations=sims, name=f"MCTS P{player_id} ({sims} sims)")
        else:
            return MinimaxAgent(depth=depth, name=f"Minimax P{player_id} (d={depth})")
    elif player_type == "OpenRouter":
        model_name = custom_model.strip() if (model_sel == "custom" and custom_model) else model_sel
        return LLMAgent(
            provider="OpenRouter",
            model_name=model_name,
            temperature=temp,
            timeout=timeout,
            prompt_prefix="Play strategically.",
            fallback_enabled=fallback,
            name=f"OpenRouter P{player_id} ({model_name})"
        )
    return None # Human player

@app.get("/api/config")
def get_config():
    return {
        "variants": [
            {"id": "15x3", "name": "15x3 Grid (Win: 4 Vert, 3 Horiz/Diag)", "rows": 15, "cols": 3},
            {"id": "12x4", "name": "12x4 Grid (Win: 4 Anywhere)", "rows": 12, "cols": 4}
        ],
        "player_options": ["Human", "Server", "OpenRouter"],
        "server_algorithms": ["Minimax", "MCTS"],
        "tournament_targets": [1, 3, 5, 7, 11],
        "openrouter_models": [
            {"id": "google/gemini-2.5-flash-lite", "name": "Gemini 2.5 Flash Lite"},
            {"id": "openai/gpt-4o-mini", "name": "GPT-4o Mini"},
            {"id": "sao10k/l3-lunaris-8b", "name": "L3 Lunaris 8B"},
            {"id": "deepseek/deepseek-v4-flash", "name": "DeepSeek V4 Flash"},
            {"id": "qwen/qwen3.7-flash", "name": "Qwen 3.7 Flash"},
            {"id": "openrouter/free", "name": "OpenRouter Free Auto-Router"},
            {"id": "voyageai/rerank-2.5-lite", "name": "VoyageAI Rerank 2.5 Lite"},
            {"id": "inclusionai/ling-2.6-flash", "name": "Ling 2.6 Flash"},
            {"id": "mistralai/mistral-nemo", "name": "Mistral Nemo"},
            {"id": "meta-llama/llama-3.1-8b-instruct", "name": "Llama 3.1 8B Instruct"},
            {"id": "ibm-granite/granite-4.0-h-micro", "name": "IBM Granite 4.0 Micro"},
            {"id": "custom", "name": "Custom Model (paste ID)..."}
        ]
    }

@app.post("/api/game/new", response_model=GameStateResponse)
def create_game(req: NewGameRequest):
    session_id = str(uuid.uuid4())
    session = GameSession(session_id, req)
    sessions[session_id] = session

    dict_res = session.game.to_dict()
    dict_res.update({
        "session_id": session_id,
        "pie_rule_available": session.is_pie_available(),
        "last_action_log": session.last_log,
        "last_latency_ms": session.last_latency_ms,
        "fallback_used": session.fallback_used
    })
    return dict_res

@app.post("/api/game/step-ai", response_model=GameStateResponse)
def execute_ai_step(req: MoveRequest):
    if req.session_id not in sessions:
        raise HTTPException(status_code=404, detail="Game session not found.")
    
    session = sessions[req.session_id]
    game = session.game
    cfg = session.config

    winner, _ = game.check_win()
    if winner != 0 or game.is_draw():
        dict_res = game.to_dict()
        dict_res.update({
            "session_id": req.session_id,
            "last_action_log": "Round is already finished.",
            "last_latency_ms": 0.0,
            "fallback_used": None
        })
        return dict_res

    current_player = game.current_turn
    current_agent_type = cfg.player1_type if current_player == 1 else cfg.player2_type

    if current_agent_type == "Human":
        raise HTTPException(status_code=400, detail="Current turn is Human. Use /api/game/move instead.")

    agent = get_agent_instance(current_player, session)
    if not agent:
        raise HTTPException(status_code=500, detail="Could not instantiate AI agent.")

    t0 = time.time()

    # Intelligent AI decision for Pie Rule Swap
    if session.is_pie_available() and current_player == 2:
        # Evaluate if opening move is in a dominant position (e.g. center column)
        last_r, last_c = game.last_move if game.last_move else (0, 0)
        is_center_col = (game.cols == 3 and last_c == 1) or (game.cols == 4 and last_c in (1, 2))
        is_center_row = (game.rows // 4 <= last_r <= (game.rows * 3) // 4)
        
        # If advantageous position, AI executes the swap
        if is_center_col and is_center_row:
            game.pie_swap()
            session.last_latency_ms = round((time.time() - t0) * 1000, 2)
            session.last_log = f"P2 ({agent.name}) evaluated opening move at ({last_r}, {last_c}) as strong and executed Pie Rule Swap! Cat 🐱 to move."
            dict_res = game.to_dict()
            dict_res.update({
                "session_id": req.session_id,
                "pie_rule_available": False,
                "last_action_log": session.last_log,
                "last_latency_ms": session.last_latency_ms,
                "fallback_used": None
            })
            return dict_res

    try:
        move = agent.get_move(game, current_player)
    except Exception as e:
        session.last_log = f"P{current_player} ERROR: {str(e)}"
        session.last_latency_ms = round((time.time() - t0) * 1000, 2)
        dict_res = game.to_dict()
        dict_res.update({
            "session_id": req.session_id,
            "pie_rule_available": session.is_pie_available(),
            "last_action_log": session.last_log,
            "last_latency_ms": session.last_latency_ms,
            "fallback_used": "FAILED"
        })
        return dict_res

    t1 = time.time()
    if move and game.make_move(move[0], move[1], current_player):
        session.last_latency_ms = round((t1 - t0) * 1000, 2)
        fallback = getattr(agent, "last_fallback_used", None)
        session.fallback_used = fallback
        fb_str = f" [Fallback: {fallback}]" if fallback else ""
        session.last_log = f"P{current_player} ({agent.name}){fb_str} played ({move[0]}, {move[1]}) in {session.last_latency_ms}ms."
        game.current_turn = 2 if current_player == 1 else 1

    dict_res = game.to_dict()
    dict_res.update({
        "session_id": req.session_id,
        "pie_rule_available": session.is_pie_available(),
        "last_action_log": session.last_log,
        "last_latency_ms": session.last_latency_ms,
        "fallback_used": session.fallback_used
    })
    return dict_res

@app.post("/api/game/pie-swap", response_model=GameStateResponse)
def execute_pie_swap(req: PieSwapRequest):
    if req.session_id not in sessions:
        raise HTTPException(status_code=404, detail="Game session not found.")
    session = sessions[req.session_id]
    game = session.game
    if session.config.first_move_mode != "pie":
        raise HTTPException(status_code=400, detail="Pie rule is not enabled for this game.")
    if not game.pie_swap():
        raise HTTPException(status_code=400, detail="Pie swap is only available on Move 1.")
    
    session.last_log = "Pie Rule executed: Player 2 (Dog 🐶) swapped opening stone! Cat 🐱 turn."
    session.last_latency_ms = 0.0
    session.fallback_used = None
    
    dict_res = game.to_dict()
    dict_res.update({
        "session_id": req.session_id,
        "pie_rule_available": False,
        "last_action_log": session.last_log,
        "last_latency_ms": session.last_latency_ms,
        "fallback_used": session.fallback_used
    })
    return dict_res

@app.post("/api/game/move", response_model=GameStateResponse)
def execute_move(req: MoveRequest):
    if req.session_id not in sessions:
        raise HTTPException(status_code=404, detail="Game session not found.")
    
    session = sessions[req.session_id]
    game = session.game
    cfg = session.config
    
    winner, _ = game.check_win()
    if winner != 0 or game.is_draw():
        dict_res = game.to_dict()
        dict_res.update({
            "session_id": req.session_id,
            "last_action_log": "Round is already finished.",
            "last_latency_ms": 0.0,
            "fallback_used": None
        })
        return dict_res

    current_player = game.current_turn
    current_agent_type = cfg.player1_type if current_player == 1 else cfg.player2_type

    if current_agent_type == "Human":
        if req.row is None or req.col is None:
            raise HTTPException(status_code=400, detail="Row and Col are required for Human move.")
        if not game.make_move(req.row, req.col, current_player):
            raise HTTPException(status_code=400, detail="Cell is already occupied or out of bounds.")
        
        session.last_log = f"Player {current_player} (Human) played at ({req.row}, {req.col})."
        session.last_latency_ms = 0.0
        session.fallback_used = None
        game.current_turn = 2 if current_player == 1 else 1

    dict_res = game.to_dict()
    dict_res.update({
        "session_id": req.session_id,
        "pie_rule_available": session.is_pie_available(),
        "last_action_log": session.last_log,
        "last_latency_ms": session.last_latency_ms,
        "fallback_used": session.fallback_used
    })
    return dict_res

@app.post("/api/game/ai-suggest")
def get_ai_suggestion(req: AISuggestionRequest):
    if req.session_id not in sessions:
        raise HTTPException(status_code=404, detail="Game session not found.")
    session = sessions[req.session_id]
    game = session.game
    current_player = game.current_turn
    
    mm = MinimaxAgent(depth=3)
    suggested_move = mm.get_move(game, current_player)
    return {"suggested_move": suggested_move}

# Serve Static files
app.mount("/static", StaticFiles(directory=os.path.join(BASE_DIR, "static")), name="static")

@app.get("/")
def serve_index():
    return FileResponse(os.path.join(BASE_DIR, "static", "index.html"))
