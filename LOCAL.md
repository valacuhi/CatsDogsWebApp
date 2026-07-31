# Running Cats vs Dogs Locally (localhost)

> **No VPS needed.** Everything runs on your own machine. The browser talks to a local Python server instead of the remote VPS.

---

## Quick Start (3 commands)

```bash
# 1 — go to the project folder
cd /home/emax/Documents/eduAI/CatDogs

# 2 — install dependencies (first time only)
pip install -r requirements.txt

# 3 — start the server
uvicorn app.main:app --host 127.0.0.1 --port 8004 --reload

# then open in your browser:
# http://localhost:8004
```

That's it. The `--reload` flag makes the server restart automatically whenever you edit a Python file.

---

## Prerequisites

| What | Minimum version | Check with |
|---|---|---|
| Python | 3.9+ | `python3 --version` |
| pip | any | `pip --version` |

No Docker, no Node.js, no database required.

---

## File Map — What Is Essential?

### ✅ ESSENTIAL — the app won't start without these

```
CatDogs/
│
├── app/
│   ├── main.py         ← FastAPI routes & session management
│   └── schemas.py      ← Pydantic request/response models
│
├── agents/
│   ├── __init__.py     ← exports MinimaxAgent, MCTSAgent, LLMAgent
│   ├── base_agent.py   ← abstract base class (3 lines)
│   ├── minimax_agent.py← Minimax + Alpha-Beta algorithm
│   ├── mcts_agent.py   ← Monte Carlo Tree Search algorithm
│   ├── llm_agent.py    ← OpenRouter LLM integration
│   └── human_agent.py  ← placeholder for Human player type
│
├── game_logic.py       ← board, win detection, available moves
├── requirements.txt    ← Python package list
│
└── static/
    ├── index.html      ← the entire UI structure
    ├── manifest.json   ← PWA metadata (harmless if missing)
    ├── css/
    │   └── main.css    ← all styling
    └── js/
        └── app.js      ← all frontend logic (translations, AI loop, rendering)
```

### 🟡 NEEDED FOR OPENROUTER LLM ONLY

```
CatDogs/
└── .env                ← contains OPENROUTER_API_KEY=sk-or-...
```

Without `.env`, Human and Server AI (Minimax/MCTS) work fine. The OpenRouter player type will show an error — everything else is unaffected.

### 🟢 NICE TO HAVE — sounds play without these but fall back to synthesized beeps

```
CatDogs/
└── static/
    └── audio/
        ├── cat_move_01.mp3
        ├── dog_move_01.mp3
        ├── cat_win.mp3
        ├── dog_win.mp3
        └── ...
```

If `static/audio/` is empty or missing, `app.js` automatically falls back to synthesized beeps via the Web Audio API. The app is fully playable without the MP3 files.

### ❌ NOT NEEDED LOCALLY — VPS/deployment only

```
CatDogs/
├── deploy_catdogs.sh       ← full VPS first-time deployment
├── update_catdogs.sh       ← fast VPS code sync
├── vps_multi_app_setup_guide.md
├── temp_repo/              ← audio source files (large, VPS only)
├── MEMORY.md               ← AI assistant notes
├── ARCHITECTURE.md         ← documentation only
├── README.md               ← documentation only
└── test_catdogs_api.py     ← API test script (useful but not required)
```

---

## Step-by-Step Setup

### Step 1 — Clone or copy the project

If you already have the folder at `/home/emax/Documents/eduAI/CatDogs`, skip this step.

```bash
git clone <your-repo-url> CatDogs
cd CatDogs
```

### Step 2 — Create a virtual environment (recommended)

A virtual environment isolates the packages from your system Python:

```bash
python3 -m venv venv            # create it
source venv/bin/activate        # activate (Linux/Mac)
# venv\Scripts\activate.bat     # activate (Windows)
```

Your prompt will change to show `(venv)` when active.

### Step 3 — Install Python packages

```bash
pip install -r requirements.txt
```

This installs:
- `fastapi` — web framework
- `uvicorn` — the ASGI web server
- `pydantic` — data validation
- `python-dotenv` — reads `.env` files
- `requests` — HTTP client (for OpenRouter calls)

### Step 4 — Set up the API key (optional — only for OpenRouter player)

