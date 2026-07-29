# CatDogs AI Workbench (v1.0.1)

A modernized, high-performance, mobile-responsive **Tic-Tac-Toe AI Workbench** running 24/7 as a native Web Application on Port **8004** of your VPS (`15.204.82.82`).

---

## Features (v1.0.1)

- **Grid Variants**:
  - **15x3 Grid**: Connect 4 vertically, or 3 horizontally/diagonally.
  - **12x4 Grid**: Connect 4 anywhere.
- **AI Competitors**:
  - **Server AI (Minimax)**: Mathematical tree-search with alpha-beta pruning (Depths 1-9).
  - **Server AI (MCTS)**: Monte Carlo Tree Search with live simulation tuning (100-3000).
  - **OpenRouter LLMs**: Cloud AI models (Gemini 2.5 Flash, Claude 3.5 Haiku, GPT-4o Mini, Llama 3.3 70B, DeepSeek R1 70B, Qwen 2.5) + **Custom Model ID** input.
- **UI & Experience**:
  - **Glassmorphism Theme**: Dark & Light mode toggle (`🌙` / `☀️`).
  - **Responsive 16:9 Desktop Viewport**: Fits 100% on widescreen displays without vertical scrolling.
  - **Multi-Language (i18n)**: English (🇬🇧), Belarusian (🇧🇾), Polish (🇵🇱), German (🇩🇪), Esperanto (🌐).
  - **Sound System**: Interactive cat meows, dog barks, and victory fanfares (`🔊` / `🔇`).
  - **Centaur Mode**: Live AI hints.
  - **Interactive Help Modal**: Quick rules & UI walkthrough.

---

## Project Structure

```text
CatDogs/
├── .gitignore
├── README.md
├── requirements.txt
├── game_logic.py
├── test_catdogs_api.py
├── deploy_catdogs.sh
├── update_catdogs.sh
├── agents/
│   ├── __init__.py
│   ├── base_agent.py
│   ├── human_agent.py
│   ├── minimax_agent.py
│   ├── mcts_agent.py
│   └── llm_agent.py
├── app/
│   ├── __init__.py
│   ├── main.py
│   └── schemas.py
└── static/
    ├── index.html
    ├── css/main.css
    ├── js/app.js
    └── audio/
```

---

## Deployment & Updates

### Fast Code Update
```bash
bash update_catdogs.sh
```

### Full Server Provisioning
```bash
bash deploy_catdogs.sh
```
