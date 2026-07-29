// Multi-Language i18n Translations Dictionary
const TRANSLATIONS = {
    en: {
        subtitle: "Tic-Tac-Toe AI Platform",
        btnHelp: "Help",
        titleConfig: "⚙️ Configuration",
        labelVariant: "Board Variant",
        labelP1: "Player 1 (Cat 🐱)",
        labelP2: "Player 2 (Dog 🐶)",
        labelAlgo1: "P1 Algorithm",
        labelAlgo2: "P2 Algorithm",
        titleLLM: "🤖 OpenRouter Settings",
        labelModel: "AI Model",
        labelCustomModel: "Custom OpenRouter Model ID",
        labelTemp: "Temperature",
        titleTuning: "🧠 Algorithm Tuning",
        labelDepth: "Minimax Search Depth",
        labelMCTS: "MCTS Simulations",
        labelCentaur: "Centaur Assistance Mode",
        btnNew: "Start New Game",
        btnSuggest: "AI Hint (Centaur)",
        turnPrefix: "Turn:",
        titleLog: "📊 Real-Time Log",
        labelLatency: "Latency",
        labelFallback: "Fallback",
        modalTitle: "📖 CatDogs Game & Interface Guide",
        depthWarning: "⚠️ Depths > 5 require deep tree calculations (~1-10s per turn).",
        modalBody: `
            <h3>🎮 Game Rules</h3>
            <ul>
                <li><strong>15x3 Grid Variant</strong>: Connect 4 tokens vertically, or 3 tokens horizontally/diagonally to win.</li>
                <li><strong>12x4 Grid Variant</strong>: Connect 4 tokens in any direction (horizontal, vertical, diagonal) to win.</li>
            </ul>
            <h3>🤖 AI Competitors</h3>
            <ul>
                <li><strong>Server AI (Minimax)</strong>: Mathematical search tree with alpha-beta pruning. Higher depth = stronger play.</li>
                <li><strong>Server AI (MCTS)</strong>: Monte Carlo Tree Search simulating thousands of random game rollouts.</li>
                <li><strong>OpenRouter LLM</strong>: Cloud AI models (Gemini, Claude, GPT, Llama, DeepSeek) evaluating positional strategy via text reasoning.</li>
            </ul>
            <h3>💡 Special Features</h3>
            <ul>
                <li><strong>Centaur Mode</strong>: Click 'AI Hint' during your turn to get recommended moves.</li>
                <li><strong>Sound Effects</strong>: Toggling sound plays interactive cat meows, dog barks, and victory fanfares.</li>
            </ul>
        `
    },
    be: {
        subtitle: "Платформа ІІ Красцікі-Нулікі",
        btnHelp: "Дапамога",
        titleConfig: "⚙️ Канфігурацыя",
        labelVariant: "Варыянт дошкі",
        labelP1: "Гулец 1 (Кот 🐱)",
        labelP2: "Гулец 2 (Сабака 🐶)",
        labelAlgo1: "Алгарытм G1",
        labelAlgo2: "Алгарытм G2",
        titleLLM: "🤖 Налады OpenRouter",
        labelModel: "Мадэль ІІ",
        labelCustomModel: "ID Уласнай Мадэлі OpenRouter",
        labelTemp: "Тэмпература",
        titleTuning: "🧠 Налада Алгарытмаў",
        labelDepth: "Глыбіня пошуку Minimax",
        labelMCTS: "Сімуляцыі MCTS",
        labelCentaur: "Рэжым Кентаўра (Падказкі)",
        btnNew: "Пачаць Новую Гульню",
        btnSuggest: "Падказка ІІ",
        turnPrefix: "Ход:",
        titleLog: "📊 Журнал Падзей",
        labelLatency: "Затрымка",
        labelFallback: "Рэзерв",
        modalTitle: "📖 Інструкцыя і Правілы CatDogs",
        depthWarning: "⚠️ Глыбіня > 5 патрабуе глыбокіх вылічэнняў (~1-10 сек на ход).",
        modalBody: `
            <h3>🎮 Правілы Гульні</h3>
            <ul>
                <li><strong>Варыянт 15x3</strong>: Злучыце 4 па вертыкалі або 3 па гарызанталі/дыяганалі для перамогі.</li>
                <li><strong>Варыянт 12x4</strong>: Злучыце 4 у любым напрамку (гарызанталь, вертыкаль, дыяганаль).</li>
            </ul>
            <h3>🤖 Superнікі ІІ</h3>
            <ul>
                <li><strong>Minimax</strong>: Матэматычны пошук з альфа-бэта адсячэннем. Вялікая глыбіня = моцны ход.</li>
                <li><strong>MCTS</strong>: Пошук па дрэве Мантэ-Карла з тысячамі сімуляцый.</li>
                <li><strong>OpenRouter LLM</strong>: Воблачныя мадэлі (Gemini, Claude, GPT, Llama, DeepSeek).</li>
            </ul>
        `
    },
    pl: {
        subtitle: "Platforma AI Kółko i Krzyżyk",
        btnHelp: "Pomoc",
        titleConfig: "⚙️ Konfiguracja",
        labelVariant: "Wariant Planszy",
        labelP1: "Gracz 1 (Kot 🐱)",
        labelP2: "Gracz 2 (Pies 🐶)",
        labelAlgo1: "Algorytm G1",
        labelAlgo2: "Algorytm G2",
        titleLLM: "🤖 Ustawienia OpenRouter",
        labelModel: "Model AI",
        labelCustomModel: "Identyfikator Własnego Modelu",
        labelTemp: "Temperatura",
        titleTuning: "🧠 Strojenie Algorytmów",
        labelDepth: "Głębokość Minimax",
        labelMCTS: "Symulacje MCTS",
        labelCentaur: "Tryb Centaura (Podpowiedzi)",
        btnNew: "Rozpocznij Nową Grę",
        btnSuggest: "Wskazówka AI",
        turnPrefix: "Ruch:",
        titleLog: "📊 Dziennik Zdarzeń",
        labelLatency: "Opóźnienie",
        labelFallback: "Tryb Awaryjny",
        modalTitle: "📖 Zasady i Instrukcja CatDogs",
        depthWarning: "⚠️ Głębokość > 5 wymaga głębokich obliczeń (~1-10s na ruch).",
        modalBody: `
            <h3>🎮 Zasady Gry</h3>
            <ul>
                <li><strong>Wariant 15x3</strong>: Połącz 4 w pionie lub 3 w poziomie/przekątnej.</li>
                <li><strong>Wariant 12x4</strong>: Połącz 4 w dowolnym kierunku.</li>
            </ul>
        `
    },
    de: {
        subtitle: "KI Tic-Tac-Toe Plattform",
        btnHelp: "Hilfe",
        titleConfig: "⚙️ Konfiguration",
        labelVariant: "Spielfeld-Variante",
        labelP1: "Spieler 1 (Katze 🐱)",
        labelP2: "Spieler 2 (Hund 🐶)",
        labelAlgo1: "S1 Algorithmus",
        labelAlgo2: "S2 Algorithmus",
        titleLLM: "🤖 OpenRouter Einstellungen",
        labelModel: "KI Modell",
        labelCustomModel: "Benutzerdefinierte Modell-ID",
        labelTemp: "Temperatur",
        titleTuning: "🧠 Algorithmus-Tuning",
        labelDepth: "Minimax Suchtiefe",
        labelMCTS: "MCTS Simulationen",
        labelCentaur: "Zentaur-Assistent",
        btnNew: "Neues Spiel Starten",
        btnSuggest: "KI Hinweis",
        turnPrefix: "Zug:",
        titleLog: "📊 Echtzeit-Protokoll",
        labelLatency: "Latenz",
        labelFallback: "Fallback",
        modalTitle: "📖 CatDogs Anleitung & Regeln",
        depthWarning: "⚠️ Tiefe > 5 erfordert mehr Rechenzeit (~1-10s pro Zug).",
        modalBody: `
            <h3>🎮 Spielregeln</h3>
            <ul>
                <li><strong>15x3 Variante</strong>: Verbinde 4 vertikal oder 3 horizontal/diagonal.</li>
                <li><strong>12x4 Variante</strong>: Verbinde 4 in beliebiger Richtung.</li>
            </ul>
        `
    },
    eo: {
        subtitle: "Ludo-Platformo de AI",
        btnHelp: "Helpo",
        titleConfig: "⚙️ Konfiguro",
        labelVariant: "Tabula Varianto",
        labelP1: "Ludanto 1 (Kato 🐱)",
        labelP2: "Ludanto 2 (Hundo 🐶)",
        labelAlgo1: "L1 Algoritmo",
        labelAlgo2: "L2 Algoritmo",
        titleLLM: "🤖 Agordoj de OpenRouter",
        labelModel: "AI Modalo",
        labelCustomModel: "Propra Modalo ID",
        labelTemp: "Temperaturo",
        titleTuning: "🧠 Algoritma Optrumo",
        labelDepth: "Minimax Profundo",
        labelMCTS: "MCTS Simuladoj",
        labelCentaur: "Kentaŭra Reĝimo",
        btnNew: "Komenci Novan Ludon",
        btnSuggest: "AI Sugesto",
        turnPrefix: "Vico:",
        titleLog: "📊 Viva Protokolo",
        labelLatency: "Latenco",
        labelFallback: "Reprenas",
        modalTitle: "📖 CatDogs Reguloj kaj Gvidilo",
        depthWarning: "⚠️ Profundo > 5 postulas profundan kalkulon (~1-10s po vico).",
        modalBody: `
            <h3>🎮 Ludreguloj</h3>
            <ul>
                <li><strong>15x3 Varianto</strong>: Ligu 4 vertikale aŭ 3 horizontale/diagonale.</li>
                <li><strong>12x4 Varianto</strong>: Ligu 4 en iu ajn direkto.</li>
            </ul>
        `
    }
};