Create a file called `.env` in the project root:

```bash
echo "OPENROUTER_API_KEY=sk-or-your-key-here" > .env
```

Or open it in a text editor and add:
```
OPENROUTER_API_KEY=sk-or-your-key-here
```

Get a free key at [openrouter.ai/keys](https://openrouter.ai/keys).

> ⚠️ Never commit `.env` to Git. It is already in `.gitignore`.

### Step 5 — Start the server

```bash
uvicorn app.main:app --host 127.0.0.1 --port 8004 --reload
```

You should see:
```
INFO:     Started server process [12345]
INFO:     Waiting for application startup.
✅ Audio assets initialized in static/audio/
INFO:     Application startup complete.
INFO:     Uvicorn running on http://127.0.0.1:8004 (Press CTRL+C to quit)
```

### Step 6 — Open the app

Open your browser and go to:

```
http://localhost:8004
```

or equivalently:

```
http://127.0.0.1:8004
```

---

## Using a Different Port

If port 8004 is already in use on your machine:

```bash
uvicorn app.main:app --host 127.0.0.1 --port 9000 --reload
# then open: http://localhost:9000
```

---

## Using Audio Files Locally

The MP3 sounds are stored in `temp_repo/Audio/` (not synced to the repo by default). When the server starts, `app/main.py` automatically copies them to `static/audio/`:

```python
# in app/main.py — runs on startup
def copy_audio_assets():
    src = "temp_repo/Audio/"
    dst = "static/audio/"
    if os.path.exists(src):
        copy all .mp3 files to dst
```

If `temp_repo/Audio/` doesn't exist on your machine, the server still starts fine — the browser falls back to synthesized beeps.

To add audio manually: copy `.mp3` files directly into `static/audio/`.

---

## Running Without a Virtual Environment

If you don't want to use `venv`, install directly into your system Python:

```bash
pip3 install fastapi uvicorn pydantic python-dotenv requests
uvicorn app.main:app --host 127.0.0.1 --port 8004 --reload
```

---

## Stopping the Server

Press `Ctrl+C` in the terminal where uvicorn is running.

---

## Troubleshooting

### `ModuleNotFoundError: No module named 'fastapi'`
You're not in the virtual environment, or packages aren't installed.
```bash
source venv/bin/activate
pip install -r requirements.txt
```

### `ERROR: [Errno 98] Address already in use`
Port 8004 is taken. Either stop the other process or use a different port:
```bash
uvicorn app.main:app --port 9000 --reload
```

### `OPENROUTER_API_KEY not found in environment`
Create the `.env` file as shown in Step 4, or just avoid using the OpenRouter player type. Human vs Server AI works without any API key.

### App loads but board is blank / JS errors in console
Make sure `static/js/app.js` and `static/css/main.css` exist and are not empty. Open browser DevTools (`F12`) → Console tab to see the exact error.

### Sounds don't play
Check that `static/audio/*.mp3` files exist. If they don't, the app falls back to synthesized beeps automatically — this is expected behavior, not an error.

---

## Minimum File Set (copy-paste list)

If you want to give the app to someone with only the essential files:

```
CatDogs/
├── app/main.py
├── app/schemas.py
├── app/__init__.py         (may be empty)
├── agents/__init__.py
├── agents/base_agent.py
├── agents/minimax_agent.py
├── agents/mcts_agent.py
├── agents/llm_agent.py
├── agents/human_agent.py
├── game_logic.py
├── requirements.txt
├── static/index.html
├── static/css/main.css
└── static/js/app.js
```

**13 files total.** Everything else is optional.

---

## What's Different from the VPS Version?

| Property | Localhost | VPS |
|---|---|---|
| Server starts | `uvicorn` command in terminal | `systemd` auto-starts on boot |
| Port | `localhost:8004` | `15.204.82.82:8004` |
| Access | Only your machine | Anyone on the internet |
| Restart on crash | Manual | Automatic (`Restart=always`) |
| Game sessions | Lost when you Ctrl+C | Lost when service restarts |
| `.env` | Your local file | `/var/www/catdogs/.env` on VPS |
| `--reload` flag | Yes (auto-restart on code edit) | No (must `systemctl restart`) |

The app code is **identical** — only how it is launched and served changes.
