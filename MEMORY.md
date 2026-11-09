# CatDogs AI Workbench — MEMORY.md

> **For AI coding assistants**: Read this file first. It is the authoritative single-source-of-truth for this project's architecture, decisions, and known patterns.

---

## Project Identity

| Key | Value |
|---|---|
| **Name** | CatDogs AI Workbench |
| **Current Version** | v1.4.2 |
| **Type** | Full-stack web app (FastAPI backend + vanilla JS frontend) |
| **Port** | 8004 |
| **VPS** | `debian@15.204.82.82` → `/var/www/catdogs` |
| **Service** | `catdogs.service` (systemd, `User=www-data`) |
| **Local Root** | `/home/emax/Documents/eduAI/CatDogs/` |

---

## Architecture Overview

```
CatDogs/
├── app/
│   ├── main.py        # FastAPI app, all API endpoints, session store
│   └── schemas.py     # Pydantic request/response models
├── agents/
│   ├── minimax_agent.py  # Alpha-beta Minimax (configurable depth)
│   ├── mcts_agent.py     # Monte Carlo Tree Search
│   ├── llm_agent.py      # OpenRouter LLM agent (load_dotenv → OPENROUTER_API_KEY)
│   ├── human_agent.py
│   └── base_agent.py
├── static/
│   ├── index.html     # Single-page frontend
│   ├── css/main.css
│   ├── js/app.js      # All frontend logic + i18n TRANSLATIONS dict
│   └── audio/         # MP3 sound assets (deployed separately, NOT in git)
├── game_logic.py      # GameState class (board, win check, available moves)
├── requirements.txt   # fastapi, uvicorn, pydantic, python-dotenv, httpx, requests
├── .env               # OPENROUTER_API_KEY (never synced via rsync, managed on VPS)
├── temp_repo/         # Git clone of upstream repo (Audio/ assets live here)
│   └── Audio/         # Source of MP3 files → deployed to static/audio/
├── deploy_catdogs.sh  # Full deploy: rsync code + audio + create .env on VPS
└── update_catdogs.sh  # Quick update: rsync code only (preserves audio + .env)
```

### API Endpoints

| Method | Path | Description |
|---|---|---|
| GET | `/` | Serves `static/index.html` |
| GET | `/api/config` | Returns board variants, AI models, tournament targets |
| POST | `/api/game/new` | Creates a new game session (in-memory) |
| POST | `/api/game/move` | Executes a human move |
| POST | `/api/game/step-ai` | Executes one AI move |
| POST | `/api/game/ai-suggest` | Returns Minimax depth-3 suggested move (hint) |
| GET | `/static/*` | Static file serving |

---

## Game Variants

| Variant | Grid | Win Condition |
|---|---|---|
| `15x3` | 15 rows × 3 cols | 4 vertical, 3 horizontal/diagonal |
| `12x4` | 12 rows × 4 cols | 4 in any direction |

---

## Player / Agent Types

| Type | Key | Notes |
|---|---|---|
| Human | `"Human"` | Frontend handles clicks, calls `/api/game/move` |
| Server AI | `"Server"` | `MinimaxAgent` or `MCTSAgent`, runs synchronously |
| OpenRouter LLM | `"OpenRouter"` | `LLMAgent`, calls OpenRouter API with `OPENROUTER_API_KEY` |

---

## i18n Translations

All translations live in `static/js/app.js` → `const TRANSLATIONS = { en, be, pl, de, eo }`.

The `modalBody` key contains the **full Help modal HTML** for each language.  
**Rule**: All languages must have the same keys and same Help modal content depth as `en`.  
Languages: English (`en`), Belarusian (`be`), Polish (`pl`), German (`de`), Esperanto (`eo`).

When adding new UI strings, always add them to ALL 5 language dictionaries.

---

## Audio System

- **Source**: `temp_repo/Audio/*.mp3` (git-cloned upstream repo, excluded from rsync)
- **Target on VPS**: `/var/www/catdogs/static/audio/` (deployed once by `deploy_catdogs.sh`)
- **Fallback**: Web Audio API synthesizer (`playSynthBeep()`) kicks in if MP3 fetch fails
- **Files expected by JS** (from `app.js`):
  - `cat_turn_01` to `cat_turn_08` (random 1-8; note `cat_turn_05` missing from source, JS picks 1-8 randomly)
  - `dog_turn_01` to `dog_turn_03`
  - `cat_win_round_01`, `dog_win_round_01`
  - `cat_win_tournament_01`
