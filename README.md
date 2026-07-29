# CatDogs AI Workbench (v1.0.3)

A modernized, high-performance, mobile-responsive **Tic-Tac-Toe AI Workbench** running 24/7 as a native Web Application on Port **8004** of your VPS (`15.204.82.82`).

---

## What's New in v1.0.3

- **Independent Player AI Configurations (P1 vs P2)**:
  - Separate Minimax Depth (1-9), MCTS Simulations (100-3000), and OpenRouter Model selectors for Player 1 (Cat) and Player 2 (Dog) independently.
  - Battle `google/gemini-2.5-flash-lite` (P1) against `openai/gpt-4o-mini` (P2) or `deepseek/deepseek-v4-flash`!
- **Updated OpenRouter Models**:
  1. `google/gemini-2.5-flash-lite`
  2. `openai/gpt-4o-mini`
  3. `sao10k/l3-lunaris-8b`
  4. `deepseek/deepseek-v4-flash`
  5. `qwen/qwen3.7-flash`
  6. `openrouter/free`
  7. `voyageai/rerank-2.5-lite`
  8. `inclusionai/ling-2.6-flash`
  9. `mistralai/mistral-nemo`
  10. `meta-llama/llama-3.1-8b-instruct`
  11. `ibm-granite/granite-4.0-h-micro`
  12. `custom` (Custom Model ID from OpenRouter...)
- **Tournament Mode & Autoplay**:
  - `⚡ Auto-Advance Rounds` toggle switch automatically advances rounds during AI vs AI matches.
  - Configuration locking prevents parameter desynchronization while a tournament is active.
- **Relocated Controls Toolbar**:
  - `⏸️ Pause`, `▶️ Resume`, `⏹️ Stop Match`, and `🔄 Reset Score` buttons moved to the **Right Panel** (top of the Real-Time Log).
- **Status Indicator Text**:
  - Top right corner status badge format updated to `:8004 • Ready`, `:8004 • AI Thinking...`, `:8004 • Paused`.
- **Light Mode High-Contrast Overhaul**:
  - Softer background with high-contrast slate grid containers and dark borders in Light Mode for 100% cell visibility.
- **Real MP3 Audio Playback**:
  - All 28 original cat meows, dog barks, and victory fanfares tracked directly in `static/audio/` and synced via `rsync`.

---

## Fast Routine Updates

```bash
bash update_catdogs.sh
```
