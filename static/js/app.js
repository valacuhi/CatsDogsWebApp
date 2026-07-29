// Multi-Language i18n Translations Dictionary (No flag emojis in codes)
const TRANSLATIONS = {
    en: {
        subtitle: "Tic-Tac-Toe AI Platform",
        btnHelp: "Help",
        titleConfig: "⚙️ Configuration",
        labelVariant: "Board Variant",
        labelTournament: "Tournament Target",
        labelAutoAdvance: "⚡ Auto-Advance Rounds",
        labelCentaur: "Centaur Assistance Mode",
        labelP1Type: "Agent Type",
        labelP2Type: "Agent Type",
        btnNew: "Start Tournament",
        btnSuggest: "AI Hint (Centaur)",
        btnPause: "Pause",
        btnResume: "Resume",
        btnStop: "Stop Match",
        btnResetTourney: "Reset Score",
        turnPrefix: "Turn:",
        titleLog: "📊 Log & Toolbar",
        labelLatency: "Latency",
        labelFallback: "Fallback",
        modalTitle: "📖 CatDogs Game & Interface Guide",
        modalBody: `
            <h3>🎮 Game Rules & Tournaments</h3>
            <ul>
                <li><strong>15x3 Grid Variant</strong>: Connect 4 tokens vertically, or 3 tokens horizontally/diagonally to win.</li>
                <li><strong>12x4 Grid Variant</strong>: Connect 4 tokens in any direction (horizontal, vertical, diagonal) to win.</li>
                <li><strong>Tournament Mode</strong>: Play best-of rounds (1, 3, 5, 7, 11 wins) to determine the overall Champion!</li>
            </ul>
            <h3>🤖 AI Competitors</h3>
            <ul>
                <li><strong>Server AI (Minimax)</strong>: Mathematical search tree with alpha-beta pruning. Higher depth = stronger play.</li>
                <li><strong>Server AI (MCTS)</strong>: Monte Carlo Tree Search simulating thousands of random game rollouts.</li>
                <li><strong>OpenRouter LLM</strong>: Cloud AI models evaluating positional strategy via text reasoning.</li>
            </ul>
            <h3>💡 Controls & Sound</h3>
            <ul>
                <li><strong>Right Panel Controls</strong>: Use ⏸️ Pause, ▶️ Resume, ⏹️ Stop Match, and 🔄 Reset Score to manage games.</li>
                <li><strong>Sound Effects</strong>: Toggling sound plays interactive cat meows, dog barks, and victory fanfares.</li>
            </ul>
        `
    },
    be: {
        subtitle: "Платформа ІІ Красцікі-Нулікі",
        btnHelp: "Дапамога",
        titleConfig: "⚙️ Канфігурацыя",
        labelVariant: "Варыянт дошкі",
        labelTournament: "Мэта Турніру",
        labelAutoAdvance: "⚡ Аўта-Пераход Раундаў",
        labelCentaur: "Рэжым Кентаўра (Падказкі)",
        labelP1Type: "Тып Гульца 1",
        labelP2Type: "Тып Гульца 2",
        btnNew: "Пачаць Турнір",
        btnSuggest: "Падказка ІІ",
        btnPause: "Паўза",
        btnResume: "Унавіць",
        btnStop: "Спыніць Раунд",
        btnResetTourney: "Скід Ліку",
        turnPrefix: "Ход:",
        titleLog: "📊 Журнал і Панэль",
        labelLatency: "Затрымка",
        labelFallback: "Рэзерв",
        modalTitle: "📖 Інструкцыя і Правілы CatDogs",
        modalBody: `
            <h3>🎮 Правілы Гульні і Турніры</h3>
            <ul>
                <li><strong>Варыянт 15x3</strong>: Злучыце 4 па вертыкалі або 3 па гарызанталі/дыяганалі.</li>
                <li><strong>Варыянт 12x4</strong>: Злучыце 4 у любым напрамку.</li>
                <li><strong>Рэжым Турніру</strong>: Гуляйце серыю раундаў (1, 3, 5, 7, 11 перамог).</li>
            </ul>
        `
    },
    pl: {
        subtitle: "Platforma AI Kółko i Krzyżyk",
        btnHelp: "Pomoc",
        titleConfig: "⚙️ Konfiguracja",
        labelVariant: "Wariant Planszy",
        labelTournament: "Cel Turnieju",
        labelAutoAdvance: "⚡ Auto-Awanse Rund",
        labelCentaur: "Tryb Centaura",
        labelP1Type: "Typ Gracza 1",
        labelP2Type: "Typ Gracza 2",
        btnNew: "Rozpocznij Turniej",
        btnSuggest: "Wskazówka AI",
        btnPause: "Pauza",
        btnResume: "Wznów",
        btnStop: "Zatrzymaj Mecz",
        btnResetTourney: "Reset Wyniku",
        turnPrefix: "Ruch:",
        titleLog: "📊 Dziennik i Pasek",
        labelLatency: "Opóźnienie",
        labelFallback: "Tryb Awaryjny",
        modalTitle: "📖 Zasady i Instrukcja CatDogs",
        modalBody: `
            <h3>🎮 Zasady i Turnieje</h3>
            <ul>
                <li><strong>15x3 / 12x4</strong>: Połącz symbole w linie.</li>
                <li><strong>Turniej</strong>: Graj do 1, 3, 5, 7, lub 11 wygranych!</li>
            </ul>
        `
    },
    de: {
        subtitle: "KI Tic-Tac-Toe Plattform",
        btnHelp: "Hilfe",
        titleConfig: "⚙️ Konfiguration",
        labelVariant: "Spielfeld-Variante",
        labelTournament: "Turnierziel",
        labelAutoAdvance: "⚡ Auto-Rundenwechsel",
        labelCentaur: "Zentaur-Assistent",
        labelP1Type: "Spieler 1 Typ",
        labelP2Type: "Spieler 2 Typ",
        btnNew: "Turnier Starten",
        btnSuggest: "KI Hinweis",
        btnPause: "Pause",
        btnResume: "Fortsetzen",
        btnStop: "Match Stoppen",
        btnResetTourney: "Punkte Zurücksetzen",
        turnPrefix: "Zug:",
        titleLog: "📊 Protokoll & Leiste",
        labelLatency: "Latenz",
        labelFallback: "Fallback",
        modalTitle: "📖 CatDogs Anleitung & Regeln",
        modalBody: `
            <h3>🎮 Spielregeln & Turniere</h3>
            <ul>
                <li><strong>Turnier-Modus</strong>: Gewinne 1, 3, 5, 7 oder 11 Runden.</li>
            </ul>
        `
    },
    eo: {
        subtitle: "Ludo-Platformo de AI",
        btnHelp: "Helpo",
        titleConfig: "⚙️ Konfiguro",
        labelVariant: "Tabula Varianto",
        labelTournament: "Turnira Celo",
        labelAutoAdvance: "⚡ Aŭtomata Vico-Paŝo",
        labelCentaur: "Kentaŭra Reĝimo",
        labelP1Type: "Ludanto 1 Tipo",
        labelP2Type: "Ludanto 2 Tipo",
        btnNew: "Komenci Turniron",
        btnSuggest: "AI Sugesto",
        btnPause: "Pauzo",
        btnResume: "Rekomenci",
        btnStop: "Halti Maĉon",
        btnResetTourney: "Restarigi Poentojn",
        turnPrefix: "Vico:",
        titleLog: "📊 Viva Protokolo",
        labelLatency: "Latenco",
        labelFallback: "Reprenas",
        modalTitle: "📖 CatDogs Reguloj kaj Gvidilo",
        modalBody: `
            <h3>🎮 Ludreguloj kaj Turniroj</h3>
            <ul>
                <li><strong>Turniro</strong>: Ludu ĝis 1, 3, 5, 7, aŭ 11 venkoj.</li>
            </ul>
        `
    }
};

