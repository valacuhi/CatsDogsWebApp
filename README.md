# CatDogs AI Workbench (v1.0.5)

A modernized, high-performance, mobile-responsive **Tic-Tac-Toe AI Workbench** running 24/7 as a native Web Application on Port **8004** of your VPS (`15.204.82.82`).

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

## Fast Routine Updates

```bash
bash update_catdogs.sh
```
