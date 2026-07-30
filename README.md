# Cats vs Dogs AI Workbench (v1.0.7)

A modernized, high-performance, mobile-responsive **Tic-Tac-Toe AI Workbench** running 24/7 as a native Web Application on Port **8004** of your VPS (`15.204.82.82`).

---

## What's New in v1.0.7

- **FIX — Dog Tournament Win Now Plays Dog Sound**:
  - `playSound('tourney_win')` was always playing `cat_win_tournament_01.mp3` regardless of who won the tournament. Now correctly routes to `dog_win_tournament_01.mp3` when Dogs win.
- **FIX — Cat Move Sound No Longer 404s**:
  - `cat_turn_05.mp3` is missing from the Audio folder; the random range `1-8` was hitting it ~12% of the time. Fixed to use the actual existing files: `01-04, 06-09`.
- **AI Step Delay Increased (550ms → 800ms)**:
  - Server AI waits 800ms before making its move, giving more time for previous move MP3 sounds to play without being cut off.
- **Export Log Button (📥)**:
  - Small export button next to the Real-Time Log header. Click to download all log entries as a timestamped `.txt` file.
- **Brand Renamed: "CatDogs" → "Cats vs Dogs"**:
  - Top-left header, browser tab title, API title, and all Help modal titles updated.
- **Belarusian Translation Improved**:
  - Subtitle, tournament label, button labels, and help modal text refined by the author.

## What's New in v1.0.6

- **FIX — OpenRouter LLM Now Works on VPS**:
  - `deploy_catdogs.sh` now sources the local `.env` and creates `/var/www/catdogs/.env` on the VPS (only if it doesn't already exist), so `OPENROUTER_API_KEY` is available to the service.
  - `.env` is now formally excluded from rsync in both scripts (`--exclude='.env'`).
- **FIX — Original MP3 Sounds Now Play on VPS**:
  - `deploy_catdogs.sh` now includes a dedicated rsync step that syncs `temp_repo/Audio/` → `/var/www/catdogs/static/audio/` before deploying code.
  - `update_catdogs.sh` excludes `static/audio` from `--delete`, so audio assets are preserved on every quick update.
- **FIX — Hint Button (💡) Now Works Independently**:
  - The `💡` hint button is now enabled whenever a game is active, regardless of whether the Hint Mode toggle is on.
  - The hint API (Minimax depth-3) was always working; this was purely a UI enable/disable bug.
- **INFRA — `*.db` Excluded from Deploy Rsync**:
  - `deploy_catdogs.sh` now excludes `*.db` files to prevent local test databases from overwriting live data.
- **DOCS — Full i18n Parity for All Language Help Modals**:
  - All 5 language Help modals (`en`, `be`, `pl`, `de`, `eo`) now contain full content: Game Rules, AI Types, Controls & Sound sections.
- **DOCS — MEMORY.md Created**:
  - New `MEMORY.md` documents full project architecture, VPS setup, deployment workflows, version history, and known patterns for AI coding assistant reference.

---

## What's New in v1.0.5

- **Tournament Match Continuation**:
  - After a round/match ends, if the tournament target wins score has not been reached yet, the main button changes to `▶️ Next Round`.
  - Clicking `▶️ Next Round` starts the next match of the active tournament while **preserving existing scores**!
  - When the tournament is complete or after clicking `🔄 Reset`, the button returns to `🎮 Start Tournament` to begin a fresh 0-0 tournament.
- **OpenRouter Timeout & Fallback Diagnostic Toggle**:
  - Independent **Timeout (sec)** input for P1 and P2 LLMs (default 12 seconds).
  - **Enable Minimax Fallback** checkbox for each LLM player.
- **Single Dynamic Action Button**:
  - Match control button: `🎮 Start Tournament` -> `▶️ Next Round` -> `⏸️ Pause Match` -> `▶️ Continue Match`.
- **Inline Hint Mode (`💡`) & Restart Button (`🔄`)**:
  - Inline hint mode controls and compact tournament score restart button.
- **Light Mode Cell Contrast Overhaul**:
  - Dark slate cell background (`rgba(30, 41, 59, 0.85)`) in Light Mode ensures Dog (`🐶`) and Cat (`🐱`) face outlines are crisp and 100% visible against soft slate page backgrounds.
- **Status Indicator Text Format**:
  - Header badge updated to `:8004 • Ready`, `:8004 • AI Thinking...`, `:8004 • Paused`.

---

## Deployment

### First-Time / Full Deploy (sets up .env and audio on VPS)
```bash
bash deploy_catdogs.sh
```

### Routine Code Updates
```bash
bash update_catdogs.sh
```

> **Note**: `update_catdogs.sh` preserves `.env` and `static/audio/` on the VPS — it only updates code files.

---

## Project Structure

```
CatDogs/
├── app/main.py          # FastAPI backend (API endpoints, session store)
├── app/schemas.py       # Pydantic models
├── agents/              # AI agents: Minimax, MCTS, LLM (OpenRouter)
├── static/              # Frontend (index.html, CSS, JS, audio/)
├── game_logic.py        # Game board, win conditions
├── requirements.txt
├── MEMORY.md            # Architecture & AI assistant reference
├── deploy_catdogs.sh    # Full VPS deploy
└── update_catdogs.sh    # Quick code update
```

---

## VPS

| Property | Value |
|---|---|
| Host | `debian@15.204.82.82` |
| Port | `8004` |
| Path | `/var/www/catdogs` |
| Service | `catdogs.service` (systemd) |
| Python | 3.11 venv |