document.addEventListener('DOMContentLoaded', () => {
    // Top Bar & Controls
    const langSelect = document.getElementById('lang-select');
    const btnSoundToggle = document.getElementById('btn-sound-toggle');
    const btnThemeToggle = document.getElementById('btn-theme-toggle');
    const btnHelp = document.getElementById('btn-help');
    const statusBadge = document.getElementById('status-badge');

    const variantSelect = document.getElementById('variant-select');
    const tournamentTargetSelect = document.getElementById('tournament-target-select');
    const autoAdvanceCheck = document.getElementById('auto-advance-check');
    const centaurCheck = document.getElementById('centaur-check');

    // Player 1 Elements
    const p1Type = document.getElementById('p1-type');
    const p1Algo = document.getElementById('p1-algo');
    const p1AlgoGroup = document.getElementById('p1-algo-group');
    const p1DepthSlider = document.getElementById('p1-depth-slider');
    const p1DepthVal = document.getElementById('p1-depth-val');
    const p1DepthGroup = document.getElementById('p1-depth-group');
    const p1MctsSlider = document.getElementById('p1-mcts-slider');
    const p1MctsVal = document.getElementById('p1-mcts-val');
    const p1MctsGroup = document.getElementById('p1-mcts-group');
    const p1ModelSelect = document.getElementById('p1-model-select');
    const p1CustomModelInput = document.getElementById('p1-custom-model-input');
    const p1ModelGroup = document.getElementById('p1-model-group');

    // Player 2 Elements
    const p2Type = document.getElementById('p2-type');
    const p2Algo = document.getElementById('p2-algo');
    const p2AlgoGroup = document.getElementById('p2-algo-group');
    const p2DepthSlider = document.getElementById('p2-depth-slider');
    const p2DepthVal = document.getElementById('p2-depth-val');
    const p2DepthGroup = document.getElementById('p2-depth-group');
    const p2MctsSlider = document.getElementById('p2-mcts-slider');
    const p2MctsVal = document.getElementById('p2-mcts-val');
    const p2MctsGroup = document.getElementById('p2-mcts-group');
    const p2ModelSelect = document.getElementById('p2-model-select');
    const p2CustomModelInput = document.getElementById('p2-custom-model-input');
    const p2ModelGroup = document.getElementById('p2-model-group');

    // Toolbar Buttons
    const btnNewGame = document.getElementById('btn-new-game');
    const btnSuggest = document.getElementById('btn-suggest');
    const btnPause = document.getElementById('btn-pause');
    const btnResume = document.getElementById('btn-resume');
    const btnStop = document.getElementById('btn-stop');
    const btnResetTourney = document.getElementById('btn-reset-tourney');

    // Game Area Elements
    const catWinsCount = document.getElementById('cat-wins-count');
    const dogWinsCount = document.getElementById('dog-wins-count');
    const gridContainer = document.getElementById('grid-container');
    const currentPlayerText = document.getElementById('current-player-text');
    const playerCatCard = document.getElementById('player-cat-card');
    const playerDogCard = document.getElementById('player-dog-card');

    const logContainer = document.getElementById('log-container');
    const metricLatency = document.getElementById('metric-latency');
    const metricFallback = document.getElementById('metric-fallback');

    const helpModal = document.getElementById('help-modal');
    const btnCloseModal = document.getElementById('btn-close-modal');

    // State Variables
    let currentSessionId = null;
    let gameState = null;
    let isProcessing = false;
    let isPaused = false;
    let tournamentActive = false;
    let aiStepTimeout = null;

    let catWins = 0;
    let dogWins = 0;
    let targetWins = 3;

    let soundEnabled = localStorage.getItem('catdogs_sound') !== 'false';
    let currentTheme = localStorage.getItem('catdogs_theme') || 'dark';
    let currentLang = localStorage.getItem('catdogs_lang') || 'en';

    // Fetch OpenRouter Models from Backend
    async function loadModelsConfig() {
        try {
            const res = await fetch('/api/config');
            if (!res.ok) return;
            const data = await res.json();
            const models = data.openrouter_models || [];

            [p1ModelSelect, p2ModelSelect].forEach(selectEl => {
                selectEl.innerHTML = '';
                models.forEach(m => {
                    const opt = document.createElement('option');
                    opt.value = m.id;
                    opt.textContent = m.name;
                    selectEl.appendChild(opt);
                });
            });
        } catch (e) {}
    }
    loadModelsConfig();

    // Web Audio Fallback Synthesizer
    let audioCtx = null;
    function initAudioContext() {
        if (!audioCtx) {
            audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        }
    }
    document.addEventListener('click', initAudioContext, { once: true });

    function playSynthBeep(freq, duration = 0.15, type = 'sine') {
        if (!soundEnabled || !audioCtx) return;
        try {
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            osc.type = type;
            osc.frequency.value = freq;
            gain.gain.setValueAtTime(0.15, audioCtx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
            osc.connect(gain);
            gain.connect(audioCtx.destination);
            osc.start();
            osc.stop(audioCtx.currentTime + duration);
        } catch (e) {}
    }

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
            } else if (type === 'tourney_win') {
                soundFile = '/static/audio/cat_win_tournament_01.mp3';
            }

            if (soundFile) {
                const audio = new Audio(soundFile);
                audio.volume = 0.65;
                audio.play().catch(() => {
                    if (type === 'cat_move') playSynthBeep(580, 0.12, 'triangle');
                    else if (type === 'dog_move') playSynthBeep(240, 0.12, 'sawtooth');
                    else if (type.includes('win')) playSynthBeep(880, 0.35, 'sine');
                });
            }
        } catch (e) {
            playSynthBeep(440, 0.1);
        }
    }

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

    // Status Badge Updater (Format: :8004 • Status)
    function setStatus(text, type = 'idle') {
        statusBadge.textContent = `:8004 • ${text}`;
        statusBadge.className = `status-badge status-${type}`;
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
        document.getElementById('i18n-label-tournament').textContent = dict.labelTournament;
        document.getElementById('i18n-label-auto-advance').textContent = dict.labelAutoAdvance;
        document.getElementById('i18n-label-centaur').textContent = dict.labelCentaur;
        document.getElementById('i18n-label-p1-type').textContent = dict.labelP1Type;
        document.getElementById('i18n-label-p2-type').textContent = dict.labelP2Type;
        document.getElementById('i18n-btn-new').textContent = dict.btnNew;
        document.getElementById('i18n-btn-suggest').textContent = dict.btnSuggest;
        document.getElementById('i18n-btn-pause').textContent = dict.btnPause;
        document.getElementById('i18n-btn-resume').textContent = dict.btnResume;
        document.getElementById('i18n-btn-stop').textContent = dict.btnStop;
        document.getElementById('i18n-btn-reset-tourney').textContent = dict.btnResetTourney;
        document.getElementById('i18n-turn-prefix').textContent = dict.turnPrefix;
        document.getElementById('i18n-title-log').textContent = dict.titleLog;
        document.getElementById('i18n-label-latency').textContent = dict.labelLatency;
        document.getElementById('i18n-label-fallback').textContent = dict.labelFallback;
        document.getElementById('i18n-modal-title').textContent = dict.modalTitle;
        document.getElementById('i18n-modal-body').innerHTML = dict.modalBody;
    }
    applyTranslations();

    // Modal Events
    btnHelp.addEventListener('click', () => helpModal.style.display = 'flex');
    btnCloseModal.addEventListener('click', () => helpModal.style.display = 'none');
    helpModal.addEventListener('click', (e) => {
        if (e.target === helpModal) helpModal.style.display = 'none';
    });

    // Sliders Listener
    p1DepthSlider.addEventListener('input', (e) => p1DepthVal.textContent = e.target.value);
    p1MctsSlider.addEventListener('input', (e) => p1MctsVal.textContent = e.target.value);
    p2DepthSlider.addEventListener('input', (e) => p2DepthVal.textContent = e.target.value);
    p2MctsSlider.addEventListener('input', (e) => p2MctsVal.textContent = e.target.value);

    // Dynamic Control Visibility for P1 & P2 Cards
    function updatePlayerCardVisibility(prefix, typeEl, algoEl, algoGroup, depthGroup, mctsGroup, modelSelectEl, modelGroup, customInputEl) {
        const isServer = typeEl.value === 'Server';
        const isLLM = typeEl.value === 'OpenRouter';

        algoGroup.style.display = isServer ? 'block' : 'none';
        
        const isMinimax = isServer && algoEl.value === 'Minimax';
        const isMCTS = isServer && algoEl.value === 'MCTS';

        depthGroup.style.display = (isMinimax || isLLM) ? 'block' : 'none';
        mctsGroup.style.display = isMCTS ? 'block' : 'none';
        modelGroup.style.display = isLLM ? 'block' : 'none';
        customInputEl.style.display = (isLLM && modelSelectEl.value === 'custom') ? 'block' : 'none';
    }

    function updateAllControls() {
        updatePlayerCardVisibility('p1', p1Type, p1Algo, p1AlgoGroup, p1DepthGroup, p1MctsGroup, p1ModelSelect, p1ModelGroup, p1CustomModelInput);
        updatePlayerCardVisibility('p2', p2Type, p2Algo, p2AlgoGroup, p2DepthGroup, p2MctsGroup, p2ModelSelect, p2ModelGroup, p2CustomModelInput);
    }

    [p1Type, p1Algo, p1ModelSelect, p2Type, p2Algo, p2ModelSelect].forEach(el => {
        el.addEventListener('change', updateAllControls);
    });
    updateAllControls();

    // Lock Configuration Controls while Tournament is Active
    function lockConfigControls(isLocked) {
        tournamentActive = isLocked;
        [variantSelect, tournamentTargetSelect, p1Type, p1Algo, p1DepthSlider, p1MctsSlider, p1ModelSelect, p1CustomModelInput,
         p2Type, p2Algo, p2DepthSlider, p2MctsSlider, p2ModelSelect, p2CustomModelInput].forEach(el => {
            el.disabled = isLocked;
        });
    }

    // Log helper
    function addLog(text, type = 'sys') {
        const div = document.createElement('div');
        div.className = `log-entry ${type}`;
        const timeStr = new Date().toLocaleTimeString([], { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' });
        div.textContent = `[${timeStr}] ${text}`;
        logContainer.appendChild(div);
        logContainer.scrollTop = logContainer.scrollHeight;
    }

    // Start Tournament / Next Round
    async function startNewGame(isNewTournament = true) {
        if (aiStepTimeout) clearTimeout(aiStepTimeout);
        isProcessing = false;
        isPaused = false;
        btnPause.style.display = 'inline-flex';
        btnResume.style.display = 'none';

        if (isNewTournament) {
            catWins = 0;
            dogWins = 0;
            catWinsCount.textContent = '0';
            dogWinsCount.textContent = '0';
            targetWins = parseInt(tournamentTargetSelect.value, 10);
            lockConfigControls(true);
        }

        const payload = {
            variant: variantSelect.value,
            player1_type: p1Type.value,
            player1_algorithm: p1Algo.value,
            player1_minimax_depth: parseInt(p1DepthSlider.value, 10),
            player1_mcts_simulations: parseInt(p1MctsSlider.value, 10),
            player1_openrouter_model: p1ModelSelect.value,
            player1_custom_model: p1CustomModelInput.value.trim(),

            player2_type: p2Type.value,
            player2_algorithm: p2Algo.value,
            player2_minimax_depth: parseInt(p2DepthSlider.value, 10),
            player2_mcts_simulations: parseInt(p2MctsSlider.value, 10),
            player2_openrouter_model: p2ModelSelect.value,
            player2_custom_model: p2CustomModelInput.value.trim(),

            centaur_mode: centaurCheck.checked,
            tournament_target: targetWins,
            auto_advance: autoAdvanceCheck.checked
        };

        try {
            setStatus('Initializing...', 'thinking');
            const res = await fetch('/api/game/new', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            if (!res.ok) throw new Error(`HTTP Error ${res.status}`);
            gameState = await res.json();
            currentSessionId = gameState.session_id;

            addLog(`Round started (${payload.variant}). Target: ${targetWins} wins.`);
            setStatus('Ready', 'idle');

            renderBoard();
            updateUI();
            checkAndScheduleAITurn();
        } catch (err) {
            addLog(`Error initializing round: ${err.message}`, 'fallback');
            setStatus('Connection Error', 'error');
            lockConfigControls(false);
        }
    }

    // Check & Schedule AI Turn
    function checkAndScheduleAITurn() {
        if (!gameState || gameState.winner !== 0 || gameState.is_draw || isPaused || isProcessing) {
            return;
        }

        const currentTurn = gameState.current_turn;
        const currentAgent = currentTurn === 1 ? p1Type.value : p2Type.value;

        if (currentAgent !== 'Human') {
            const statusText = currentAgent === 'OpenRouter' ? 'LLM Querying...' : 'AI Thinking...';
            setStatus(statusText, 'thinking');
            
            aiStepTimeout = setTimeout(() => {
                executeAIStep();
            }, 550);
        } else {
            setStatus('Ready for Human Move', 'idle');
            // Auto Centaur Suggestion if enabled
            if (centaurCheck.checked) {
                triggerCentaurAutoHint();
            }
        }
    }

    // Centaur Auto-Hint
    async function triggerCentaurAutoHint() {
        if (!currentSessionId || isProcessing || !gameState) return;
        try {
            const res = await fetch('/api/game/ai-suggest', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ session_id: currentSessionId })
            });

            if (!res.ok) return;
            const data = await res.json();
            if (data.suggested_move) {
                const [r, c] = data.suggested_move;
                const cell = document.querySelector(`.cell[data-row="${r}"][data-col="${c}"]`);
                if (cell && !cell.classList.contains('taken')) {
                    cell.style.boxShadow = '0 0 0 3px #10b981, inset 0 0 10px rgba(16,185,129,0.5)';
                }
            }
        } catch (e) {}
    }

    // Execute ONE AI Step
    async function executeAIStep() {
        if (!gameState || isProcessing || isPaused || gameState.winner !== 0 || gameState.is_draw) return;

        isProcessing = true;
        const currentTurn = gameState.current_turn;

        try {
            const res = await fetch('/api/game/step-ai', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ session_id: currentSessionId })
            });

            if (!res.ok) throw new Error(`AI step failed (${res.status})`);
            gameState = await res.json();

            if (gameState.last_action_log) {
                addLog(gameState.last_action_log, 'move');
                playSound(currentTurn === 1 ? 'cat_move' : 'dog_move');
            }

            renderBoard();
            updateUI();
        } catch (err) {
            addLog(`AI execution error: ${err.message}`, 'fallback');
            setStatus('Connection Error', 'error');
        } finally {
            isProcessing = false;
            checkAndScheduleAITurn();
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

        catWinsCount.textContent = catWins;
        dogWinsCount.textContent = dogWins;

        if (gameState.winner !== 0) {
            const winnerSymbol = gameState.winner === 1 ? 'Cat 🐱' : 'Dog 🐶';
            if (gameState.winner === 1) catWins++;
            else dogWins++;

            catWinsCount.textContent = catWins;
            dogWinsCount.textContent = dogWins;

            if (catWins >= targetWins || dogWins >= targetWins) {
                const champ = catWins >= targetWins ? 'Cat 🐱' : 'Dog 🐶';
                currentPlayerText.textContent = `🏆 ${champ} TOURNAMENT CHAMPION!`;
                addLog(`🏆 CHAMPION: ${champ}! Final Score: Cat ${catWins} - ${dogWins} Dog`, 'win');
                playSound('tourney_win');
                setStatus('Tournament Complete', 'idle');
                lockConfigControls(false);
            } else {
                currentPlayerText.textContent = `🎉 ${winnerSymbol} Wins Round!`;
                addLog(`Round Winner: ${winnerSymbol}. Score: Cat ${catWins} - ${dogWins} Dog`, 'win');
                playSound(gameState.winner === 1 ? 'cat_win' : 'dog_win');
                setStatus('Round Complete', 'idle');

                // Auto-Advance if enabled
                if (autoAdvanceCheck.checked) {
                    setTimeout(() => {
                        if (tournamentActive) startNewGame(false);
                    }, 2000);
                }
            }
            btnSuggest.disabled = true;
        } else if (gameState.is_draw) {
            currentPlayerText.textContent = '🤝 Game Draw!';
            addLog('Round ended in a draw.', 'sys');
            setStatus('Draw', 'idle');
            btnSuggest.disabled = true;

            if (autoAdvanceCheck.checked) {
                setTimeout(() => {
                    if (tournamentActive) startNewGame(false);
                }, 2000);
            }
        } else {
            currentPlayerText.textContent = isCatTurn ? 'Cat 🐱' : 'Dog 🐶';
            btnSuggest.disabled = !centaurCheck.checked;
        }
    }

    // Handle Human Cell Click
    async function handleCellClick(r, c) {
        if (!gameState || isProcessing || isPaused || gameState.winner !== 0 || gameState.is_draw) return;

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
            setStatus('Connection Error', 'error');
        } finally {
            isProcessing = false;
            checkAndScheduleAITurn();
        }
    }

    // Toolbar Controls
    btnPause.addEventListener('click', () => {
        isPaused = true;
        if (aiStepTimeout) clearTimeout(aiStepTimeout);
        btnPause.style.display = 'none';
        btnResume.style.display = 'inline-flex';
        setStatus('Paused', 'paused');
        addLog('Game paused.', 'sys');
    });

    btnResume.addEventListener('click', () => {
        isPaused = false;
        btnResume.style.display = 'none';
        btnPause.style.display = 'inline-flex';
        setStatus('Resumed', 'idle');
        addLog('Game resumed.', 'sys');
        checkAndScheduleAITurn();
    });

    btnStop.addEventListener('click', () => {
        isPaused = true;
        if (aiStepTimeout) clearTimeout(aiStepTimeout);
        btnPause.style.display = 'inline-flex';
        btnResume.style.display = 'none';
        setStatus('Match Stopped', 'idle');
        addLog('Match stopped.', 'sys');
        lockConfigControls(false);
    });

    btnResetTourney.addEventListener('click', () => {
        catWins = 0;
        dogWins = 0;
        catWinsCount.textContent = '0';
        dogWinsCount.textContent = '0';
        addLog('Tournament score reset to 0 - 0.', 'sys');
    });

    // AI Hint Button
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
                    cell.style.boxShadow = '0 0 0 3px #10b981, inset 0 0 10px rgba(16,185,129,0.5)';
                    setTimeout(() => cell.style.boxShadow = '', 3000);
                }
            }
        } catch (err) {
            addLog(`Hint error: ${err.message}`, 'fallback');
        }
    });

    btnNewGame.addEventListener('click', () => startNewGame(true));
    startNewGame(true);
});