document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const langSelect = document.getElementById('lang-select');
    const btnSoundToggle = document.getElementById('btn-sound-toggle');
    const btnThemeToggle = document.getElementById('btn-theme-toggle');
    const btnHelp = document.getElementById('btn-help');

    const variantSelect = document.getElementById('variant-select');
    const p1Type = document.getElementById('p1-type');
    const p1Algo = document.getElementById('p1-algo');
    const p1AlgoGroup = document.getElementById('p1-algo-group');

    const p2Type = document.getElementById('p2-type');
    const p2Algo = document.getElementById('p2-algo');
    const p2AlgoGroup = document.getElementById('p2-algo-group');

    const modelSelect = document.getElementById('model-select');
    const customModelGroup = document.getElementById('custom-model-group');
    const customModelInput = document.getElementById('custom-model-input');

    const tempSlider = document.getElementById('temp-slider');
    const tempVal = document.getElementById('temp-val');

    const depthSlider = document.getElementById('depth-slider');
    const depthVal = document.getElementById('depth-val');
    const depthWarning = document.getElementById('depth-warning');
    const minimaxSliderGroup = document.getElementById('minimax-slider-group');

    const mctsSlider = document.getElementById('mcts-slider');
    const mctsVal = document.getElementById('mcts-val');
    const mctsSliderGroup = document.getElementById('mcts-slider-group');

    const centaurCheck = document.getElementById('centaur-check');
    const btnNewGame = document.getElementById('btn-new-game');
    const btnSuggest = document.getElementById('btn-suggest');

    const gridContainer = document.getElementById('grid-container');
    const currentPlayerText = document.getElementById('current-player-text');
    const playerCatCard = document.getElementById('player-cat-card');
    const playerDogCard = document.getElementById('player-dog-card');
    const p1TypeBadge = document.getElementById('p1-type-badge');
    const p2TypeBadge = document.getElementById('p2-type-badge');

    const logContainer = document.getElementById('log-container');
    const metricLatency = document.getElementById('metric-latency');
    const metricFallback = document.getElementById('metric-fallback');
    const llmSection = document.getElementById('llm-config-section');

    const helpModal = document.getElementById('help-modal');
    const btnCloseModal = document.getElementById('btn-close-modal');

    let currentSessionId = null;
    let gameState = null;
    let isProcessing = false;
    let soundEnabled = localStorage.getItem('catdogs_sound') !== 'false';
    let currentTheme = localStorage.getItem('catdogs_theme') || 'dark';
    let currentLang = localStorage.getItem('catdogs_lang') || 'en';

    // Theme Setup
    function setTheme(theme) {
        currentTheme = theme;
        document.documentElement.setAttribute('data-theme', theme);
        btnThemeToggle.textContent = theme === 'dark' ? '🌙' : '☀️';
        localStorage.setItem('catdogs_theme', theme);
    }
    btnThemeToggle.addEventListener('click', () => {
        setTheme(currentTheme === 'dark' ? 'light' : 'dark');
    });
    setTheme(currentTheme);

    // Sound Setup
    function updateSoundUI() {
        btnSoundToggle.textContent = soundEnabled ? '🔊' : '🔇';
    }
    btnSoundToggle.addEventListener('click', () => {
        soundEnabled = !soundEnabled;
        localStorage.setItem('catdogs_sound', soundEnabled);
        updateSoundUI();
    });
    updateSoundUI();

    function playSound(type) {
        if (!soundEnabled) return;
        try {
            let soundFile = '';
            if (type === 'cat_move') {
                const idx = Math.floor(Math.random() * 8) + 1;
                soundFile = `/static/audio/cat_turn_0${idx}.mp3`;
            } else if (type === 'dog_move') {
                const idx = Math.floor(Math.random() * 3) + 1;
                soundFile = `/static/audio/dog_turn_0${idx}.mp3`;
            } else if (type === 'cat_win') {
                soundFile = '/static/audio/cat_win_round_01.mp3';
            } else if (type === 'dog_win') {
                soundFile = '/static/audio/dog_win_round_01.mp3';
            }
            if (soundFile) {
                const audio = new Audio(soundFile);
                audio.volume = 0.6;
                audio.play().catch(() => {});
            }
        } catch (e) {}
    }

    // Language i18n Setup
    langSelect.value = currentLang;
    langSelect.addEventListener('change', (e) => {
        currentLang = e.target.value;
        localStorage.setItem('catdogs_lang', currentLang);
        applyTranslations();
    });

    function applyTranslations() {
        const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
        document.getElementById('i18n-subtitle').textContent = dict.subtitle;
        document.getElementById('i18n-btn-help').textContent = dict.btnHelp;
        document.getElementById('i18n-title-config').textContent = dict.titleConfig;
        document.getElementById('i18n-label-variant').textContent = dict.labelVariant;
        document.getElementById('i18n-label-p1').textContent = dict.labelP1;
        document.getElementById('i18n-label-p2').textContent = dict.labelP2;
        document.getElementById('i18n-label-algo-1').textContent = dict.labelAlgo1;
        document.getElementById('i18n-label-algo-2').textContent = dict.labelAlgo2;
        document.getElementById('i18n-title-llm').textContent = dict.titleLLM;
        document.getElementById('i18n-label-model').textContent = dict.labelModel;
        document.getElementById('i18n-label-custom-model').textContent = dict.labelCustomModel;
        document.getElementById('i18n-label-temp').textContent = dict.labelTemp;
        document.getElementById('i18n-title-tuning').textContent = dict.titleTuning;
        document.getElementById('i18n-label-depth').textContent = dict.labelDepth;
        document.getElementById('i18n-label-mcts').textContent = dict.labelMCTS;
        document.getElementById('i18n-label-centaur').textContent = dict.labelCentaur;
        document.getElementById('i18n-btn-new').textContent = dict.btnNew;
        document.getElementById('i18n-btn-suggest').textContent = dict.btnSuggest;
        document.getElementById('i18n-turn-prefix').textContent = dict.turnPrefix;
        document.getElementById('i18n-title-log').textContent = dict.titleLog;
        document.getElementById('i18n-label-latency').textContent = dict.labelLatency;
        document.getElementById('i18n-label-fallback').textContent = dict.labelFallback;
        document.getElementById('i18n-modal-title').textContent = dict.modalTitle;
        document.getElementById('depth-warning').textContent = dict.depthWarning;
        document.getElementById('i18n-modal-body').innerHTML = dict.modalBody;
    }
    applyTranslations();

    // Modal Events
    btnHelp.addEventListener('click', () => helpModal.style.display = 'flex');
    btnCloseModal.addEventListener('click', () => helpModal.style.display = 'none');
    helpModal.addEventListener('click', (e) => {
        if (e.target === helpModal) helpModal.style.display = 'none';
    });

    // Sliders synchronization & Depth Warning
    tempSlider.addEventListener('input', (e) => tempVal.textContent = e.target.value);
    depthSlider.addEventListener('input', (e) => {
        const val = parseInt(e.target.value, 10);
        depthVal.textContent = val;
        depthWarning.style.display = val > 5 ? 'block' : 'none';
    });
    mctsSlider.addEventListener('input', (e) => mctsVal.textContent = e.target.value);

    // Conditional Control Panel Visibility
    function updateControlVisibility() {
        const p1IsServer = p1Type.value === 'Server';
        const p2IsServer = p2Type.value === 'Server';
        const p1IsLLM = p1Type.value === 'OpenRouter';
        const p2IsLLM = p2Type.value === 'OpenRouter';

        p1AlgoGroup.style.display = p1IsServer ? 'block' : 'none';
        p2AlgoGroup.style.display = p2IsServer ? 'block' : 'none';

        llmSection.style.display = (p1IsLLM || p2IsLLM) ? 'block' : 'none';

        customModelGroup.style.display = (modelSelect.value === 'custom') ? 'block' : 'none';

        const useMinimax = (p1IsServer && p1Algo.value === 'Minimax') || (p2IsServer && p2Algo.value === 'Minimax') || p1IsLLM || p2IsLLM;
        const useMCTS = (p1IsServer && p1Algo.value === 'MCTS') || (p2IsServer && p2Algo.value === 'MCTS');

        minimaxSliderGroup.style.display = useMinimax ? 'block' : 'none';
        mctsSliderGroup.style.display = useMCTS ? 'block' : 'none';
    }

    [p1Type, p2Type, p1Algo, p2Algo, modelSelect].forEach(el => {
        el.addEventListener('change', updateControlVisibility);
    });
    updateControlVisibility();

    // Log helper
    function addLog(text, type = 'sys') {
        const div = document.createElement('div');
        div.className = `log-entry ${type}`;
        const timeStr = new Date().toLocaleTimeString([], { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' });
        div.textContent = `[${timeStr}] ${text}`;
        logContainer.appendChild(div);
        logContainer.scrollTop = logContainer.scrollHeight;
    }

    // Start New Game
    async function startNewGame() {
        if (isProcessing) return;
        isProcessing = true;
        btnNewGame.disabled = true;

        const payload = {
            variant: variantSelect.value,
            player1_type: p1Type.value,
            player1_algorithm: p1Algo.value,
            player2_type: p2Type.value,
            player2_algorithm: p2Algo.value,
            openrouter_model: modelSelect.value,
            custom_openrouter_model: customModelInput.value.trim(),
            minimax_depth: parseInt(depthSlider.value, 10),
            mcts_simulations: parseInt(mctsSlider.value, 10),
            llm_temperature: parseFloat(tempSlider.value),
            centaur_mode: centaurCheck.checked
        };

        try {
            const res = await fetch('/api/game/new', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            if (!res.ok) throw new Error(`HTTP Error ${res.status}`);
            gameState = await res.json();
            currentSessionId = gameState.session_id;

            p1TypeBadge.textContent = payload.player1_type === 'Server' ? `Server (${payload.player1_algorithm})` : payload.player1_type;
            p2TypeBadge.textContent = payload.player2_type === 'Server' ? `Server (${payload.player2_algorithm})` : payload.player2_type;

            addLog(`Game initialized (${payload.variant}). P1: ${p1TypeBadge.textContent}, P2: ${p2TypeBadge.textContent}`);
            if (gameState.last_action_log) {
                addLog(gameState.last_action_log, 'move');
            }

            renderBoard();
            updateUI();
        } catch (err) {
            addLog(`Error initializing game: ${err.message}`, 'fallback');
        } finally {
            isProcessing = false;
            btnNewGame.disabled = false;
        }
    }

    // Render Board Grid
    function renderBoard() {
        if (!gameState) return;
        gridContainer.innerHTML = '';
        gridContainer.className = `grid-container grid-${gameState.rows}x${gameState.cols}`;

        const winningSet = new Set(
            (gameState.winning_line || []).map(([r, c]) => `${r},${c}`)
        );

        for (let r = 0; r < gameState.rows; r++) {
            for (let c = 0; c < gameState.cols; c++) {
                const cell = document.createElement('div');
                cell.className = 'cell';
                cell.dataset.row = r;
                cell.dataset.col = c;

                const val = gameState.board[r][c];
                if (val === 1) {
                    cell.textContent = '🐱';
                    cell.classList.add('taken', 'cat');
                } else if (val === 2) {
                    cell.textContent = '🐶';
                    cell.classList.add('taken', 'dog');
                } else {
                    cell.addEventListener('click', () => handleCellClick(r, c));
                }

                if (gameState.last_move && gameState.last_move[0] === r && gameState.last_move[1] === c) {
                    cell.classList.add('last-move');
                }

                if (winningSet.has(`${r},${c}`)) {
                    cell.classList.add('winning-cell');
                }

                gridContainer.appendChild(cell);
            }
        }
    }

    // Update Player Cards & Status
    function updateUI() {
        if (!gameState) return;

        const isCatTurn = gameState.current_turn === 1;
        playerCatCard.classList.toggle('active', isCatTurn && gameState.winner === 0);
        playerDogCard.classList.toggle('active', !isCatTurn && gameState.winner === 0);

        metricLatency.textContent = `${gameState.last_latency_ms || 0} ms`;
        metricFallback.textContent = gameState.fallback_used || 'None';

        if (gameState.winner !== 0) {
            const winnerSymbol = gameState.winner === 1 ? 'Cat 🐱' : 'Dog 🐶';
            currentPlayerText.textContent = `🎉 ${winnerSymbol}`;
            addLog(`Game Over! ${winnerSymbol} won!`, 'win');
            playSound(gameState.winner === 1 ? 'cat_win' : 'dog_win');
            btnSuggest.disabled = true;
        } else if (gameState.is_draw) {
            currentPlayerText.textContent = '🤝 Draw!';
            addLog('Game ended in a draw.', 'sys');
            btnSuggest.disabled = true;
        } else {
            currentPlayerText.textContent = isCatTurn ? 'Cat 🐱' : 'Dog 🐶';
            btnSuggest.disabled = !centaurCheck.checked;
        }
    }

    // Handle Human Cell Click
    async function handleCellClick(r, c) {
        if (!gameState || isProcessing || gameState.winner !== 0 || gameState.is_draw) return;

        const currentTurn = gameState.current_turn;
        const currentAgent = currentTurn === 1 ? p1Type.value : p2Type.value;

        if (currentAgent !== 'Human') {
            addLog(`Wait for AI (${currentAgent}) move...`, 'sys');
            return;
        }

        isProcessing = true;
        playSound(currentTurn === 1 ? 'cat_move' : 'dog_move');

        try {
            const res = await fetch('/api/game/move', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    session_id: currentSessionId,
                    row: r,
                    col: c
                })
            });

            if (!res.ok) throw new Error(`Move failed (${res.status})`);
            gameState = await res.json();

            if (gameState.last_action_log) {
                addLog(gameState.last_action_log, 'move');
            }

            renderBoard();
            updateUI();
        } catch (err) {
            addLog(`Error executing move: ${err.message}`, 'fallback');
        } finally {
            isProcessing = false;
        }
    }

    // AI Hint (Centaur Mode)
    btnSuggest.addEventListener('click', async () => {
        if (!currentSessionId || isProcessing) return;
        try {
            const res = await fetch('/api/game/ai-suggest', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ session_id: currentSessionId })
            });

            if (!res.ok) throw new Error('Suggestion failed');
            const data = await res.json();
            if (data.suggested_move) {
                const [r, c] = data.suggested_move;
                addLog(`💡 Centaur AI suggests: Row ${r}, Column ${c}`, 'sys');
                const cell = document.querySelector(`.cell[data-row="${r}"][data-col="${c}"]`);
                if (cell) {
                    cell.style.borderColor = '#10b981';
                    setTimeout(() => cell.style.borderColor = '', 3000);
                }
            }
        } catch (err) {
            addLog(`Hint error: ${err.message}`, 'fallback');
        }
    });

    btnNewGame.addEventListener('click', startNewGame);
    startNewGame();
});