- **Never delete** `static/audio/` from VPS — `update_catdogs.sh` excludes it explicitly

---

## Secrets & Environment

- **`.env`** is in `.gitignore` AND excluded from rsync (`--exclude='.env'`)
- The `.env` on VPS is created **once** by `deploy_catdogs.sh` (only if it doesn't exist)
- The local `.env` is sourced by `deploy_catdogs.sh` to pass the key to VPS via SSH heredoc
- `agents/llm_agent.py` uses `load_dotenv()` — it reads `/var/www/catdogs/.env` at startup
- The VPS `.env` has `chmod 600` and `chown www-data:www-data`

---

## Deployment Workflow

### Full Deploy (first time or after environment changes)
```bash
bash deploy_catdogs.sh
```
Performs:
1. Sources local `.env` to get `OPENROUTER_API_KEY`
2. Rsyncs `temp_repo/Audio/` → VPS `/var/www/catdogs/static/audio/`
3. Rsyncs code → VPS `/tmp/catdogs_update/` (excludes: `venv`, `__pycache__`, `.git`, `temp_repo`, `.env`, `static/audio`, `*.db`)
4. SSH: copies tmp → `/var/www/catdogs/`, sets up venv, installs pip deps
5. SSH: creates `.env` on VPS (if missing)
6. SSH: `chown www-data`, `daemon-reload`, `enable`, `restart catdogs.service`

### Quick Update (routine code/UI changes)
```bash
bash update_catdogs.sh
```
Performs:
1. Rsyncs code only (excludes: `venv`, `__pycache__`, `.git`, `temp_repo`, `.env`, `static/audio`, `*.db`, `deploy_catdogs.sh`, `update_catdogs.sh`, `test_*`)
2. SSH: copies, chowns, restarts service

---

## VPS Structure (as of 2026-07-30)

```
/var/www/catdogs/
├── README.md
├── MEMORY.md
├── game_logic.py
├── requirements.txt
├── .env               # www-data:www-data, chmod 600
├── __pycache__/
├── agents/
├── app/
├── static/
│   ├── css/
│   ├── js/
│   └── audio/         # MP3 assets (deployed by deploy_catdogs.sh)
└── venv/              # Python 3.11 venv
```

Owner: `www-data:www-data` | Service: `catdogs.service` (systemd)

---

## Version History

### v1.4.2 (2026-11-09)
- **PERFORMANCE / MINIMAX ~380x FASTER (d=5: ~42s -> ~0.1s on a mid-game 12x4 board)**: v1.4.1's positional heuristic returned distinct scores while moves were still searched in random order, so Alpha-Beta almost never pruned, and every node rescanned the board. `MinimaxAgent` now (1) precomputes all wall-unblocked windows + per-cell window index once per turn (`_prepare`), (2) orders moves by tactical priority (win > block > 2-in-row, `_priority`), (3) keeps an incrementally-updated proximity move set (`_expand`) instead of `get_available_moves()` per node. `minimax()`/`evaluate_board()` remain as backward-compatible entry points (LLM pre-eval, Pie swap).
- **PERFORMANCE / MCTS ~6x FASTER**: Rollouts shuffle the empty-cell list once and use `check_win_from` per stone (`MCTSAgent._random_rollout`) instead of a full neighbour scan per step. 10,000 sims ~1.8s (was ~11.7s). Tier 3+ (>=500 sims) also does a 1-ply "take win / block loss" check first.
- **BUGFIX / LIVE SLIDERS**: `syncOpponentSettingsLive()` was only bound to `<select>`s, so lowering Minimax Depth (or MCTS/temperature/timeout/fallback/custom model) mid-game never reached the server. All AI controls now hot-sync on `change`, and the log prints e.g. `Opponent settings updated live: Cat -> Human | Dog -> Minimax (d=2)`.
- **UI / VERTICAL GLASS TOTEM**: The horizontal win-rule strip above the board was replaced by `#rules-totem-card`, a vertical 82px card docked left of the board (desktop: absolutely positioned in `.board-wrapper`; mobile: bottom of `.floating-side-dock`). Sections: `🎯 Win ↔️/↗️/↕️`, `🥧 Pie`, `🦴 x N`, `⏳ Next` (queued rules). It shows the rules of the board IN PLAY (`boardRules`), never unapplied dropdown edits.
- **UX / MID-GAME RULE CHANGES**: The 5 structural dropdowns (Preset, Variant, First Move, Balancing, Bone Walls) get a greyish dashed "soft-lock" look (`.rules-locked`) whenever `matchState !== 'idle'` but stay clickable. Changing one opens a 3-option modal: **Restart Now (0-0)** / **Queue for Next Round** / **Cancel** (previously the modal only fired after the first round was won, so Round-1 changes silently desynced the HUD from the board). Queued rules apply when the next round starts.
- **UI / MCTS 9-TIER GRADATION**: MCTS slider is now tiers 1-9 -> 100/250/500/1000/1500/2500/4000/6000/10000 simulations with the same localized, colour-coded badges as Minimax (names derived from `depthTiers`). Backend schema limit raised to `le=10000`; frontend sends the simulation count (`mctsSims()`).
- **TOOLS**: `vps_multi_app_setup/llm-models-prices-comparison_v3.py` - OpenRouter price tool with lists (watchlist/popular/cheapest/expensive/fast-game/free/catdogs), `reasoning` column, interactive menu, `-h`. Audit found `anthropic/claude-3.5-haiku`, `inclusionai/ling-2.6-flash`, `ibm-granite/granite-4.0-h-micro` no longer exist on OpenRouter (TODO: refresh CatDogs presets).
- **TESTS**: `test_catdogs_api.py` adds Minimax d=5 < 1s, win/block tactics, MCTS speed/board-restore, 10,000-sim schema check.

### v1.4.1 (2026-11-09)
- **UI / WIN-RULE HUD STRIP**: Added an always-visible compact objective pill (`#rules-summary-pill`) beneath the top header (`🎯 Win: ↔️ 3  ↗️ 3  ↕️ 4` on 15x3, `↔️ 4  ↗️ 4  ↕️ 4` on 12x4, plus active wall/pie badges). Localized across all 5 languages (`en`, `be`, `pl`, `de`, `eo`).
- **AI / POSITIONAL MINIMAX EVALUATION**: Implemented `MinimaxAgent.evaluate_board()` at `depth == 0`. Instead of returning `0` (which previously made Minimax play randomly among adjacent cells until a forced win appeared), it evaluates open, unblocked prospective winning windows (skipping lines cut by Bone Walls) and central corridor control. Heuristic scores are clamped to `(-85, +85)`.
- **PERFORMANCE / FAST INCREMENTAL WIN CHECK**: Added `GameState.check_win_from(r, c)` testing only the lines passing through `(r, c)`. Minimax and MCTS now pass `last_move=(r, c)`, achieving a ~6-8x speedup per node.
- **BACKEND / SESSION TTL CLEANUP**: Added `cleanup_sessions()` on `POST /api/game/new` evicting sessions older than 2 hours (`SESSION_TTL_SECONDS = 7200`) and enforcing `MAX_SESSIONS = 300` by LRU `last_active` timestamps, eliminating unbounded RAM leaks.
- **AI / LLM WALL AWARENESS & DEPTH WIRING**:
  - LLM prompts now explicitly include active Bone Wall coordinates and geometry rules.
  - LLM pre-evaluation and fallback now properly respect the user's Minimax Depth slider setting (`minimax_depth`).
  - Replaced invalid document reranker `voyageai/rerank-2.5-lite` with `anthropic/claude-3.5-haiku` in OpenRouter model lists.
- **I18N / TRANSLATIONS BUGFIX**: Fixed key mismatch in `TRANSLATIONS.en` (`minimaxOptions` -> `depthTiers`), restoring descriptive tier badges (`4 (Default 🎯)`) in English.
- **UI / RESIZE WALL DRIFT BUGFIX**: Debounced resize and orientation change handlers now trigger `renderWalls()`, ensuring Bone Walls remain anchored to cell borders.
- **CLEANUP / DEAD CODE REMOVAL**: Removed legacy `wall_placement_pending` and human interactive wall placement endpoints/handlers leftover from the removed `player_1` wall mode.
- **AUDIO / NORMALIZATION**: Standardized audio folder to lowercase `static/audio/` in Git and primary JS fetch paths.

### v1.3.1 (2026-10-20)
- **BUGFIX / PIE RULE**: Pie stages were hard-wired to "Cat (P1) opens, Dog (P2) decides" (`current_turn == 2` / `== 1` in `GameSession.get_pie_stage`, and a fixed `target_next` in `step-ai` and `/api/game/pie-swap`). When Dog opened (First Move = Dogs, Random, or Loser Starts after a Cat win), nobody — human or AI — got a swap; a human Cat facing an AI Dog never got the option while the AI could swap only when Cat opened.
  - `GameSession` now stores `opener` (the round's starting player). `get_pie_stage` is opener-relative: `pie_move1` / `grand_pie_move1` → responder (non-opener) decides after move 1; `big_pie_move2` / `grand_pie_move2` → opener decides after move 2.
  - New `GameSession.pie_target_next(stage)` (opener moves next after a swap, except `grand_pie_move2` where the responder moves next). Used by both the AI swap path and `POST /api/game/pie-swap`.
  - German `pie_move1` prompt no longer hard-codes "als Hund".
  - Agents' `should_swap` already took `player_id`, so no change needed there.
- **UI / PLAYER HEADERS**: "🐱 Agent Type" / "🐶 Agent Type" section headers in the left panel are now bold (800), centered, team-colored with a team-colored underline (`.config-box-header`, `.player-title`). Sub-labels inside player boxes (Agent Type, Algorithm, Minimax Depth, MCTS Simulations, LLM Model, Temperature, Timeout) are light (300) italic and slightly smaller (`.player-config-box .form-group label`).
- **VERSION**: Bumped to v1.3.1 (`app/main.py` FastAPI version, `static/index.html` badge).

### v1.2.8 (2026-09-02)
- **MOBILE / CONSOLE-STYLE GAMING HUD**:
  - **Single-Row Match Deck**: Header bar on mobile is reduced strictly to Row 1 (`[🐱 Cat Human 0]` vs `[0 Dog Server 🐶]`). 2nd row eliminated completely.
  - **Emerald Green Glowing Turn Frame**: Replaced the separate text turn pill with an intuitive glowing green border on the active player card (`border: 2px solid #10b981; box-shadow: 0 0 16px rgba(16, 185, 129, 0.45)`). Inactive card dims to 70% opacity.
  - **Left-Flank Floating Controls**: Docked all controls cleanly to the left flank with generous breathing space to the board:
    1. Floating Action button (`🎮 Start`, `⏸️ Pause`, `▶️ Next<br>Round` in two tight rows).
    2. Floating Preset selector (`[ Easy ▾ ]`).
    3. Floating Tools Row with two **identical square icon buttons** for Settings (`⚙️`) and Log (`📊`).
  - **Dismissable Victory Popup**: Center glass overlay (`🎉 Cat Wins!`, `🏆 Dog Wins!`) that dismisses instantly when tapping anywhere on the screen.
  - **100% Scroll Lock & Zero Reflows**: In-flow Settings and Log panels below the board are hidden on mobile (`display: none;`). Page height is locked to `100vh; overflow: hidden; overscroll-behavior: none;`. Board dimensions remain 100% frozen with zero jumping.
- **DESKTOP ISOLATION**: Desktop version remains 100% untouched.

### v1.2.7 (2026-09-02)
- **MOBILE / BOARD SCROLL IMMOBILITY**: Implemented JavaScript-computed static pixel sizing (`--board-cell-size`) calculated once on load and resize only. Completely eliminates all layout recalculations and dimension shifting when scrolling on mobile.
- **MOBILE / 3-WAY ROW 2 MATCH DECK**: Restructured Row 2 on mobile into an exact 1/3 - 1/3 - 1/3 split: `[🎮 Start]` (single clean icon), `[Turn: Cat]` (clean text without duplicate emoji), and `[Easy ▾]` (Rules Preset selector).
- **MOBILE / FLOATING DOCK & BOTTOM SHEETS**: Pinned two floating glass pills (`⚙️ Settings` and `📊 Log`) into the empty left flank beside the 15x3 board. Tapping them slides up a modern mobile bottom sheet drawer, eliminating the need to scroll down past the board during gameplay.
- **I18N / CAT & DOG LOCALIZATION & PRESET REFINEMENTS**:
  - Cat & Dog names localized across all 5 languages (`Cat`/`Dog`, `Kot`/`Pies`, `Кот`/`Сабака`, `Katze`/`Hund`, `Kato`/`Hundo`).
  - Belarusian preset names refined: `Лёгка`, `Сярэдне`, `Цяжка`, `Профі`, `Сваё`.
  - Punchy, localized end-of-round tags (`🎉 Cat Wins!`, `🎉 Katze siegt!`, `🎉 Кот перамог!`, `🏆 Cat Champ!`, `🤝 Draw!`).
- **DESKTOP ISOLATION**: Floating dock and mobile preset selector hidden on desktop (`display: none`). Desktop 3-column layout remains 100% untouched.

### v1.2.6 (2026-09-02)
- **MOBILE / VIEWPORT SCROLL STABILITY**: Replaced `100dvh` with `100svh` (Small Viewport Height) for smartphone board grid dimensions. Eliminates layout recalculations and dimension shifting when the mobile address bar collapses/expands, keeping bone walls solidly aligned.
- **MOBILE / TAP-TO-REVEAL VERSION**: Streamlined mobile header to `🐱🐶 Cats vs Dogs`. The version tag `v1.2.6` is hidden by default and smoothly fades in upon tapping the brand title, automatically self-fading after 2 seconds.
- **MOBILE / SYMMETRIC 34px ACTION BUTTONS**: Styled language selector as a uniform 34px × 34px square icon button (`🇬🇧`), perfectly matching Sound (`🔊`), Theme (`☀️/🌙`), and Help (`❓`).
- **MOBILE / FACE-OFF MATCH CONTROLS**: Symmetrical 2-row layout on mobile: Row 1 features side-by-side player score cards with face-off center scores (`[🐱 Cat Human 0] [0 Dog Server 🐶]`), Row 2 features `[🎮 Start/Pause]` (56%) and `[Turn: Cat 🐱]` (38%).
- **UI / RULES BUTTON RENAMED TO APPLY**: Renamed button next to Rules dropdown from `🔄 Reset` to `🔄 Apply` across all 5 languages to accurately represent its action of applying chosen rules.
- **UI / LIGHT MODE DEFAULT**: Set crisp 3D beveled Light mode as the initial default theme across the web-app.

### v1.2.5 (2026-09-02)
- **MOBILE / SMARTPHONE UX OVERHAUL**: Comprehensive mobile experience enhancements while strictly preserving 100% of the desktop UI/UX:
  - **Zero-Overflow Header**: Compact 34px icon actions with zero clipping of Language, Sound, Theme (`🌙`), and Help (`❓`) on 375px–412px viewports.
  - **2-Tier Mobile Match Control Deck**: Restructured `.unified-header-bar` on smartphones into 2 balanced rows (`[Action] + [Turn Pill]` on Top, `[Cat Score] vs [Dog Score]` on Bottom) with 100% visibility.
  - **Full-Screen "No-Scroll" Viewport Grid**: Dynamically sized game tiles (`~38px–42px`) taking maximum advantage of phone screen space, fitting the entire active gameplay viewport with zero vertical page scrolling required.
  - **Settings & Logs below the fold**: Accordion fold keeps settings and real-time logs neatly tucked away until scrolled.

### v1.2.4 (2026-09-01)
- **UI / 12x4 SQUARE GEOMETRY**: Fixed cell height calculation for 12x4 mode. Both `15x3` and `12x4` share the exact same cell dimension (`min(60px, calc((72vh - 120px) / 15))` with `aspect-ratio: 1 / 1`), ensuring individual tiles in `12x4` are the exact same size as `15x3` while making the grid naturally wider and shorter.
- **UI / MINIMAX DEPTH DIFFICULTY TIERS**: Added inline color-coded badges and real-time visual tiers directly in the slider header line with zero extra space:
  - `Depth 1–2 (Green #10b981)`: `1 (Very Easy 😊)` / `2 (Easy 🟢)`
  - `Depth 3–5 (Indigo #6366f1)`: `3 (Balanced ⚡)` / `4 (Default 🎯)` / `5 (Challenging 🧠)`
  - `Depth 6–7 (Rose #ec4899)`: `6 (Hard 🌸)` / `7 (Master 🌹 ~3s)`
  - `Depth 8–9 (Crimson Red #ef4444)`: `8 (Extreme 🔥 ~25s)` / `9 (Grandmaster ⚠️ min!)`
  - Translated across all 5 languages.

### v1.2.3 (2026-09-01)
- **GAMEPLAY / HUMAN WALL PLACEMENT**: Added dedicated interactive **Wall Placement Mode** for the `1 Player Wall` rule preset:
  - **Edge Slots (Desktop)**: Interactive clickable horizontal (`.wall-slot-h`) and vertical (`.wall-slot-v`) edge targets between all cells with golden glowing 3D Bone hover preview (`🦴`).
  - **Two-Cell Tap (Mobile/Touch)**: Tapping any cell highlights it in gold; tapping an adjacent neighbor cell immediately places the Bone Wall on their shared border.
  - **Turn Progression**: Placing the Bone Wall counts as Move 1 and immediately transitions the turn to Player 2 (Dog) to place the first stone.
  - **Asset Paths**: Normalized all static asset links for direct file (`file://`) and reverse-proxy deployment.

### v1.2.2 (2026-09-01)
- **UI / RULES PRESETS**: Renamed card to `🏆 Rules` and added inline Presets dropdown (`Easy [Default]`, `Medium`, `Advanced`, `Profi`, `Custom`) with bidirectional sync.
- **UI / 3-OPTION MODAL & ROLLBACK FIX**: Upgraded confirmation modal to 3 explicit options: `[🔄 Apply & Reset (0–0)]`, `[▶️ Apply & Continue Score]`, and `[❌ Cancel]`. Fixed bug by caching active values and instantly rolling back select elements on Cancel.
- **UI / ZERO HEIGHT JUMP**: Set fixed rigid height (`52px; box-sizing: border-box;`) on `.unified-header-bar` and simplified action button labels (`🎮 Start`, `⏸️ Pause`, `▶️ Resume`, `▶️ Next Round`), completely eliminating layout shifts and vertical board jumping.
- **AUDIO / MOVE SOUNDS**: Restored genuine cat meow and dog bark audio files (`cat_turn_01.mp3`...`cat_turn_09.mp3`, `dog_turn_01.mp3`...`dog_turn_03.mp3`) with case-insensitive FastAPI static routing.
- **AI / NO-SWAP FEEDBACK**: Added floating HUD badge `[🐾 AI Kept Role]` and real-time log entry when AI evaluates opening and retains original role.
- **LOGGING**: Real-Time Log prints rich rules configuration at the start of each round.
- **INTERACTION**: Enabled double-click / 2nd click on board to advance to the next round immediately.

### v1.2.1 (2026-09-01)
- **UI / HEADER RESTORATION**: Restored exact polished header design from v1.0.9 / 09-17 screenshot: `.glass-card` header container, `🐱🐶` logo icon badge, gradient version tag `v1.2.1`, clean icon buttons, and green status pill.
- **UI / LAYOUT STABILITY**: Converted Pie Rule swap notification banner to **Option A (Floating HUD Overlay Pill)** positioned absolutely over the upper board area. Zero layout shifts or board jumping when swap banners appear or disappear.
- **UI / WORKFLOW**: Relocated `[🎮 Start Tournament]` action button directly to the top-left of the center game area (left of the Cat card), unifying controls with the score banner.
- **GAMEPLAY / INTERACTION**: Enabled **second-click quick start**: clicking an idle cell opens the prompt chip; clicking that same cell a second time immediately starts the tournament and places the opening stone.

### v1.2.0 (2026-09-01)
- **GAMEPLAY / BALANCING**: Added complete **Pie Rule Suite** (all enforcing Loser Starts):
  - `Pie Rule (1-Move Swap)`: Opener plays Move 1, opponent can swap or continue.
  - `Big Pie Rule (2-Move Swap)`: Opener plays Move 1, opponent plays Move 2, then opponent can swap all marks (`🐱 ↔ 🐶`) or keep playing.
  - `Grand Pie Rule (Gomoku Swap2)`: Opener plays Move 1, opponent can swap or play Move 2. If Move 2 placed, Opener can swap all marks (`🐱 ↔ 🐶`) on Move 3 or play normally.
- **OBSTACLES & GEOMETRY**: Added optional **3D Stylized Bone Walls (`🦴`)**:
  - Rendered as ivory 3D embossed bones with drop-shadows along grid borders.
  - Straight orthogonal lines (horizontal/vertical) blocked by a single bone.
  - Diagonal streaks blocked **only if two or more bones meet at the shared corner vertex (a walled junction)**.
  - Presets: `0 Walls (Default)`, `1 Random Wall`, `3 Random Walls`, `1 Player (Place Wall Move 1)`.
- **UI & AESTHETICS**:
  - Grouped settings into a unified **`🏆 Tournament & Rules`** sub-card with `[🔄 Reset]` in its header.
  - Added **Quick-Start Tile Prompt**: Clicking any empty cell on an idle board opens a floating `[🎮 Start Match Here]` chip (auto-fades in 3s or starts match on click) while triggering a 1.2s `@keyframes attentionPulse` on the Start button.
  - Added **3D Coin-Flip Swap Notification**: 0.45s 3D Y-axis flip (`rotateY(180deg)`) on swapped tiles + floating auto-fade HUD badge `[🔄 Roles Swapped!]`.
  - Added **Anti-Fool Confirmation Modal**: Prompts confirmation before modifying opponents or rules mid-tournament.
  - Updated Help modal and full multilingual support across all 5 languages (`en`, `be`, `pl`, `de`, `eo`).

### v1.1.0 (2026-09-01)
- **GAMEPLAY / BALANCING**: Added customizable **First Move** tournament balancing settings:
  - `Loser Starts (Alt on Draw)` (Default): Match 1 starts with Cat; subsequent matches start with the previous match's loser (alternates on draw).
  - `Cats (Player 1)` / `Dogs (Player 2)`: Fixed starter.
  - `Alternate Rounds`: Strict round-by-round rotation.
  - `Random (50/50)`: Random round opener.
  - `Pie Rule (Adv. Swap)`: Cat plays Move 1; Dog can choose to swap marks or play normally. AI players evaluate opening strength and swap automatically.
- **BACKEND / API**: Added `starting_player` & `first_move_mode` to `NewGameRequest`, `GameState.pie_swap()`, and `POST /api/game/pie-swap`.
- **UI / i18n**: Integrated interactive Pie Rule prompt banner for Human players, updated Help modal and UI strings across all 5 languages (`en`, `be`, `pl`, `de`, `eo`).

### v1.3.0 (2026-09-02)
- **AI**: `MinimaxAgent` now has a native `should_swap(game_state, player_id, pie_stage) -> bool` method using dual-branch Minimax evaluation: compares `eval_keep` (stay as current team) vs `eval_swap` (invert board, play as opponent). Depth capped at `min(depth-1, 3)` to control latency. Completely replaces the old coordinate-based heuristic for Minimax.
- **AI**: `MCTSAgent` now has a native `should_swap(game_state, player_id, pie_stage) -> bool` method using Monte Carlo dual-branch: runs `simulations//4` rollouts as current team vs `simulations//4` rollouts on the inverted board as the opponent team. Chooses the branch with a higher win score.
- **BACKEND**: `app/main.py` pie swap dispatch now checks `hasattr(agent, 'should_swap')` and routes Minimax/MCTS through native evaluation; LLM agents fall back to the coordinate heuristic.
- **UX**: Swap toast notifications (`🔄 Roles Swapped!`, `🐾 AI Kept Role`) now persist for **5 seconds** instead of 1.25s. Auto-dismissed without extra clicks when: the human clicks a tile, the opponent's AI move arrives, or a new game starts. Managed by a shared clearable `swapToastTimeout`.

- **RULES**: Separated First Move (Starting Player) and Balancing (Pie Rules) into two independent dropdowns.
- **RULES**: Updated Bone Walls options to `none` (0), `3_random` (3), `5_random` (5), `7_random` (7). Completely removed `player_1` mode, eliminating the 3-Cats-vs-1-Dog anomaly at the root cause.
- **PRESETS**: Configured refined harmonized presets: Easy (Loser Starts + 0 Walls + No Pie), Medium (Loser Starts + 0 Walls + Pie), Advanced (Loser Starts + 5 Walls + Pie), Profi (Loser Starts + 5 Walls + Grand Pie).
- **UI/UX**: Streamlined player cards for both Desktop and Mobile by removing redundant "Cat" / "Dog" text labels: now displays clean, language-neutral `[ 🐱 Human 0 ]` vs `[ 0 Server 🐶 ]`.

### v1.0.10 (2026-09-01)
- **UI/UX**: Re-architected playfield board into a modern polished retro Minesweeper 3D beveled design in Light Mode (silver-slate sunken recess, raised beveled tiles, depressed/sunken played tiles).
- **UI/UX**: Added embossed dark-slate mechanical 3D tile aesthetics for Dark Mode with metallic highlight bevels and tactile click depression.
- **UI/UX**: Refined cell gaps, 3D border-radius, interactive `:active` tile depression, and drop-shadows on emoji marks.

### v1.0.6 (2026-07-30)
- **FIX**: `OPENROUTER_API_KEY` now correctly deployed to VPS via `deploy_catdogs.sh`
- **FIX**: Audio MP3s now synced to VPS `static/audio/` (were missing; synth beeps were used as fallback)
- **FIX**: Hint `💡` button now works independently of Hint Mode checkbox
- **INFRA**: `.env` formally excluded from both rsync scripts (`--exclude='.env'`)
- **INFRA**: `static/audio/` protected from `--delete` in `update_catdogs.sh`
- **INFRA**: `*.db` excluded from `deploy_catdogs.sh` rsync
- **DOCS**: Full Help modal content added to all 5 language translations (`be`, `pl`, `de`, `eo`)
- **DOCS**: MEMORY.md created; README.md updated

### v1.0.5 (2026-07-29)
- Tournament match continuation with `▶️ Next Round`
- OpenRouter Timeout & Fallback diagnostic toggle (per-player)
- Single dynamic action button: `🎮 Start` → `▶️ Next Round` → `⏸️ Pause` → `▶️ Continue`
- Inline Hint Mode (`💡`) & compact restart button (`🔄`)
- Light mode cell contrast overhaul (dark slate background)
- Status badge: `:8004 • Ready`, `:8004 • AI Thinking...`, `:8004 • Paused`

---

## Known Patterns & Rules

- **Session store**: In-memory `dict[str, GameSession]` — sessions are lost on service restart
- **AI step loop**: Frontend polls `/api/game/step-ai` in a JS `setTimeout` loop; `isProcessing` flag prevents re-entrancy
- **Turn switching**: `game.current_turn` is mutated directly in the API after each move
- **Fallback**: `LLMAgent` falls back to `MinimaxAgent(depth=3)` on timeout/error if `fallback_enabled=True`
- **Static mount**: `app.mount("/static", ...)` must come AFTER all route definitions
- **`copy_audio_assets()`**: Startup function in `main.py` — harmless no-op if `temp_repo/Audio/` absent on VPS
- **CORS**: `allow_origins=["*"]` — intentional for multi-origin testing
- **Hint button**: `btnSuggest.disabled = false` whenever game is in progress (not gated by Hint Mode checkbox)

---

## Files NEVER to Sync to VPS via rsync

- `.env` — contains API keys
- `venv/` — must be built on VPS with correct Python version
- `__pycache__/` — platform-specific bytecode
- `.git/` — version control
- `temp_repo/` — upstream repo clone (audio deployed separately)
- `static/audio/` — deployed once by full deploy, never overwritten by quick update
- `*.db` — live database files
- `deploy_catdogs.sh`, `update_catdogs.sh` — deployment scripts (excluded from quick update only)
- `test_*` — local test files
