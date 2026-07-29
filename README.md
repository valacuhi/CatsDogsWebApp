# CatDogs AI Workbench (v1.0.4)

A modernized, high-performance, mobile-responsive **Tic-Tac-Toe AI Workbench** running 24/7 as a native Web Application on Port **8004** of your VPS (`15.204.82.82`).

---

## What's New in v1.0.4

- **OpenRouter Timeout & Fallback Diagnostic Toggle**:
  - Independent **Timeout (sec)** input (default 12 seconds, range 3-120s) for P1 and P2 LLMs.
  - **Enable Minimax Fallback** checkbox for each LLM player. If unchecked, exact OpenRouter API error messages display in the console log rather than silently switching to Minimax.
- **Single Dynamic Main Action Button**:
  - Consolidates game state actions into a single main button: `🎮 Start Tournament` -> `⏸️ Pause Match` -> `▶️ Continue Match`.
- **Inline Hint Mode (`💡`)**:
  - Renamed "Centaur Assistance Mode" -> **Hint Mode**, with the `💡` hint button placed inline right next to the toggle in the Left Panel. Auto-highlights optimal move on Human turn.
- **Compact Tournament Restart (`🔄`)**:
  - Compact restart icon button placed directly adjacent to the `Tournament Target` dropdown.
- **Conditional Auto-Advance**:
  - `⚡ Auto-Advance Rounds` toggle switch is visible **only** when both Player 1 and Player 2 are non-human agents.
- **Light Mode Grid Cell Contrast Overhaul**:
  - Dark slate cell background (`rgba(30, 41, 59, 0.85)`) in Light Mode ensures Dog (`🐶`) and Cat (`🐱`) face outlines are crisp and 100% visible against the soft slate page background.
- **Status Indicator Text Format**:
  - Header status indicator in top right corner updated to `:8004 • Ready`, `:8004 • AI Thinking...`, `:8004 • Paused`.
- **Independent P1 & P2 Settings**:
  - Separate Minimax Depth (1-9), MCTS Simulations, OpenRouter Model, Temperature, and Timeout settings for Player 1 and Player 2 individually.

---

## Fast Routine Updates

```bash
bash update_catdogs.sh
```
