# 🐱 Cats vs Dogs AI Workbench (CatsDogsWebApp) 🐶

[![Live Demo](https://img.shields.io/badge/Live--Demo-Online%2024%2F7-brightgreen?style=for-the-badge)](http://15.204.82.82:8004)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Python](https://img.shields.io/badge/Python-3.9%2B-blue.svg)](https://www.python.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.100%2B-009688.svg)](https://fastapi.tiangolo.com/)

> 🌐 **Try it Live (Online 24/7)**: You can test the application immediately in your browser without any installation: **[http://15.204.82.82/catdogs/](http://15.204.82.82/catdogs/)**

![CatsDogsWebApp Overview](CatsDogsWebApp-overview.png?v=1.2.4)


A modern, high-performance, mobile-responsive **Tic-Tac-Toe AI Workbench** featuring tactile **Minesweeper-inspired 3D beveled tiles** in Light Mode, **embossed mechanical slate tiles** in Dark Mode, multiple AI engines (Minimax Alpha-Beta, Monte Carlo Tree Search, and OpenRouter LLMs), interactive sound effects, multilingual UI support, and customizable tournament play.


---

## 🎮 How to Play

### 1. Game Overview
- **Board Grid Variants**: 
  - **15x3 Grid**: Connect 4 tokens vertically, or 3 tokens horizontally/diagonally to win!
  - **12x4 Grid**: Connect 4 tokens in any direction (horizontal, vertical, diagonal) to win!
- **Players**: Cats (🐱) vs Dogs (🐶). 
- **Objective**: Be the first to complete a winning line of connected tokens!

### 2. Player Configurations
Choose who controls Player 1 (Cats) and Player 2 (Dogs):
- **👤 Human**: Click any available cell on your turn to place a mark.
- **⚡ Server AI (Minimax)**: Fast deterministic algorithm using Alpha-Beta pruning with customizable search depth.
- **🎲 Server AI (MCTS)**: Stochastic Monte Carlo Tree Search algorithm with configurable simulation iterations.
- **🧠 OpenRouter LLM**: AI driven by cutting-edge Large Language Models via OpenRouter API (requires an API key).

### 3. Tournament Mode & Balancing Rules
- **Single Match vs. Tournament**: Toggle tournament mode to play best-of-N matches (e.g. Best of 3, 5, 7, or 11 wins).
- **First Move Balancing (Fair Play Options)**:
  - `Loser Starts (Alt on Draw)` (**Default**): Cat opens Round 1; following rounds are started by the previous loser (or alternated on draw) to neutralize first-player advantage.
  - `Cats` / `Dogs`: Fixed starting party.
  - `Alternate Rounds`: Strict rotation (Cat → Dog → Cat...).
  - `Random (50/50)`: Randomly chooses who opens each match.
  - `Pie Rule (1-Move Swap)`: Opener plays Move 1; the other player can choose to swap moves or continue.
  - `Big Pie Rule (2-Move Swap)`: Opener plays Move 1, the other player plays Move 2; the opener can then choose to swap all marks (`🐱 ↔ 🐶`) or keep playing.
  - `Grand Pie Rule (Gomoku Swap2)`: Opener plays Move 1, the other player can swap immediately OR play Move 2. If Move 2 placed, Opener can swap all marks (`🐱 ↔ 🐶`) on Move 3 or play normally.
  - **Pie roles follow the opener (v1.3.1)**: swap rights are assigned relative to whoever opened the round (Cat *or* Dog), for humans and AI alike. Previously swaps only worked when Cat opened.
- **3D Bone Walls (`🦴`)**:
  - Optional obstacle walls placed between cells: orthogonal lines are blocked by a single bone; diagonal streaks are blocked only if two or more bones meet at a shared corner junction.
  - Presets: `0 Walls (Default)`, `3 Random Walls`, `5 Random Walls`, `7 Random Walls`.
- **Match Controls**:
  - **Win-Rule HUD Totem**: A vertical glass card to the left of the board (`🎯 Win ↔️ 3 ↗️ 3 ↕️ 4`, `🥧 Pie`, `🦴 × N`, `⏳ Next`) always shows the rules of the board in play. Changing structural rules mid-game (greyed dropdowns) asks: Restart Now / Queue for Next Round / Cancel.
  - **9-tier AI difficulty**: both Minimax depth and MCTS simulations (100 → 10,000) use the same colour-coded tiers; changes apply live between moves.
  - `🎮 Start Tournament` / `▶️ Next Round`: Advances the game round by round while preserving cumulative tournament scores.
  - `⏸️ Pause Match` / `▶️ Continue Match`: Pause or resume continuous automated AI vs. AI battles.
  - `🔄 Reset`: Resets current board and tournament scores to 0-0 in the Rules Card header.
  - **Quick-Start Tile Prompt**: Click any cell on an unstarted board to trigger a floating `[🎮 Start Match Here]` prompt.
- **Hint Mode (`💡`)**: Click the hint bulb anytime during a game to see the optimal move recommended by Minimax AI.

### 4. Tactile 3D Board & Customization
- **Modern Polished Retro 3D Board**: Minesweeper-style 3D beveled tiles in Light Mode and embossed mechanical slate tiles in Dark Mode with tactile click-down feedback.
- **3D Coin-Flip Animation**: 0.45s 3D Y-axis coin flip on swapped tiles accompanied by a floating auto-fade toast chip.
- Dynamic sound effects for moves, cat wins, dog wins, draws, and tournament victories.
- Built-in Web Audio API synthesizer fallback if audio files are omitted.
- Multilingual support: 🇬🇧 English, 🇧🇾 Belarusian, 🇵🇱 Polish, 🇩🇪 German, 🌐 Esperanto.

---

## 🚀 How to Run Locally (Localhost without Server)

You do **not** need a remote server or VPS to run this app. It runs locally on your machine in Python.

### Quick Start (3 Commands)

```bash
# 1. Install required packages
pip install -r requirements.txt

# 2. Start the local server
uvicorn app.main:app --host 127.0.0.1 --port 8004 --reload

# 3. Open in your browser:
# http://localhost:8004
```

### Detailed Step-by-Step Setup

1. **Clone the Repository**:
   ```bash
   git clone https://github.com/valacuhi/CatsDogsWebApp.git
   cd CatsDogsWebApp
   ```

2. **Create & Activate a Virtual Environment** (Recommended):
   - **Linux / macOS**:
     ```bash
     python3 -m venv venv
     source venv/bin/activate
     ```
   - **Windows**:
     ```cmd
     python -m venv venv
     venv\Scripts\activate
     ```

3. **Install Dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

4. **Launch the Server**:
   ```bash
   uvicorn app.main:app --host 127.0.0.1 --port 8004 --reload
   ```

5. **Play in Browser**:
   Navigate to [http://localhost:8004](http://localhost:8004) or [http://127.0.0.1:8004](http://127.0.0.1:8004).

---

## 🔑 How to Add Your Own OpenRouter API Key

Adding an OpenRouter API key allows you to play against or pit LLM models (e.g. OpenAI GPT-4o, Anthropic Claude, Meta Llama, Google Gemini) against each other!

### Step-by-Step Instructions

1. **Get an API Key**:
   - Register or log in at [OpenRouter.ai](https://openrouter.ai/).
   - Generate a key from [OpenRouter Keys](https://openrouter.ai/keys).

2. **Create your `.env` file**:
   - Copy the template file `.env_template` to `.env` in the root of the project folder:
     ```bash
     cp .env_template .env
     ```
   - Or create a new file named `.env` in the root folder.

3. **Add your key**:
   - Open `.env` in any text editor and insert your key:
     ```env
     OPENROUTER_API_KEY=sk-or-v1-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
     ```

4. **Restart local server**:
   - If `uvicorn` is already running with `--reload`, it will automatically detect the changes. Otherwise, restart the server.
   - Now select **OpenRouter LLM** in the player options and test out LLM reasoning in real-time!

> 🔒 **Security Note**: Never publish or commit your `.env` file to GitHub! The `.gitignore` file included in this repository already prevents `.env` from being tracked or uploaded.

---

## 📁 Project Structure

```
CatsDogsWebApp/
├── app/
│   ├── main.py          # FastAPI server endpoints & session routing
│   └── schemas.py       # Pydantic data schemas
├── agents/              # AI Agents
│   ├── base_agent.py    # Base agent class
│   ├── minimax_agent.py # Minimax with Alpha-Beta pruning
│   ├── mcts_agent.py    # Monte Carlo Tree Search
│   └── llm_agent.py     # OpenRouter LLM integration
├── static/              # Frontend Assets
│   ├── index.html       # Single Page Application UI
│   ├── css/main.css     # CSS styles & dark/light theme tokens
│   ├── js/app.js        # Frontend game logic, sound engine & UI
│   └── audio/           # MP3 audio effects
├── game_logic.py        # Core Tic-Tac-Toe rules & victory checks
├── .env_template        # Environment template file
├── .gitignore           # Git ignore file
├── LICENSE              # MIT License
├── requirements.txt     # Python dependency list
└── README.md            # Documentation
```

---

## 📜 License

This project is open-source software licensed under the [MIT License](LICENSE).
