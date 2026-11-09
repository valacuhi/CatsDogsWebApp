# Cats vs Dogs — Technical Architecture & Code Guide

> **Version:** 1.4.2 · **Stack:** Python / FastAPI / uvicorn / Vanilla JS · **VPS:** Debian 12 @ 15.204.82.82:8004

---

## Table of Contents

1. [How the App is Split](#1-how-the-app-is-split)
2. [catdogs.service — The Linux Service](#2-catdogsservice--the-linux-service)
3. [uvicorn — The Bridge to the Internet](#3-uvicorn--the-bridge-to-the-internet)
4. [app/main.py — The API Brain](#4-appmainpy--the-api-brain)
5. [Frontend — index.html + app.js](#5-frontend--indexhtml--appjs)
6. [The Turn Loop — How Moves Flow](#6-the-turn-loop--how-moves-flow)
7. [The Minimax Algorithm — Full Code Walkthrough](#7-the-minimax-algorithm--full-code-walkthrough)
8. [Monte Carlo Tree Search](#8-monte-carlo-tree-search)
9. [LLM Agent — Prompts & API](#9-llm-agent--prompts--api)
10. [Deployment Flow](#10-deployment-flow)

---

## 1. How the App is Split

The application is divided into two completely separate programs that communicate only via HTTP:

```
YOUR BROWSER (client)                  VPS SERVER :8004 (server)
─────────────────────                  ───────────────────────────
static/index.html  — structure         app/main.py      — API routes
static/css/main.css — styling   HTTP   game_logic.py    — board rules
static/js/app.js   — all logic  ←────→ agents/          — AI algorithms
                                        .env             — API keys
```

**Key principle**: The browser only *displays* the game. All game logic, win detection, and AI calculations happen on the server. After every move, the full board state is returned as JSON and the browser re-renders from scratch.

---

## 2. catdogs.service — The Linux Service

The file lives on the VPS at `/etc/systemd/system/catdogs.service`:

```ini
[Unit]
Description=CatDogs Image Classifier Web App
After=network.target          # don't start until the network is up

[Service]
User=www-data                 # run as a low-privilege user (not root!)
WorkingDirectory=/var/www/catdogs    # this becomes the working directory
ExecStart=/var/www/catdogs/venv/bin/uvicorn app.main:app --host 0.0.0.0 --port 8004
Restart=always                # auto-restart on crash
RestartSec=5                  # wait 5 seconds before restarting

[Install]
WantedBy=multi-user.target    # start on normal system boot
```

### The ExecStart line broken down

```
/var/www/catdogs/venv/bin/uvicorn   app.main:app   --host 0.0.0.0   --port 8004
│                                   │              │                 │
│                                   │              │                 └ listen on port 8004
│                                   │              └ accept from any IP address
│                                   └ Python import: "from app.main import app"
│                                     └ folder: app/
│                                       └ file:  main.py
│                                         └ object: app = FastAPI(...)
│
└ use Python inside the virtual environment
  (isolated from system Python, has its own pip packages)
```

So: **uvicorn imports `app/main.py`, finds the `app = FastAPI(...)` variable, and turns it into a live web server**.

### Why `User=www-data`?

`www-data` is a special Linux user with minimal permissions — it can only read/write inside `/var/www/`. This is a security practice: if someone exploits a bug in the app, they can only access files `www-data` can access, not the whole server. The deploy script runs `chown -R www-data:www-data /var/www/catdogs` so the process can read its own files.

### Service Lifecycle

```
VPS boots
  ↓
systemd reads catdogs.service
  ↓
runs: uvicorn app.main:app --host 0.0.0.0 --port 8004
  ↓
uvicorn imports app/main.py:
  • copy_audio_assets() copies MP3s from temp_repo if present
  • load_dotenv() reads .env → OPENROUTER_API_KEY into environment
  • sessions = {} is initialized (empty dict in RAM)
  • all HTTP routes are registered
  • /static/ folder is mounted (serves HTML/CSS/JS/audio)
  ↓
uvicorn listens on :8004
  ↓
[if it crashes] → systemd waits 5s → restarts automatically
[on code update] → update_catdogs.sh: systemctl restart catdogs.service
                   all RAM sessions cleared → fresh start
```

### Useful commands on the VPS

```bash
sudo systemctl status catdogs.service       # is it running?
sudo journalctl -u catdogs.service -n 50 -f # live logs
sudo systemctl restart catdogs.service      # restart after code change
sudo systemctl stop catdogs.service         # stop
```

---

## 3. uvicorn — The Bridge to the Internet

FastAPI is **not** a web server — it only defines what to do with each URL. Uvicorn is the actual socket listener that handles real network connections:

```
Internet ──HTTP──▶ uvicorn ──Python call──▶ FastAPI (app/main.py)
                          ◀──return value── FastAPI
         ◀──HTTP response── uvicorn
```

The virtual environment at `/var/www/catdogs/venv/` contains all Python packages (FastAPI, uvicorn, requests, python-dotenv, etc.) installed by `pip install -r requirements.txt` during deployment. This keeps the app's dependencies completely isolated from any other Python programs on the server.

---

## 4. app/main.py — The API Brain

### In-Memory Session Storage & TTL Eviction

```python
sessions: Dict[str, GameSession] = {}
SESSION_TTL_SECONDS = 7200  # 2 hours
MAX_SESSIONS = 300
```

Active games are stored in this dictionary in RAM. The key is a UUID string (e.g. `"a3f1-bc29-..."`), the value is a `GameSession` object containing:
- The board state (`GameState` object)
- The game configuration (player types, depth settings, etc.)
- Session lifecycle timestamps (`created_at`, `last_active`)
- The last log message and latency

On every new game request, `cleanup_sessions()` automatically evicts stale sessions older than 2 hours and bounds RAM usage to at most 300 active sessions using an LRU policy.

### API Routes

| Method | Route | Purpose |
|--------|-------|---------|
| `POST` | `/api/game/new` | Create a new game session, return empty board |
| `POST` | `/api/game/step-ai` | Execute one AI move, return updated board |
| `POST` | `/api/game/move` | Execute one Human move, return updated board |
| `POST` | `/api/game/ai-suggest` | Get a hint move (always Minimax depth-3) |
| `GET`  | `/api/config` | Return available variants, models, etc. |
| `GET`  | `/static/*` | Serve HTML, CSS, JS, audio files |

### How a session is created (`POST /api/game/new`)

```python
def create_game(req: NewGameRequest):
    session_id = str(uuid.uuid4())          # e.g. "a3f1-bc29-..."
    session = GameSession(session_id, req)  # creates empty board
    sessions[session_id] = session          # store in RAM
    return { session_id, board[][], current_turn=1, winner=0, ... }
```

The browser stores this `session_id` and sends it with every subsequent request so the server knows which game to look up.

---

## 5. Frontend — index.html + app.js

### Page Load Sequence

```
Browser opens http://15.204.82.82:8004
  ↓
GET / → FastAPI returns static/index.html
  ↓
Browser downloads main.css and app.js
  ↓
DOMContentLoaded event fires in app.js:
  • all DOM elements referenced (buttons, sliders, selects)
  • event listeners attached to every control
  • renderInitialBoard() draws an empty grid of <div class="cell"> elements
  • setStatus('Ready — configure players & press Start')
  ↓
App waits for user interaction. No game exists yet.
```

### The State Machine (the Main Button)

A variable called `matchState` has 4 possible values. The same single button changes its meaning depending on the state:

| `matchState` | Button shows | Click does |
|---|---|---|
| `'idle'` | 🎮 Start Tournament | calls `startNewGame(true)` |
| `'playing'` | ⏸️ Pause Match | sets `isPaused = true` |
| `'paused'` | ▶️ Continue Match | sets `isPaused = false`, resumes AI loop |
| `'round_ended'` | ▶️ Next Round | calls `startNewGame(false)` (keeps scores) |

### First Move Modes & Balancing (Pie Rules)

Starting player and opening balancing protocols are separated into two distinct, orthogonal configuration dimensions:

1. **First Move Mode** (Starting Player):
   - `loser_alt` (**Default**): Round 1 starts with Cat. Subsequent rounds are started by the previous round's loser (alternates on draw).
   - `cat`: Cat (Player 1) always starts.
   - `dog`: Dog (Player 2) always starts.
   - `alternate`: Strict round-by-round rotation.
   - `random`: 50/50 randomized opener.

2. **Balancing Mode** (Pie Rules):
   - `none` (**Default**): No Pie Rule.
   - `pie`: **Pie Rule (1-Move Swap)**. Opener places Move 1. Opponent can Swap (take opening stone) or play Move 2.
   - `big_pie`: **Big Pie Rule (2-Move Swap)**. Opener plays Move 1, Opponent plays Move 2, then Opponent can Swap all marks (`🐱 ↔ 🐶`) or keep playing.
   - `grand_pie`: **Grand Pie Rule (Gomoku Swap2)**. Opener plays Move 1, Opponent can Swap immediately OR place Move 2. If Move 2 placed, Opener can Swap all marks (`🐱 ↔ 🐶`) on Move 3 or play normally.

3. **Rules Quick-Select Presets**:
   - **Easy**: `loser_alt` + `none` (0 walls) + `none` (No Pie Rule)
   - **Medium**: `loser_alt` + `none` (0 walls) + `pie` (Pie Rule)
   - **Advanced**: `loser_alt` + `5_random` (5 walls) + `pie` (Pie Rule)
   - **Profi**: `loser_alt` + `5_random` (5 walls) + `grand_pie` (Grand Pie Rule)
   - **Custom**: User-selected combination.

### 3D Stylized Bone Walls (`🦴`)

- **Walls Modes**: `none` (0 walls), `3_random` (3 walls), `5_random` (5 walls), `7_random` (7 walls).
- **Orthogonal Lines**: Blocked by a single bone wall between adjacent cells.
- **Diagonal Streaks**: Blocked **only if two or more bone walls meet at the shared corner vertex (a walled corner junction)**.

---

## 6. The Turn Loop — How Moves Flow

### Human Move

```
User clicks a cell div
  ↓
handleCellClick(row, col)
  ↓
POST /api/game/move  { session_id: "a3f1...", row: 3, col: 1 }
  ↓
FastAPI:
  • looks up session by session_id
  • validates move is legal (cell empty, in bounds)
  • calls game.make_move(row, col, player)
  • switches current_turn: 1→2 or 2→1
  • checks for win / draw
  • returns updated GameState JSON
  ↓
app.js receives new gameState
playSound('cat_move' or 'dog_move')
renderBoard()  ← redraws ALL cells from JSON board array
updateUI()     ← checks winner, updates scores
checkAndScheduleAITurn()
```

### AI Move (Server)

```
checkAndScheduleAITurn() detects AI player
  ↓
setTimeout(executeAIStep, 800ms)   ← small delay to let sound finish
  ↓
executeAIStep():
  POST /api/game/step-ai  { session_id: "a3f1..." }
  ↓
FastAPI:
  • looks up session
  • detects current_turn player type
  • instantiates the right Agent class
  • calls agent.get_move(game, player_id)  ← heavy computation here
  • places the returned move on the board
  • switches current_turn, returns updated JSON
  ↓
app.js: renderBoard() + updateUI()
  ↓
finally block: isProcessing=false, checkAndScheduleAITurn()
  ↑___________________________________|
  (this recursive call creates the AI vs AI auto-loop)
```

---

## 7. The Minimax Algorithm — Full Code Walkthrough

### The Core Idea

Minimax simulates every possible future of the game as a **tree** and picks the move that leads to the best guaranteed outcome, assuming the opponent also plays perfectly.

```
              [Current Board]
              /      |       \
         [Move A] [Move B] [Move C]   ← AI tries each move
         /    \
   [Opp1] [Opp2]                     ← Opponent responds to Move A
   /   \
[A1] [A2]                            ← AI responds again
 ↑
 score: +100 (win!)
```

The AI goes to the leaves (or depth limit), scores each outcome, then **backs up**: at AI's turns it picks the max score, at opponent's turns it picks the min (worst for AI — assuming opponent plays perfectly).

### The Entry Point: `get_move()`

```python
def get_move(self, game_state, player_id: int):
    best_eval = -math.inf   # worst possible score to start
    best_move = None
    moves = game_state.get_available_moves()   # all empty (row, col)

    if not moves or game_state.check_win()[0] != 0:
        return None          # game already over

    random.shuffle(moves)    # shuffle → equal-score moves don't repeat
    alpha = -math.inf        # AI's guaranteed floor (starts worst)
    beta = math.inf          # opponent's guaranteed floor (starts worst for AI)
    human_team = 1 if player_id == 2 else 2

    for r, c in moves:
        game_state.board[r][c] = player_id   # try placing here
        eval_score = self.minimax(
            game_state,
            self.depth - 1,   # one level already used
            False,            # next turn: opponent (minimizing)
            alpha, beta,
            player_id, human_team
        )
        game_state.board[r][c] = 0           # undo

        if eval_score > best_eval:
            best_eval = eval_score
            best_move = (r, c)
        alpha = max(alpha, eval_score)       # raise our guaranteed floor

    return best_move
```

### The Recursive Core: `minimax()`

```python
def minimax(self, game_state, depth, is_maximizing, alpha, beta, ai_team, human_team):

    # ── BASE CASES (stop recursion) ─────────────────────────────────
    winner, _ = game_state.check_win()

    if winner == ai_team:
        return 100 + depth    # AI won!
                              # "+depth" rewards winning SOONER
                              # (depth is higher closer to the root)

    elif winner == human_team:
        return -100 - depth   # Opponent won
                              # "-depth" delays loss as long as possible

    elif game_state.is_draw():
        return 0              # Draw — neutral

    if depth == 0:
        return 0              # Depth limit reached — don't look further

    moves = game_state.get_available_moves()
    if not moves:
        return 0              # No moves — draw

    # ── AI'S TURN (MAXIMIZING) ──────────────────────────────────────
    if is_maximizing:
        max_eval = -math.inf

        for r, c in moves:
            game_state.board[r][c] = ai_team
            eval_score = self.minimax(game_state, depth - 1, False,
                                      alpha, beta, ai_team, human_team)
            game_state.board[r][c] = 0

            max_eval = max(max_eval, eval_score)
            alpha = max(alpha, eval_score)   # raise our guaranteed floor

            if beta <= alpha:
                break                        # ← ALPHA-BETA PRUNING

        return max_eval

    # ── OPPONENT'S TURN (MINIMIZING) ────────────────────────────────
    else:
        min_eval = math.inf

        for r, c in moves:
            game_state.board[r][c] = human_team
            eval_score = self.minimax(game_state, depth - 1, True,
                                      alpha, beta, ai_team, human_team)
            game_state.board[r][c] = 0

            min_eval = min(min_eval, eval_score)
            beta = min(beta, eval_score)     # lower opponent's ceiling

            if beta <= alpha:
                break                        # ← ALPHA-BETA PRUNING

        return min_eval
```

### Alpha-Beta Pruning Explained

Without pruning, Minimax checks every possible future. Alpha-Beta skips branches that are **provably useless**:

```
alpha = best score AI is guaranteed so far (floor — starts at -∞)
beta  = best score opponent is guaranteed so far (ceiling for AI — starts at +∞)

Rule: if beta <= alpha → this branch can NEVER improve on what we already have.
      Skip remaining moves here. (break)
```

**Example:**

```
AI explores Move A → subtree gives guaranteed +50 → alpha = 50
AI now explores Move B:
  Opponent finds a line where AI gets -20 → beta = -20
  beta (-20) <= alpha (50)  → PRUNE! Break out of Move B.
  Opponent would never allow this — they already have a better option.
```

In practice this reduces search from `O(b^d)` to roughly `O(b^(d/2))` — effectively doubles the useful depth for free.

### Why depth matters

| Depth | Moves ahead | Strength | Typical speed |
|---|---|---|---|
| 1 | 1 | Very weak | Instant |
| 3 | 3 | Decent | ~10ms |
| 4 | 4 | Strong | ~50ms |
| 6 | 6 | Very strong | ~500ms |
| 8 | 8 | Near-perfect | Several seconds |

The app defaults to depth 4 for Server AI and depth 3 for the Hint button.

---

### v1.4.2 note — why Minimax is fast now

Alpha-Beta only prunes when good moves are searched **first**. v1.4.2 therefore: precomputes the unblocked winning windows once per turn (`MinimaxAgent._prepare`), sorts candidate moves by tactical priority (`_priority`: immediate win +2000, forced block +1000, 2-in-a-row +60...), and maintains the proximity move set incrementally (`_expand`) instead of rescanning the board. Result: depth 5 on a mid-game 12x4 board dropped from ~42s to ~0.1s with identical evaluation logic.

## 8. Monte Carlo Tree Search

[`agents/mcts_agent.py`](file:///home/emax/Documents/eduAI/CatDogs/agents/mcts_agent.py)

Where Minimax is mathematical and deterministic, MCTS is **statistical and random**.

### Core Idea

For each possible move, play hundreds of completely random games from that position and count how often you win. The move with the highest win rate is chosen.

```python
for each possible move (r, c):
    score = 0
    for _ in range(simulations_per_move):   # default: 500 sims
        place my piece at (r, c)
        while game not over:
            pick a RANDOM empty cell        # completely random from here
            alternate players
        if I won:  score += 1
        if I lost: score -= 2              # losses penalized heavier
    track best (r, c) by highest score

restore original board
return best move
```

**v1.4.2:** rollouts shuffle the empty-cell list once and call `check_win_from` per stone (no neighbour scan per step), ~6x faster. The UI exposes MCTS as 9 tiers (100 -> 10,000 simulations). Tier 3+ first plays an immediate win / blocks an immediate loss.

### MCTS vs Minimax

| Property | Minimax | MCTS |
|---|---|---|
| Strategy | Perfect within depth limit | Statistical sampling |
| Deterministic? | Yes | No (different each time) |
| Handles large trees? | Needs pruning | Naturally scales |
| Weakness | Slow on wide/deep trees | May miss forced win with few sims |

---

## 9. LLM Agent — Prompts & API

[`agents/llm_agent.py`](file:///home/emax/Documents/eduAI/CatDogs/agents/llm_agent.py)

### Step 1: Pre-evaluate moves with Minimax (depth-2)

Before calling the LLM, Minimax scores all legal moves. Moves with score > 50 (immediate wins) get +100 bonus. This gives the LLM a ranked shortlist and filters out losing moves.

### Step 2: Build the Prompt

```
You are the "Grandmaster AI" playing a specialized 15x3 version
of Tic-Tac-Toe (Cats vs Dogs).
You are playing as 'C'. The opponent is 'D'. Empty spaces are '.'.

Play strategically.

Winning Conditions:
- Horizontal win requires 3 in a row.
- Vertical win requires 4 in a column.
- Diagonal win requires 3 in a diagonal line.

Current Board State:
Row 00: .  .  .
Row 01: .  C  .
Row 02: D  .  .
...

[OPPONENT LAST MOVE] Row 2, Column 0

Top Recommended Legal Moves (Row, Column):
(3, 1) [Advantageous]
(0, 0) [Safe]

Instructions:
1. Choose the best legal move from the recommended options.
2. Write down your brief strategy reasoning.
3. Your VERY LAST LINE must strictly format the move as:
"MOVE: r, c"
```

### Step 3: JSON sent to OpenRouter

```json
POST https://openrouter.ai/api/v1/chat/completions
Headers:
  Authorization: Bearer $OPENROUTER_API_KEY
  HTTP-Referer: http://15.204.82.82:8004
  X-Title: CatDogs AI Workbench

Body:
{
  "model": "google/gemini-2.5-flash-lite",
  "messages": [{"role": "user", "content": "...prompt..."}],
  "temperature": 0.2
}
```

OpenRouter uses the same API format as OpenAI, so any of the 100+ supported models work without code changes.

### Step 4: Response Parsing — 3 patterns tried in order

```python
# 1. Explicit format we asked for
"MOVE: 5, 1"           →  re.search(r"MOVE:\s*(\d+),\s*(\d+)")

# 2. Tuple format
"(5, 1)"               →  re.findall(r"\((\d+),\s*(\d+)\)")

# 3. JSON format
{"row": 5, "col": 1}   →  re.search(r'"row"\s*:\s*(\d+).*"col"\s*:\s*(\d+)')
```

### Step 5: Double Safety Net

```
LLM response unparseable  → fallback to Minimax(depth=4)
LLM API crash / timeout   → fallback to Minimax(depth=4)
```

The LLM player never gets stuck. Minimax is always the last resort.

---

## 10. Deployment Flow

### `update_catdogs.sh` — fast update (rsync + restart)

```bash
rsync -avz --exclude='.env' --exclude='temp_repo/' ./ debian@VPS:/tmp/catdogs_update/

ssh debian@VPS <<EOF
    sudo cp -r /tmp/catdogs_update/* /var/www/catdogs/
    sudo chown -R www-data:www-data /var/www/catdogs
    sudo systemctl restart catdogs.service
EOF
```

### `deploy_catdogs.sh` — full deploy (first time or after requirements change)

Adds these steps before restart:
1. Sync audio from `temp_repo/Audio/` (large files, done once)
2. Create virtualenv if missing: `python3 -m venv /var/www/catdogs/venv`
3. Install packages: `pip install -r requirements.txt`
4. Create `.env` if it doesn't exist: `OPENROUTER_API_KEY=...`
5. `systemctl enable catdogs.service` (auto-start on boot)

### File Ownership Rules

| Rule | Reason |
|---|---|
| All files: `www-data:www-data` | Running process needs to read them |
| `.env` is `chmod 600` | Only owner can read the API key |
| `temp_repo/` excluded from rsync | Audio files are large; synced separately |
| `.env` excluded from rsync | Never overwrite production API key |

---

## Summary Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────────┐
│                        VPS (Debian 12)                              │
│                                                                     │
│  systemd                                                            │
│    └─ catdogs.service                                               │
│         └─ uvicorn (port 8004)                                      │
│              └─ FastAPI (app/main.py)                               │
│                   ├─ GET  /           → serves index.html           │
│                   ├─ GET  /static/*   → CSS, JS, MP3, icons         │
│                   ├─ POST /api/game/new    → creates GameSession     │
│                   ├─ POST /api/game/move   → Human move             │
│                   ├─ POST /api/game/step-ai                         │
│                   │    ├─ MinimaxAgent  (pure Python math)          │
│                   │    ├─ MCTSAgent     (random simulations)        │
│                   │    └─ LLMAgent → POST api.openrouter.ai         │
│                   └─ POST /api/game/ai-suggest → hint (Minimax d3)  │
│                                                                     │
│  RAM:  sessions = { "uuid": GameSession(board, config) }           │
│  Disk: /var/www/catdogs/.env   (OPENROUTER_API_KEY, chmod 600)     │
└─────────────────────────────────────────────────────────────────────┘
          ↑↓ HTTP (JSON)
┌─────────────────────────────────────────────────────────────────────┐
│                   BROWSER (any device)                              │
│                                                                     │
│  index.html  — grid of <div class="cell"> elements                 │
│  main.css    — glass-card styling, mobile breakpoints              │
│  app.js      — all state logic:                                     │
│    • matchState machine (idle / playing / paused / round_ended)     │
│    • renderBoard() — rebuilds grid from JSON board array            │
│    • checkAndScheduleAITurn() — recursive AI auto-loop              │
│    • i18n translations (EN / BE / PL / DE / EO)                    │
│    • Audio (MP3 + Web Audio API synthesized beeps fallback)         │
│    • PWA manifest — "Add to Home Screen" on Android/iOS             │
└─────────────────────────────────────────────────────────────────────┘
```
