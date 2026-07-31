// Multi-Language i18n Translations Dictionary
const TRANSLATIONS = {
    en: {
        subtitle: "Tic-Tac-Toe AI Platform",
        btnHelp: "Help",
        titleConfig: "⚙️ Configuration",
        labelVariant: "Board Variant",
        labelTournament: "Tournament Target",
        labelAutoAdvance: "⚡ Auto-Advance Rounds",
        labelHintMode: "Hint Mode",
        labelP1Type: "Agent Type",
        labelP2Type: "Agent Type",
        btnStart: "Start Tournament",
        btnNextRound: "Next Round",
        btnPause: "Pause Match",
        btnContinue: "Continue Match",
        turnPrefix: "Turn:",
        titleLog: "📊 Real-Time Log",
        labelLatency: "Latency",
        labelFallback: "Fallback",
        modalTitle: "📖 Cats vs Dogs Game & Interface Guide",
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
            <h3>💡 Controls &amp; Sound</h3>
            <ul>
                <li><strong>Dynamic Button</strong>: Use the main action button to Start, Pause, or Resume match turns.</li>
                <li><strong>Restart Button (🔄)</strong>: Click next to Tournament Target to reset tournament scores to 0–0.</li>
                <li><strong>Hint Button (💡)</strong>: Click anytime during a game to get an AI move suggestion highlighted on the board (Minimax depth-3).</li>
                <li><strong>Hint Mode</strong>: Enable the toggle to automatically show a hint after every opponent move.</li>
                <li><strong>Sound Toggle (🔊)</strong>: Mute or unmute game sounds. Original MP3 sounds play on moves and wins; synthesized beeps as fallback.</li>
            </ul>
            <h3>📧 Contact</h3>
            <p>Found a bug or have a suggestion? Email: <a href="mailto:valacuhi@gmail.com" style="color:var(--primary)">valacuhi@gmail.com</a></p>
        `
    },
    be: {
        subtitle: "Крыжыкі-Нулікі са Штучнікам",
        btnHelp: "Дапамога",
        titleConfig: "⚙️ Канфігурацыя",
        labelVariant: "Варыянт дошкі",
        labelTournament: "Колькасць Раўндаў",
        labelAutoAdvance: "⚡ Аўта-Пераход Раундаў",
        labelHintMode: "Рэжым Падказак",
        labelP1Type: "Тып Гульца 1",
        labelP2Type: "Тып Гульца 2",
        btnStart: "Пачаць Турнір",
        btnNextRound: "Наступны Раунд",
        btnPause: "Паўза (Раунд)",
        btnContinue: "Узнавіць Раунд",
        turnPrefix: "Ход:",
        titleLog: "📊 Журнал Падзей",
        labelLatency: "Затрымка",
        labelFallback: "Рэзерв",
        modalTitle: "📖 Інструкцыя і Правілы Cats vs Dogs",
        modalBody: `
            <h3>🎮 Правілы Гульні і Турніры</h3>
            <ul>
                <li><strong>Варыянт 15x3</strong>: Злучыце 4 па вертыкалі або 3 па гарызанталі/дыяганалі, каб перамагчы.</li>
                <li><strong>Варыянт 12x4</strong>: Злучыце 4 у любым напрамку (гарызанталь, вертыкаль, дыяганаль).</li>
                <li><strong>Рэжым Турніру</strong>: Згуляйце адну гульню ці серыю гульняў (да 3, 5, 7, 11 перамог), каб вызначыць чэмпіёна!</li>
            </ul>
            <h3>🤖 Тыпы ШІ</h3>
            <ul>
                <li><strong>Server AI (Minimax)</strong>: Матэматычнае дрэва пошуку з альфа-бэта-абрэзкай. Большая глыбіня = мацнейшая гульня.</li>
                <li><strong>Server AI (MCTS)</strong>: Метад Монтэ-Карла з тысячамі сімуляцый выпадковых партый.</li>
                <li><strong>OpenRouter LLM</strong>: Воблачныя мадэлі ШІ (LLM), якія ацэньваюць пазіцыі праз тэкставыя разважанні.</li>
            </ul>
            <h3>💡 Кіраванне і Гук</h3>
            <ul>
                <li><strong>Дынамічная кнопка</strong>: Выкарыстоўвайце галоўную кнопку для Старту, Паўзы або Аднаўлення раунда.</li>
                <li><strong>Кнопка скіду (🔄)</strong>: Скінуць лічбу перамог у турніры.</li>
                <li><strong>Кнопка падказкі (💡)</strong>: Атрымаць прапанову ходу ад Minimax (Server AI) ў любы момант.</li>
                <li><strong>Рэжым Падказак</strong>: Аўтаматычна паказваць падказкі пасля кожнага ходу апанента.</li>
            </ul>
            <h3>📧 Звязацца</h3>
            <p>Знайшлі памылку або есць прапанова? Напішыце: <a href="mailto:valacuhi@gmail.com" style="color:var(--primary)">valacuhi@gmail.com</a></p>
        `
    },
    pl: {
        subtitle: "Kółko i Krzyżyk ze Sztucznikiem",
        btnHelp: "Pomoc",
        titleConfig: "⚙️ Konfiguracja",
        labelVariant: "Wariant Planszy",
        labelTournament: "Cel Turnieju",
        labelAutoAdvance: "⚡ Auto-Awanse Rund",
        labelHintMode: "Tryb Podpowiedzi",
        labelP1Type: "Typ Gracza 1",
        labelP2Type: "Typ Gracza 2",
        btnStart: "Rozpocznij Turniej",
        btnNextRound: "Następna Runda",
        btnPause: "Pauza Meczu",
        btnContinue: "Wznów Mecz",
        turnPrefix: "Ruch:",
        titleLog: "📊 Dziennik Zdarzeń",
        labelLatency: "Opóźnienie",
        labelFallback: "Tryb Awaryjny",
        modalTitle: "📖 Zasady i Instrukcja Cats vs Dogs",
        modalBody: `
            <h3>🎮 Zasady i Turnieje</h3>
            <ul>
                <li><strong>Wariant 15x3</strong>: Połącz 4 tokeny pionowo lub 3 poziomo/po skosie, aby wygrać.</li>
                <li><strong>Wariant 12x4</strong>: Połącz 4 tokeny w dowolnym kierunku (poziomo, pionowo, po skosie).</li>
                <li><strong>Tryb Turnieju</strong>: Graj serie rund (1, 3, 5, 7, 11 wygranych), aby wyłonić Mistrza!</li>
            </ul>
            <h3>🤖 Typy AI</h3>
            <ul>
                <li><strong>Server AI (Minimax)</strong>: Matematyczne drzewo przeszukiwań z cięciem alfa-beta. Większa głębokość = silniejsza gra.</li>
                <li><strong>Server AI (MCTS)</strong>: Monte Carlo Tree Search symulujący tysiące losowych partii.</li>
                <li><strong>OpenRouter LLM</strong>: Modele AI w chmurze oceniające pozycje przez rozumowanie tekstowe.</li>
            </ul>
            <h3>💡 Sterowanie i Dźwięk</h3>
            <ul>
                <li><strong>Dynamiczny przycisk</strong>: Użyj głównego przycisku do Startu, Pauzy lub Wznowienia meczu.</li>
                <li><strong>Przycisk resetu (🔄)</strong>: Resetuje wynik turnieju do 0–0.</li>
                <li><strong>Przycisk podpowiedzi (💡)</strong>: Otrzymaj sugestię ruchu od Minimax AI w dowolnym momencie.</li>
                <li><strong>Tryb Podpowiedzi</strong>: Automatycznie wyświetla podpowiedzi po każdym ruchu przeciwnika.</li>
            </ul>
            <h3>📧 Kontakt</h3>
            <p>Znalazłeś błąd lub masz propozycję? Napisz: <a href="mailto:valacuhi@gmail.com" style="color:var(--primary)">valacuhi@gmail.com</a></p>
        `
    },
    de: {
        subtitle: "KI Tic-Tac-Toe Plattform",
        btnHelp: "Hilfe",
        titleConfig: "⚙️ Konfiguration",
        labelVariant: "Spielfeld-Variante",
        labelTournament: "Turnierziel",
        labelAutoAdvance: "⚡ Auto-Rundenwechsel",
        labelHintMode: "Hinweis-Modus",
        labelP1Type: "Spieler 1 Typ",
        labelP2Type: "Spieler 2 Typ",
        btnStart: "Turnier Starten",
        btnNextRound: "Nächste Runde",
        btnPause: "Match Pausieren",
        btnContinue: "Match Fortsetzen",
        turnPrefix: "Zug:",
        titleLog: "📊 Echtzeit-Protokoll",
        labelLatency: "Latenz",
        labelFallback: "Fallback",
        modalTitle: "📖 Cats vs Dogs Anleitung & Regeln",
        modalBody: `
            <h3>🎮 Spielregeln & Turniere</h3>
            <ul>
                <li><strong>15x3 Variante</strong>: Verbinde 4 Steine vertikal oder 3 horizontal/diagonal, um zu gewinnen.</li>
                <li><strong>12x4 Variante</strong>: Verbinde 4 Steine in beliebiger Richtung (horizontal, vertikal, diagonal).</li>
                <li><strong>Turnier-Modus</strong>: Spiele Runden-Serien (1, 3, 5, 7, 11 Siege), um den Champion zu ermitteln!</li>
            </ul>
            <h3>🤖 KI-Typen</h3>
            <ul>
                <li><strong>Server KI (Minimax)</strong>: Mathematischer Suchbaum mit Alpha-Beta-Pruning. Größere Tiefe = stärkeres Spiel.</li>
                <li><strong>Server KI (MCTS)</strong>: Monte Carlo Tree Search mit tausenden zufälligen Spielsimulationen.</li>
                <li><strong>OpenRouter LLM</strong>: Cloud-KI-Modelle, die Positionen durch Textreasoning bewerten.</li>
            </ul>
            <h3>💡 Steuerung & Sound</h3>
            <ul>
                <li><strong>Dynamische Schaltfläche</strong>: Haupttaste zum Starten, Pausieren oder Fortsetzen des Matches.</li>
                <li><strong>Reset-Taste (🔄)</strong>: Turnierpunktestand auf 0–0 zurücksetzen.</li>
                <li><strong>Hinweis-Taste (💡)</strong>: Zugvorschlag vom Minimax-KI jederzeit abrufen.</li>
                <li><strong>Hinweis-Modus</strong>: Automatisch Hinweise nach jedem gegnerischen Zug anzeigen.</li>
            </ul>
            <h3>📧 Kontakt</h3>
            <p>Fehler gefunden oder Vorschlag? Schreib uns: <a href="mailto:valacuhi@gmail.com" style="color:var(--primary)">valacuhi@gmail.com</a></p>
        `
    },
    eo: {
        subtitle: "Ludo-Platformo de AI",
        btnHelp: "Helpo",
        titleConfig: "⚙️ Konfiguro",
        labelVariant: "Tabula Varianto",
        labelTournament: "Turnira Celo",
        labelAutoAdvance: "⚡ Aŭtomata Vico-Paŝo",
        labelHintMode: "Sugesta Reĝimo",
        labelP1Type: "Ludanto 1 Tipo",
        labelP2Type: "Ludanto 2 Tipo",
        btnStart: "Komenci Turniron",
        btnNextRound: "Sekva Rundo",
        btnPause: "Pauzi Maĉon",
        btnContinue: "Rekomenci Maĉon",
        turnPrefix: "Vico:",
        titleLog: "📊 Viva Protokolo",
        labelLatency: "Latenco",
        labelFallback: "Reprenas",
        modalTitle: "📖 Cats vs Dogs Reguloj kaj Gvidilo",
        modalBody: `
            <h3>🎮 Ludreguloj kaj Turniroj</h3>
            <ul>
                <li><strong>Varianto 15x3</strong>: Konektu 4 ĵetonojn vertikale aŭ 3 horizontale/diagonale por venki.</li>
                <li><strong>Varianto 12x4</strong>: Konektu 4 ĵetonojn en iu ajn direkto (horizontale, vertikale, diagonale).</li>
                <li><strong>Turnira Reĝimo</strong>: Ludu rundovojn (1, 3, 5, 7, 11 venkoj) por determini la Ĉampionon!</li>
            </ul>
            <h3>🤖 Tipoj de AI</h3>
            <ul>
                <li><strong>Servila AI (Minimax)</strong>: Matematika serĉarbo kun alfa-beta-fortranĉado. Pli granda profundo = pli forta ludo.</li>
                <li><strong>Servila AI (MCTS)</strong>: Monte Carlo Tree Search kun miloj da hazardaj simulaĵoj.</li>
                <li><strong>OpenRouter LLM</strong>: Nuba AI taksanta poziciojn per teksta rezonado.</li>
            </ul>
            <h3>💡 Regiloj kaj Sono</h3>
            <ul>
                <li><strong>Dinamika Butono</strong>: Uzu la ĉefan butonon por Komenci, Paŭzi aŭ Rekomenci la maĉon.</li>
                <li><strong>Nuligo-Butono (🔄)</strong>: Rekomenci turniron al 0–0.</li>
                <li><strong>Indika Butono (💡)</strong>: Ricevi movsugeston de Minimax AI iam ajn.</li>
                <li><strong>Sugesta Reĝimo</strong>: Aŭtomate montri sugestojn post ĉiu movo de la kontraŭulo.</li>
            </ul>
            <h3>📧 Kontakto</h3>
            <p>Trovis cimon aŭ havas sugestojn? Skribu: <a href="mailto:valacuhi@gmail.com" style="color:var(--primary)">valacuhi@gmail.com</a></p>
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
    const btnResetTourney = document.getElementById('btn-reset-tourney');

    const autoAdvanceGroup = document.getElementById('auto-advance-group');
    const autoAdvanceCheck = document.getElementById('auto-advance-check');
    const centaurCheck = document.getElementById('centaur-check');
    const btnSuggest = document.getElementById('btn-suggest');
    const btnExportLog = document.getElementById('btn-export-log');
    const btnToggleConfig  = document.getElementById('btn-toggle-config');
    const configCollapsible = document.getElementById('config-collapsible');
    const btnToggleLog     = document.getElementById('btn-toggle-log');
    const logCollapsible   = document.getElementById('log-collapsible');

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
    const p1TempSlider = document.getElementById('p1-temp-slider');
    const p1TempVal = document.getElementById('p1-temp-val');
    const p1TimeoutInput = document.getElementById('p1-timeout-input');
    const p1FallbackCheck = document.getElementById('p1-fallback-check');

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
    const p2TempSlider = document.getElementById('p2-temp-slider');
    const p2TempVal = document.getElementById('p2-temp-val');
    const p2TimeoutInput = document.getElementById('p2-timeout-input');
    const p2FallbackCheck = document.getElementById('p2-fallback-check');

    // Single Main Dynamic Button
    const btnMainAction = document.getElementById('btn-main-action');
    const i18nBtnMain = document.getElementById('i18n-btn-main');

    // Game Area Elements
    const catWinsCount = document.getElementById('cat-wins-count');
    const dogWinsCount = document.getElementById('dog-wins-count');
    const gridContainer = document.getElementById('grid-container');
    const currentPlayerText = document.getElementById('current-player-text');
    const playerCatCard = document.getElementById('player-cat-card');
    const playerDogCard = document.getElementById('player-dog-card');

    const p1TypeBadge = document.getElementById('p1-type-badge');
    const p2TypeBadge = document.getElementById('p2-type-badge');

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
    let matchState = 'idle'; // 'idle', 'playing', 'paused', 'round_ended'
    let aiStepTimeout = null;

    let catWins = 0;
    let dogWins = 0;
    let targetWins = 3;

    let soundEnabled = localStorage.getItem('catdogs_sound') !== 'false';
    let currentTheme = localStorage.getItem('catdogs_theme') || 'dark';
    let currentLang = localStorage.getItem('catdogs_lang') || 'en';

    // Fetch OpenRouter Models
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
        } catch (e) { }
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
        } catch (e) { }
    }

    function playSound(type) {
        if (!soundEnabled) return;
        try {
            let soundFile = '';
            if (type === 'cat_move') {
                // Available: 01-04, 06-09 (05 is missing from Audio folder)
                const pool = [1, 2, 3, 4, 6, 7, 8, 9];
                const idx = pool[Math.floor(Math.random() * pool.length)];
                soundFile = `/static/audio/cat_turn_0${idx}.mp3`;
            } else if (type === 'dog_move') {
                const idx = Math.floor(Math.random() * 3) + 1;
                soundFile = `/static/audio/dog_turn_0${idx}.mp3`;
            } else if (type === 'cat_win') {
                soundFile = '/static/audio/cat_win_round_01.mp3';
            } else if (type === 'dog_win') {
                soundFile = '/static/audio/dog_win_round_01.mp3';
            } else if (type === 'tourney_cat_win') {
                soundFile = '/static/audio/cat_win_tournament_01.mp3';
            } else if (type === 'tourney_dog_win') {
                soundFile = '/static/audio/dog_win_tournament_01.mp3';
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

    // Status Badge Updater (:8004 • Status)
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
        document.getElementById('i18n-label-hint-mode').textContent = dict.labelHintMode;
        document.getElementById('i18n-label-p1-type').textContent = dict.labelP1Type;
        document.getElementById('i18n-label-p2-type').textContent = dict.labelP2Type;
        document.getElementById('i18n-turn-prefix').textContent = dict.turnPrefix;
        document.getElementById('i18n-title-log').textContent = dict.titleLog;
        document.getElementById('i18n-label-latency').textContent = dict.labelLatency;
        document.getElementById('i18n-label-fallback').textContent = dict.labelFallback;
        document.getElementById('i18n-modal-title').textContent = dict.modalTitle;
        document.getElementById('i18n-modal-body').innerHTML = dict.modalBody;
        updateDynamicMainButton();
    }
    applyTranslations();

    // Dynamic Action Button State Machine
    function setMatchState(state) {
        matchState = state;
        updateDynamicMainButton();
    }

    function updateDynamicMainButton() {
        const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
        if (matchState === 'playing') {
            btnMainAction.className = 'btn btn-secondary';
            i18nBtnMain.textContent = `⏸️ ${dict.btnPause}`;
        } else if (matchState === 'paused') {
            btnMainAction.className = 'btn btn-primary';
            i18nBtnMain.textContent = `▶️ ${dict.btnContinue}`;
        } else if (matchState === 'round_ended') {
            btnMainAction.className = 'btn btn-primary';
            i18nBtnMain.textContent = `▶️ ${dict.btnNextRound}`;
        } else {
            btnMainAction.className = 'btn btn-primary';
            i18nBtnMain.textContent = `🎮 ${dict.btnStart}`;
        }
    }

    // Modal Events
    btnHelp.addEventListener('click', () => helpModal.style.display = 'flex');
    btnCloseModal.addEventListener('click', () => helpModal.style.display = 'none');
    helpModal.addEventListener('click', (e) => {
        if (e.target === helpModal) helpModal.style.display = 'none';
    });

    // Sliders & Input Synchronization
    p1DepthSlider.addEventListener('input', (e) => p1DepthVal.textContent = e.target.value);
    p1MctsSlider.addEventListener('input', (e) => p1MctsVal.textContent = e.target.value);
    p1TempSlider.addEventListener('input', (e) => p1TempVal.textContent = e.target.value);

    p2DepthSlider.addEventListener('input', (e) => p2DepthVal.textContent = e.target.value);
    p2MctsSlider.addEventListener('input', (e) => p2MctsVal.textContent = e.target.value);
    p2TempSlider.addEventListener('input', (e) => p2TempVal.textContent = e.target.value);

    // Dynamic Control Visibility for P1 & P2 Cards
    function updatePlayerCardVisibility(typeEl, algoEl, algoGroup, depthGroup, mctsGroup, modelSelectEl, modelGroup, customInputEl) {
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
        updatePlayerCardVisibility(p1Type, p1Algo, p1AlgoGroup, p1DepthGroup, p1MctsGroup, p1ModelSelect, p1ModelGroup, p1CustomModelInput);
        updatePlayerCardVisibility(p2Type, p2Algo, p2AlgoGroup, p2DepthGroup, p2MctsGroup, p2ModelSelect, p2ModelGroup, p2CustomModelInput);

        const p1IsAI = p1Type.value !== 'Human';
        const p2IsAI = p2Type.value !== 'Human';
        autoAdvanceGroup.style.display = (p1IsAI && p2IsAI) ? 'block' : 'none';
    }

    [p1Type, p2Type, p1Algo, p2Algo, p1ModelSelect, p2ModelSelect].forEach(el => {
        el.addEventListener('change', updateAllControls);
    });
    updateAllControls();

    // Log helper
    function addLog(text, type = 'sys') {
        const div = document.createElement('div');
        div.className = `log-entry ${type}`;
        const timeStr = new Date().toLocaleTimeString([], { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' });
        div.textContent = `[${timeStr}] ${text}`;
        logContainer.appendChild(div);
        logContainer.scrollTop = logContainer.scrollHeight;
    }

    // Start New Round / Tournament
    async function startNewGame(isNewTournament = true) {
        if (aiStepTimeout) clearTimeout(aiStepTimeout);
        isProcessing = false;
        isPaused = false;
        btnMainAction.disabled = true; // Prevent double-clicks during async init
        setMatchState('playing');

        if (isNewTournament) {
            catWins = 0;
            dogWins = 0;
            catWinsCount.textContent = '0';
            dogWinsCount.textContent = '0';
            targetWins = parseInt(tournamentTargetSelect.value, 10);
        }

        const payload = {
            variant: variantSelect.value,
            player1_type: p1Type.value,
            player1_algorithm: p1Algo.value,
            player1_minimax_depth: parseInt(p1DepthSlider.value, 10),
            player1_mcts_simulations: parseInt(p1MctsSlider.value, 10),
            player1_openrouter_model: p1ModelSelect.value,
            player1_custom_model: p1CustomModelInput.value.trim(),
            player1_temperature: parseFloat(p1TempSlider.value),
            player1_fallback_enabled: p1FallbackCheck.checked,
            player1_timeout: parseInt(p1TimeoutInput.value, 10) || 12,

            player2_type: p2Type.value,
            player2_algorithm: p2Algo.value,
            player2_minimax_depth: parseInt(p2DepthSlider.value, 10),
            player2_mcts_simulations: parseInt(p2MctsSlider.value, 10),
            player2_openrouter_model: p2ModelSelect.value,
            player2_custom_model: p2CustomModelInput.value.trim(),
            player2_temperature: parseFloat(p2TempSlider.value),
            player2_fallback_enabled: p2FallbackCheck.checked,
            player2_timeout: parseInt(p2TimeoutInput.value, 10) || 12,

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

            if (p1TypeBadge) p1TypeBadge.textContent = payload.player1_type === 'Server' ? `Server (${payload.player1_algorithm})` : payload.player1_type;
            if (p2TypeBadge) p2TypeBadge.textContent = payload.player2_type === 'Server' ? `Server (${payload.player2_algorithm})` : payload.player2_type;

            addLog(`Round started (${payload.variant}). Target: ${targetWins} wins.`);
            setStatus('Ready', 'idle');

            renderBoard();
            updateUI();
            checkAndScheduleAITurn();
        } catch (err) {
            addLog(`Error initializing round: ${err.message}`, 'fallback');
            setStatus('Connection Error', 'error');
            setMatchState('idle');
        } finally {
            btnMainAction.disabled = false; // Re-enable after init completes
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
            }, 800);
        } else {
            setStatus('Ready for Human Move', 'idle');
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
        } catch (e) { }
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

    // Render empty placeholder board (before game starts, or when variant changes)
    function renderInitialBoard() {
        if (gameState) return; // Don't overwrite a live game
        const variant = variantSelect.value;
        const rows = variant === '12x4' ? 12 : 15;
        const cols = variant === '12x4' ? 4 : 3;
        gridContainer.innerHTML = '';
        gridContainer.className = `grid-container grid-${rows}x${cols}`;
        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                const cell = document.createElement('div');
                cell.className = 'cell';
                gridContainer.appendChild(cell);
            }
        }
    }

    // Update UI & Scoreboard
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
                setMatchState('idle'); // Tournament finished! Next click starts new tournament.
                const champ = catWins >= targetWins ? 'Cat 🐱' : 'Dog 🐶';
                currentPlayerText.textContent = `🏆 ${champ} CHAMPION!`;
                addLog(`🏆 CHAMPION: ${champ}! Final Score: Cat ${catWins} - ${dogWins} Dog`, 'win');
                playSound(catWins >= targetWins ? 'tourney_cat_win' : 'tourney_dog_win');
                setStatus('Tournament Complete', 'idle');
            } else {
                setMatchState('round_ended'); // Round finished! Next click continues tournament with Next Round.
                currentPlayerText.textContent = `🎉 ${winnerSymbol} Wins Round!`;
                addLog(`Round Winner: ${winnerSymbol}. Score: Cat ${catWins} - ${dogWins} Dog`, 'win');
                playSound(gameState.winner === 1 ? 'cat_win' : 'dog_win');
                setStatus('Round Complete', 'idle');

                const bothAI = p1Type.value !== 'Human' && p2Type.value !== 'Human';
                if (autoAdvanceCheck.checked && bothAI) {
                    setTimeout(() => {
                        startNewGame(false);
                    }, 2000);
                }
            }
            btnSuggest.disabled = true;
        } else if (gameState.is_draw) {
            setMatchState('round_ended');
            currentPlayerText.textContent = '🤝 Game Draw!';
            addLog('Round ended in a draw.', 'sys');
            setStatus('Draw', 'idle');
            btnSuggest.disabled = true;

            const bothAI = p1Type.value !== 'Human' && p2Type.value !== 'Human';
            if (autoAdvanceCheck.checked && bothAI) {
                setTimeout(() => {
                    startNewGame(false);
                }, 2000);
            }
        } else {
            currentPlayerText.textContent = isCatTurn ? 'Cat 🐱' : 'Dog 🐶';
            btnSuggest.disabled = false;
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

    // Dynamic Main Action Button Click
    btnMainAction.addEventListener('click', () => {
        if (matchState === 'playing') {
            isPaused = true;
            if (aiStepTimeout) clearTimeout(aiStepTimeout);
            setMatchState('paused');
            setStatus('Paused', 'paused');
            addLog('Match paused.', 'sys');
        } else if (matchState === 'paused') {
            isPaused = false;
            setMatchState('playing');
            setStatus('Resumed', 'idle');
            addLog('Match resumed.', 'sys');
            checkAndScheduleAITurn();
        } else if (matchState === 'round_ended') {
            // Start NEXT MATCH in ongoing tournament (preserving scores!)
            startNewGame(false);
        } else {
            // Start NEW TOURNAMENT (resetting scores to 0-0!)
            startNewGame(true);
        }
    });

    // Reset Tournament Score Icon Button (🔄)
    btnResetTourney.addEventListener('click', () => {
        if (aiStepTimeout) clearTimeout(aiStepTimeout);
        isProcessing = false;
        isPaused = false;
        catWins = 0;
        dogWins = 0;
        catWinsCount.textContent = '0';
        dogWinsCount.textContent = '0';
        gameState = null;
        currentSessionId = null;
        setMatchState('idle');
        renderInitialBoard();
        addLog('Tournament score reset to 0–0. Configure & press Start.', 'sys');
        setStatus('Ready — configure players & press Start', 'idle');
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

    // Export Log Button
    btnExportLog.addEventListener('click', () => {
        const entries = logContainer.querySelectorAll('.log-entry');
        const now = new Date();
        const dateStr = now.toISOString().slice(0, 16).replace('T', ' ');
        let text = `[Cats vs Dogs Log Export - ${dateStr}]\n`;
        text += '='.repeat(48) + '\n';
        entries.forEach(el => {
            const type = [...el.classList].find(c => c !== 'log-entry') || 'log';
            text += `[${type.padEnd(8)}] ${el.textContent.trim()}\n`;
        });
        const blob = new Blob([text], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `catdogs_log_${now.toISOString().slice(0,10)}.txt`;
        a.click();
        URL.revokeObjectURL(url);
        addLog('Log exported to .txt file.', 'sys');
    });

    // Mobile: Config Panel Toggle
    btnToggleConfig.addEventListener('click', () => {
        const isOpen = configCollapsible.classList.toggle('open');
        btnToggleConfig.setAttribute('aria-expanded', isOpen);
        btnToggleConfig.textContent = isOpen ? '⚙️ Settings ▲' : '⚙️ Settings ▼';
        btnToggleConfig.classList.toggle('open', isOpen);
    });

    // Mobile: Log Panel Toggle
    btnToggleLog.addEventListener('click', () => {
        const isOpen = logCollapsible.classList.toggle('open');
        btnToggleLog.setAttribute('aria-expanded', isOpen);
        btnToggleLog.textContent = isOpen ? '▲ Hide Log' : '▼ Show Log';
        btnToggleLog.classList.toggle('open', isOpen);
    });

    // Show empty board on load; update when variant changes
    variantSelect.addEventListener('change', renderInitialBoard);
    renderInitialBoard();
    setStatus('Ready — configure players & press Start', 'idle');
});
