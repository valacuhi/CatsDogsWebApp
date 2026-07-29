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

# Ensure root folder is in sys.path for game_logic and agents imports
BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
if BASE_DIR not in sys.path:
    sys.path.insert(0, BASE_DIR)

from game_logic import GameState
from agents import MinimaxAgent, MCTSAgent, LLMAgent
from app.schemas import NewGameRequest, MoveRequest, AISuggestionRequest, GameStateResponse

app = FastAPI(title="CatDogs AI Workbench API", version="1.0.1")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Auto-copy audio files on startup if available in temp_repo
@app.on_event("startup")
def setup_audio_files():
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

# In-memory storage for active game sessions
class GameSession:
    def __init__(self, session_id: str, req: NewGameRequest):
        self.session_id = session_id
        self.config = req
        if req.variant == "12x4":
            self.game = GameState(rows=12, cols=4, win_v=4, win_h=4, win_d=4)
        else:
            self.game = GameState(rows=15, cols=3, win_v=4, win_h=3, win_d=3)
        self.last_log = "Game initialized. Player 1 (Cat) turn."
        self.last_latency_ms = 0.0
        self.fallback_used = None

sessions: Dict[str, GameSession] = {}

def get_agent_instance(player_type: str, algorithm: Optional[str], session: GameSession, player_id: int):
    req = session.config
    if player_type == "Server":
        algo = algorithm or "Minimax"
        if algo == "MCTS":
            return MCTSAgent(simulations=req.mcts_simulations, name=f"MCTS ({req.mcts_simulations} sims)")
        else:
            return MinimaxAgent(depth=req.minimax_depth, name=f"Minimax (depth {req.minimax_depth})")
    elif player_type == "OpenRouter":
        model_name = req.custom_openrouter_model if (req.openrouter_model == "custom" and req.custom_openrouter_model) else req.openrouter_model
        return LLMAgent(
            provider="OpenRouter",
            model_name=model_name,
            temperature=req.llm_temperature,
            prompt_prefix="Play strategically.",
            fallback_enabled=True,
            name=f"OpenRouter ({model_name})"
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
        "openrouter_models": [
            {"id": "google/gemini-2.5-flash", "name": "Gemini 2.5 Flash (Ultra Fast)"},
            {"id": "anthropic/claude-3.5-haiku", "name": "Claude 3.5 Haiku (Fast & Intelligent)"},
            {"id": "openai/gpt-4o-mini", "name": "GPT-4o Mini (Lightweight)"},
            {"id": "meta-llama/llama-3.3-70b-instruct", "name": "Llama 3.3 70B Instruct"},
            {"id": "deepseek/deepseek-r1-distill-llama-70b", "name": "DeepSeek R1 70B (CoT)"},
            {"id": "qwen/qwen-2.5-coder-32b-instruct", "name": "Qwen 2.5 Coder 32B"},
            {"id": "custom", "name": "Custom Model (paste model ID)..."}
        ]
    }

@app.post("/api/game/new", response_model=GameStateResponse)
def create_game(req: NewGameRequest):
    session_id = str(uuid.uuid4())
    session = GameSession(session_id, req)
    sessions[session_id] = session

    p1_type = req.player1_type
    p1_algo = req.player1_algorithm
    if p1_type != "Human":
        agent = get_agent_instance(p1_type, p1_algo, session, 1)
        if agent:
            t0 = time.time()
            move = agent.get_move(session.game, 1)
            t1 = time.time()
            if move:
                session.game.make_move(move[0], move[1], 1)
                session.game.current_turn = 2
                session.last_latency_ms = round((t1 - t0) * 1000, 2)
                fallback = getattr(agent, "last_fallback_used", None)
                session.fallback_used = fallback
                fb_str = f" [Fallback: {fallback}]" if fallback else ""
                session.last_log = f"P1 ({agent.name}){fb_str} played ({move[0]}, {move[1]}) in {session.last_latency_ms}ms."

    dict_res = session.game.to_dict()
    dict_res.update({
        "session_id": session_id,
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
            "last_action_log": "Game is already over.",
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

    winner, _ = game.check_win()
    if winner == 0 and not game.is_draw():
        next_player = game.current_turn
        next_agent_type = cfg.player1_type if next_player == 1 else cfg.player2_type
        next_algo = cfg.player1_algorithm if next_player == 1 else cfg.player2_algorithm
        
        if next_agent_type != "Human":
            agent = get_agent_instance(next_agent_type, next_algo, session, next_player)
            if agent:
                t0 = time.time()
                move = agent.get_move(game, next_player)
                t1 = time.time()
                if move:
                    game.make_move(move[0], move[1], next_player)
                    game.current_turn = 2 if next_player == 1 else 1
                    session.last_latency_ms = round((t1 - t0) * 1000, 2)
                    fallback = getattr(agent, "last_fallback_used", None)
                    session.fallback_used = fallback
                    fb_str = f" [Fallback: {fallback}]" if fallback else ""
                    session.last_log += f" | P{next_player} ({agent.name}){fb_str} played ({move[0]}, {move[1]}) in {session.last_latency_ms}ms."

    dict_res = game.to_dict()
    dict_res.update({
        "session_id": req.session_id,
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

# Serve Static files (HTML, CSS, JS)
app.mount("/static", StaticFiles(directory=os.path.join(BASE_DIR, "static")), name="static")

@app.get("/")
def serve_index():
    return FileResponse(os.path.join(BASE_DIR, "static", "index.html"))
