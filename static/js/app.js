// Multi-Language i18n Translations Dictionary
const TRANSLATIONS = {
    en: {
        subtitle: "Tic-Tac-Toe AI Platform",
        btnHelp: "Help",
        titleConfig: "⚙️ Configuration",
        titleRules: "🏆 Rules",
        labelVariant: "Board Variant",
        labelTournament: "Tournament Target",
        labelFirstMove: "First Move",
        labelBalancing: "Balancing (Pie Rules)",
        labelWalls: "Bone Walls 🦴",
        labelAutoAdvance: "⚡ Auto-Advance Rounds",
        labelHintMode: "Hint Mode",
        labelP1Type: "Agent Type",
        labelP2Type: "Agent Type",
        btnStart: "Start",
        btnNextRound: "Next Round",
        btnPause: "Pause",
        btnContinue: "Resume",
        btnReset: "Apply",
        btnApply: "Apply",
        catName: "Cat",
        dogName: "Dog",
        catWinsToast: "🎉 Cat Wins!",
        dogWinsToast: "🎉 Dog Wins!",
        catChampToast: "🏆 Cat Champ!",
        dogChampToast: "🏆 Dog Champ!",
        drawToast: "🤝 Draw!",
        dockSettings: "Settings",
        dockLog: "Log",
        turnPrefix: "Turn:",
        titleLog: "📊 Real-Time Log",
        labelLatency: "Latency",
        labelFallback: "Fallback",
        quickStartPrompt: "Start Match Here",
        quickNextRoundPrompt: "Next Round Here",
        swapToast: "🔄 Roles Swapped!",
        aiKeptToast: "🐾 AI Kept Role",
        winRulePrefix: "🎯 Win:",
        depthTiers: {
            1: "1 (Instant ⚡)",
            2: "2 (Casual ☕)",
            3: "3 (Smart 🧠)",
            4: "4 (Default 🎯)",
            5: "5 (Deep 🔍 ~0.1s)",
            6: "6 (Expert 👑 ~0.5s)",
            7: "7 (Master 🌹 ~3s)",
            8: "8 (Extreme 🔥 ~25s)",
            9: "9 (Grandmaster ⚠️ min!)"
        },
        rulesPresets: {
            easy: "Easy",
            medium: "Medium",
            advanced: "Advanced",
            profi: "Profi",
            custom: "Custom"
        },
        piePrompts: {
            pie_move1: "🥧 <strong>Pie Rule:</strong> Opening stone placed. Swap marks or continue?",
            big_pie_move2: "🥧 <strong>Big Pie Rule:</strong> 2 stones placed. Swap all marks (🐱↔🐶) or keep?",
            grand_pie_move1: "🥧 <strong>Grand Pie Rule:</strong> Move 1 placed. Swap immediately or place Move 2?",
            grand_pie_move2: "🥧 <strong>Grand Pie Rule:</strong> Move 2 placed. Swap all marks (🐱↔🐶) or place Move 3?"
        },
        btnPieSwap: "Swap Move",
        btnPieKeep: "Keep Role",
        firstMoveOptions: {
            loser_alt: "Loser Starts (Alt on Draw)",
            cat: "Cats (Player 1)",
            dog: "Dogs (Player 2)",
            alternate: "Alternate Rounds",
            random: "Random (50/50)"
        },
        balancingOptions: {
            none: "No Pie Rule (Default)",
            pie: "Pie Rule (1-Move Swap)",
            big_pie: "Big Pie Rule (2-Move Swap)",
            grand_pie: "Grand Pie Rule (Gomoku Swap2)"
        },
        wallsOptions: {
            none: "0 Walls (Default)",
            "3_random": "3 Random Walls",
            "5_random": "5 Random Walls",
            "7_random": "7 Random Walls"
        },
        confirmModal: {
            title: "⚠️ Change Rules Mid-Game?",
            msg: "A game is in progress, so these rules cannot change the current board. What would you like to do?",
            applyReset: "🔄 Restart Now (0–0)",
            applyContinue: "⏭️ Queue for Next Round",
            cancel: "❌ Cancel"
        },
        modalTitle: "📖 Cats vs Dogs Game & Interface Guide",
        modalBody: `
            <h3>🎮 Game Rules & Tournaments</h3>
            <ul>
                <li><strong>15x3 Grid Variant</strong>: Connect 4 tokens vertically, or 3 tokens horizontally/diagonally to win.</li>
                <li><strong>12x4 Grid Variant</strong>: Connect 4 tokens in any direction (horizontal, vertical, diagonal) to win.</li>
                <li><strong>Tournament Mode</strong>: Play best-of rounds (1, 3, 5, 7, 11 wins) to determine the overall Champion!</li>
            </ul>
            <h3>⚖️ First Move &amp; Pie Rules (Loser Starts)</h3>
            <ul>
                <li><strong>Presets</strong>: Quick-select presets: <em>Easy</em> (Loser Starts + 0 Walls + No Pie), <em>Medium</em> (Loser Starts + 0 Walls + Pie), <em>Advanced</em> (Loser Starts + 5 Walls + Pie), or <em>Profi</em> (Loser Starts + 5 Walls + Grand Pie).</li>
                <li><strong>Loser Starts (Alt on Draw)</strong>: Round 1 starts with Cat. Subsequent rounds are started by the previous round's loser (alternates on draw).</li>
                <li><strong>Pie Rule (1-Move Swap)</strong>: Opener places Move 1. Opponent can choose to <em>Swap</em> (take opening stone) or play Move 2.</li>
                <li><strong>Big Pie Rule (2-Move Swap)</strong>: Opener places Move 1, Opponent places Move 2. Opponent can then choose to <em>Swap all marks</em> (🐱↔🐶) or keep playing.</li>
                <li><strong>Grand Pie Rule (Gomoku Swap2)</strong>: Opener places Move 1. Opponent can Swap immediately OR place Move 2. If Opponent places Move 2, Opener can Swap all marks (🐱↔🐶) on Move 3 or play normally.</li>
            </ul>
            <h3>🦴 3D Bone Walls &amp; Geometry</h3>
            <ul>
                <li><strong>Straight Lines</strong>: A single bone wall between two adjacent cells blocks horizontal and vertical winning lines.</li>
                <li><strong>Diagonal Streaks</strong>: A diagonal line is <strong>only blocked</strong> if two or more bones meet at that shared corner vertex (a walled corner junction).</li>
                <li><strong>Random Bone Walls</strong>: Strategic terrain obstacles (3, 5, or 7 walls) placed randomly to partition the board and challenge pattern recognition!</li>
            </ul>
            <h3>🤖 AI Competitors</h3>
            <ul>
                <li><strong>Server AI (Minimax)</strong>: Mathematical search tree with alpha-beta pruning. Higher depth = stronger play.</li>
                <li><strong>Server AI (MCTS)</strong>: Monte Carlo Tree Search simulating thousands of random game rollouts.</li>
                <li><strong>OpenRouter LLM</strong>: Cloud AI models evaluating positional strategy via text reasoning.</li>
            </ul>
            <h3>💡 Controls &amp; Quick Play</h3>
            <ul>
                <li><strong>Quick-Start on Idle Board</strong>: Click any tile before starting or double-click to start immediately!</li>
                <li><strong>Double-Click to Advance</strong>: After a round ends, double-click any tile to launch the next round instantly.</li>
                <li><strong>Restart Button (🔄)</strong>: Located in the Rules header to reset scores to 0–0 and apply rules.</li>
            </ul>
            <h3>📧 Contact</h3>
            <p>Found a bug or have a suggestion? Email: <a href="mailto:valacuhi@gmail.com" style="color:var(--primary)">valacuhi@gmail.com</a></p>
        `
    },
    be: {
        subtitle: "Крыжыкі-Нулікі са Штучнікам",
        btnHelp: "Дапамога",
        titleConfig: "⚙️ Канфігурацыя",
        titleRules: "🏆 Правілы",
        labelVariant: "Варыянт дошкі",
        labelTournament: "Колькасць Раўндаў",
        labelFirstMove: "Першы ход",
        labelBalancing: "Баланс (Правіла пірага)",
        labelWalls: "Косткі-Сцены 🦴",
        labelAutoAdvance: "⚡ Аўта-Пераход Раундаў",
        labelHintMode: "Рэжым Падказак",
        labelP1Type: "Тып Гульца 1",
        labelP2Type: "Тып Гульца 2",
        btnStart: "Старт",
        btnNextRound: "Наступны Раунд",
        btnPause: "Паўза",
        btnContinue: "Працягнуць",
        btnReset: "Прымяніць",
        btnApply: "Прымяніць",
        catName: "Кот",
        dogName: "Сабака",
        catWinsToast: "🎉 Кот перамог!",
        dogWinsToast: "🎉 Сабака перамог!",
        catChampToast: "🏆 Кот Чэмпіён!",
        dogChampToast: "🏆 Сабака Чэмпіён!",
        drawToast: "🤝 Нічыя!",
        dockSettings: "Налады",
        dockLog: "Журнал",
        turnPrefix: "Ход:",
        titleLog: "📊 Журнал Падзей",
        labelLatency: "Затрымка",
        labelFallback: "Рэзерв",
        quickStartPrompt: "Пачаць партыю тут",
        quickNextRoundPrompt: "Наступны раунд тут",
        swapToast: "🔄 Ролі памяняліся!",
        aiKeptToast: "🐾 ШІ захаваў ролю",
        winRulePrefix: "🎯 Мэта:",
        depthTiers: {
            1: "1 (Вельмі лёгкі 😊)",
            2: "2 (Лёгкі 🟢)",
            3: "3 (Збалансаваны ⚡)",
            4: "4 (Па змаўчанні 🎯)",
            5: "5 (Складаны 🧠)",
            6: "6 (Цяжкі 🌸)",
            7: "7 (Майстар 🌹 ~3с)",
            8: "8 (Экстрым 🔥 ~25с)",
            9: "9 (Гросмайстар ⚠️ хв!)"
        },
        rulesPresets: {
            easy: "Лёгка",
            medium: "Сярэдне",
            advanced: "Цяжка",
            profi: "Профі",
            custom: "Сваё"
        },
        piePrompts: {
            pie_move1: "🥧 <strong>Правіла пірага:</strong> Зроблены першы ход. Пераняць ці працягнуць?",
            big_pie_move2: "🥧 <strong>Вялікі пірог:</strong> Зроблена 2 хады. Памяняць усе меткі (🐱↔🐶) ці застацца?",
            grand_pie_move1: "🥧 <strong>Гранд-пірог:</strong> Зроблены ход 1. Пераняць зараз ці зрабіць ход 2?",
            grand_pie_move2: "🥧 <strong>Гранд-пірог:</strong> Зроблены ход 2. Памяняць усе меткі (🐱↔🐶) ці зрабіць ход 3?"
        },
        btnPieSwap: "Пераняць ход",
        btnPieKeep: "Захаваць ролю",
        firstMoveOptions: {
            loser_alt: "Хто прайграў (чаргаванне пры нічыёй)",
            cat: "Каты (Гулец 1)",
            dog: "Сабакі (Гулец 2)",
            alternate: "Па чарзе",
            random: "Выпадкова (50/50)"
        },
        balancingOptions: {
            none: "Без правіла пірага (Звычайна)",
            pie: "Правіла пірага (1-ход)",
            big_pie: "Вялікі пірог (2-ходы)",
            grand_pie: "Гранд-пірог (Gomoku Swap2)"
        },
        wallsOptions: {
            none: "0 сцен (па змаўчанні)",
            "3_random": "3 выпадковыя сцены",
            "5_random": "5 выпадковых сцен",
            "7_random": "7 выпадковых сцен"
        },
        confirmModal: {
            title: "⚠️ Змяніць правілы падчас гульні?",
            msg: "Гульня ідзе, таму новыя правілы не зменяць бягучую дошку. Што зрабіць?",
            applyReset: "🔄 Перазапуск зараз (0–0)",
            applyContinue: "⏭️ У чаргу на наступны раўнд",
            cancel: "❌ Адмена"
        },
        modalTitle: "📖 Інструкцыя і Правілы Cats vs Dogs",
        modalBody: `<h3>🎮 Правілы Гульні</h3><p>Глядзіце арыгінальнае кіраўніцтва на англійскай мове.</p>`
    },
    pl: {
        subtitle: "Kółko i Krzyżyk ze Sztucznikiem",
        btnHelp: "Pomoc",
        titleConfig: "⚙️ Konfiguracja",
        titleRules: "🏆 Zasady",
        labelVariant: "Wariant Planszy",
        labelTournament: "Cel Turnieju",
        labelFirstMove: "Pierwszy ruch",
        labelBalancing: "Balans (Zasada ciasta)",
        labelWalls: "Ściany-Kości 🦴",
        labelAutoAdvance: "⚡ Auto-Awanse Rund",
        labelHintMode: "Tryb Podpowiedzi",
        labelP1Type: "Typ Gracza 1",
        labelP2Type: "Typ Gracza 2",
        btnStart: "Start",
        btnNextRound: "Następna Runda",
        btnPause: "Pauza",
        btnContinue: "Wznów",
        btnReset: "Zastosuj",
        btnApply: "Zastosuj",
        catName: "Kot",
        dogName: "Pies",
        catWinsToast: "🎉 Kot wygrywa!",
        dogWinsToast: "🎉 Pies wygrywa!",
        catChampToast: "🏆 Kot Mistrz!",
        dogChampToast: "🏆 Pies Mistrz!",
        drawToast: "🤝 Remis!",
        dockSettings: "Ustawienia",
        dockLog: "Dziennik",
        turnPrefix: "Ruch:",
        titleLog: "📊 Dziennik Zdarzeń",
        labelLatency: "Opóźnienie",
        labelFallback: "Tryb Awaryjny",
        quickStartPrompt: "Rozpocznij mecz tutaj",
        quickNextRoundPrompt: "Następna runda tutaj",
        swapToast: "🔄 Zamiana ról!",
        aiKeptToast: "🐾 AI zachowało rolę",
        winRulePrefix: "🎯 Cel:",
        depthTiers: {
            1: "1 (Bardzo łatwy 😊)",
            2: "2 (Łatwy 🟢)",
            3: "3 (Zrównoważony ⚡)",
            4: "4 (Domyślny 🎯)",
            5: "5 (Wymagający 🧠)",
            6: "6 (Trudny 🌸)",
            7: "7 (Mistrz 🌹 ~3s)",
            8: "8 (Ekstremalny 🔥 ~25s)",
            9: "9 (Arcymistrz ⚠️ min!)"
        },
        rulesPresets: {
            easy: "Łatwy",
            medium: "Średni",
            advanced: "Zaawansowany",
            profi: "Profesjonalny",
            custom: "Własny"
        },
        piePrompts: {
            pie_move1: "🥧 <strong>Zasada Ciasta:</strong> Wykonano ruch 1. Zamienić znaki czy kontynuować?",
            big_pie_move2: "🥧 <strong>Duże Ciasto:</strong> Wykonano 2 ruchy. Zamienić wszystkie znaki (🐱↔🐶)?",
            grand_pie_move1: "🥧 <strong>Grand Ciasto:</strong> Ruch 1 postawiony. Zamiana natychmiast czy Ruch 2?",
            grand_pie_move2: "🥧 <strong>Grand Ciasto:</strong> Ruch 2 postawiony. Zamienić wszystkie znaki (🐱↔🐶) czy Ruch 3?"
        },
        btnPieSwap: "Zamień ruch",
        btnPieKeep: "Zatrzymaj rolę",
        firstMoveOptions: {
            loser_alt: "Przegrany zaczyna (naprzemiennie)",
            cat: "Koty (Gracz 1)",
            dog: "Psy (Gracz 2)",
            alternate: "Naprzemienne rundy",
            random: "Losowo (50/50)"
        },
        balancingOptions: {
            none: "Bez zasady ciasta (Domyślnie)",
            pie: "Zasada ciasta (1 ruch)",
            big_pie: "Wielkie ciasto (2 ruchy)",
            grand_pie: "Grand ciasto (Gomoku Swap2)"
        },
        wallsOptions: {
            none: "0 ścian (domyślnie)",
            "3_random": "3 losowe ściany",
            "5_random": "5 losowych ścian",
            "7_random": "7 losowych ścian"
        },
        confirmModal: {
            title: "⚠️ Zmienić zasady w trakcie gry?",
            msg: "Gra trwa, więc nowe zasady nie zmienią obecnej planszy. Co zrobić?",
            applyReset: "🔄 Restart teraz (0–0)",
            applyContinue: "⏭️ Na następną rundę",
            cancel: "❌ Anuluj"
        },
        modalTitle: "📖 Zasady i Instrukcja Cats vs Dogs",
        modalBody: `<h3>🎮 Zasady Turnieju</h3><p>Pełny opis dostępny w wersji angielskiej.</p>`
    },
    de: {
        subtitle: "KI Tic-Tac-Toe Plattform",
        btnHelp: "Hilfe",
        titleConfig: "⚙️ Konfiguration",
        titleRules: "🏆 Regeln",
        labelVariant: "Spielfeld-Variante",
        labelTournament: "Turnierziel",
        labelFirstMove: "Erster Zug",
        labelBalancing: "Balance (Kuchenregel)",
        labelWalls: "Knochen-Wände 🦴",
        labelAutoAdvance: "⚡ Auto-Rundenwechsel",
        labelHintMode: "Hinweis-Modus",
        labelP1Type: "Spieler 1 Typ",
        labelP2Type: "Spieler 2 Typ",
        btnStart: "Start",
        btnNextRound: "Nächste Runde",
        btnPause: "Pause",
        btnContinue: "Fortsetzen",
        btnReset: "Anwenden",
        btnApply: "Anwenden",
        catName: "Katze",
        dogName: "Hund",
        catWinsToast: "🎉 Katze siegt!",
        dogWinsToast: "🎉 Hund siegt!",
        catChampToast: "🏆 Katze Meister!",
        dogChampToast: "🏆 Hund Meister!",
        drawToast: "🤝 Unentschieden!",
        dockSettings: "Optionen",
        dockLog: "Protokoll",
        turnPrefix: "Zug:",
        titleLog: "📊 Echtzeit-Protokoll",
        labelLatency: "Latenz",
        labelFallback: "Fallback",
        quickStartPrompt: "Hier Match starten",
        quickNextRoundPrompt: "Hier nächste Runde",
        swapToast: "🔄 Rollen getauscht!",
        aiKeptToast: "🐾 KI behält Rolle",
        winRulePrefix: "🎯 Ziel:",
        depthTiers: {
            1: "1 (Sehr einfach 😊)",
            2: "2 (Einfach 🟢)",
            3: "3 (Ausgewogen ⚡)",
            4: "4 (Standard 🎯)",
            5: "5 (Anspruchsvoll 🧠)",
            6: "6 (Schwer 🌸)",
            7: "7 (Meister 🌹 ~3s)",
            8: "8 (Extrem 🔥 ~25s)",
            9: "9 (Großmeister ⚠️ Min!)"
        },
        rulesPresets: {
            easy: "Einfach",
            medium: "Mittel",
            advanced: "Fortgeschritten",
            profi: "Profi",
            custom: "Benutzerdefiniert"
        },
        piePrompts: {
            pie_move1: "🥧 <strong>Kuchenregel:</strong> Zug 1 gesetzt. Tauschen oder weiterspielen?",
            big_pie_move2: "🥧 <strong>Großer Kuchen:</strong> 2 Steine gesetzt. Alle Steine tauschen (🐱↔🐶)?",
            grand_pie_move1: "🥧 <strong>Grand Kuchen:</strong> Zug 1 gesetzt. Sofort tauschen oder Zug 2?",
            grand_pie_move2: "🥧 <strong>Grand Kuchen:</strong> Zug 2 gesetzt. Alle Steine tauschen (🐱↔🐶) oder Zug 3?"
        },
        btnPieSwap: "Zug tauschen",
        btnPieKeep: "Rolle behalten",
        firstMoveOptions: {
            loser_alt: "Verlierer beginnt (Wechsel bei Remis)",
            cat: "Katzen (Spieler 1)",
            dog: "Hunde (Spieler 2)",
            alternate: "Abwechselnde Runden",
            random: "Zufällig (50/50)"
        },
        balancingOptions: {
            none: "Keine Kuchenregel (Standard)",
            pie: "Kuchenregel (1-Zug-Tausch)",
            big_pie: "Großer Kuchen (2-Züge)",
            grand_pie: "Grand Kuchen (Gomoku Swap2)"
        },
        wallsOptions: {
            none: "0 Wände (Standard)",
            "3_random": "3 Zufallswände",
            "5_random": "5 Zufallswände",
            "7_random": "7 Zufallswände"
        },
        confirmModal: {
            title: "⚠️ Regeln mitten im Spiel ändern?",
            msg: "Ein Spiel läuft, daher ändern die neuen Regeln das aktuelle Brett nicht. Was möchten Sie tun?",
            applyReset: "🔄 Jetzt neu starten (0–0)",
            applyContinue: "⏭️ Für nächste Runde vormerken",
            cancel: "❌ Abbrechen"
        },
        modalTitle: "📖 Cats vs Dogs Anleitung & Regeln",
        modalBody: `<h3>🎮 Spielregeln</h3><p>Vollständige Anleitung auf Englisch verfügbar.</p>`
    },
    eo: {
        subtitle: "Ludo-Platformo de AI",
        btnHelp: "Helpo",
        titleConfig: "⚙️ Konfiguro",
        titleRules: "🏆 Reguloj",
        labelVariant: "Tabula Varianto",
        labelTournament: "Turnira Celo",
        labelFirstMove: "Unua Movo",
        labelBalancing: "Ekvilibro (Kuko-Regulo)",
        labelWalls: "Ostaj Muroj 🦴",
        labelAutoAdvance: "⚡ Aŭtomata Vico-Paŝo",
        labelHintMode: "Sugesta Reĝimo",
        labelP1Type: "Ludanto 1 Tipo",
        labelP2Type: "Ludanto 2 Tipo",
        btnStart: "Starti",
        btnNextRound: "Sekva Rundo",
        btnPause: "Paŭzo",
        btnContinue: "Daŭrigi",
        btnReset: "Apliki",
        btnApply: "Apliki",
        catName: "Kato",
        dogName: "Hundo",
        catWinsToast: "🎉 Kato venkas!",
        dogWinsToast: "🎉 Hundo venkas!",
        catChampToast: "🏆 Kato Ĉampiono!",
        dogChampToast: "🏆 Hundo Ĉampiono!",
        drawToast: "🤝 Remiso!",
        dockSettings: "Agordoj",
        dockLog: "Protokolo",
        turnPrefix: "Vico:",
        titleLog: "📊 Viva Protokolo",
        labelLatency: "Latenco",
        labelFallback: "Reprenas",
        quickStartPrompt: "Komenci maĉon ĉi tie",
        quickNextRoundPrompt: "Sekva rundo ĉi tie",
        swapToast: "🔄 Roloj interŝanĝitaj!",
        aiKeptToast: "🐾 AI konservis rolon",
        winRulePrefix: "🎯 Celo:",
        depthTiers: {
            1: "1 (Tre facila 😊)",
            2: "2 (Facila 🟢)",
            3: "3 (Ekvilibra ⚡)",
            4: "4 (Defaŭlta 🎯)",
            5: "5 (Defia 🧠)",
            6: "6 (Malfacila 🌸)",
            7: "7 (Majstro 🌹 ~3s)",
            8: "8 (Ekstrema 🔥 ~25s)",
            9: "9 (Grandmajstro ⚠️ min!)"
        },
        rulesPresets: {
            easy: "Facila",
            medium: "Meza",
            advanced: "Progresinta",
            profi: "Profia",
            custom: "Propra"
        },
        piePrompts: {
            pie_move1: "🥧 <strong>Kuko-Regulo:</strong> Movo 1 farita. Ĉu interŝanĝi aŭ daŭrigi?",
            big_pie_move2: "🥧 <strong>Granda Kuko:</strong> 2 movoj faritaj. Interŝanĝi ĉiujn (🐱↔🐶)?",
            grand_pie_move1: "🥧 <strong>Grand Kuko:</strong> Movo 1 farita. Interŝanĝi tuj aŭ fari Movon 2?",
            grand_pie_move2: "🥧 <strong>Grand Kuko:</strong> Movo 2 farita. Interŝanĝi ĉiujn (🐱↔🐶) aŭ fari Movon 3?"
        },
        btnPieSwap: "Interŝanĝi",
        btnPieKeep: "Gardi rolon",
        firstMoveOptions: {
            loser_alt: "Malgajninto komencas (alterne)",
            cat: "Katoj (Ludanto 1)",
            dog: "Hundoj (Ludanto 2)",
            alternate: "Alternaj rundoj",
            random: "Hazarda (50/50)"
        },
        balancingOptions: {
            none: "Sen kuko-regulo (Defaŭlte)",
            pie: "Kuko-Regulo (1 movo)",
            big_pie: "Granda Kuko (2 movoj)",
            grand_pie: "Grand Kuko (Gomoku Swap2)"
        },
        wallsOptions: {
            none: "0 muroj (defaŭlte)",
            "3_random": "3 hazardaj muroj",
            "5_random": "5 hazardaj muroj",
            "7_random": "7 hazardaj muroj"
        },
        confirmModal: {
            title: "⚠️ Ŝanĝi regulojn dum ludo?",
            msg: "Ludo daŭras, do novaj reguloj ne ŝanĝos la nunan tabulon. Kion fari?",
            applyReset: "🔄 Restarti nun (0–0)",
            applyContinue: "⏭️ Vicigi por sekva raŭndo",
            cancel: "❌ Nuligi"
        },
        modalTitle: "📖 Cats vs Dogs Reguloj kaj Gvidilo",
        modalBody: `<h3>🎮 Reguloj</h3><p>Gvidilo legebla en la angla versio.</p>`
    }
};

document.addEventListener('DOMContentLoaded', () => {
    // Top Bar & Controls
    const langSelect = document.getElementById('lang-select');
    const btnSoundToggle = document.getElementById('btn-sound-toggle');
    const btnThemeToggle = document.getElementById('btn-theme-toggle');
    const btnHelp = document.getElementById('btn-help');
    const statusBadge = document.getElementById('status-badge');

    // Rules Card & Presets
    const variantSelect = document.getElementById('variant-select');
    const tournamentTargetSelect = document.getElementById('tournament-target-select');
    const firstMoveSelect = document.getElementById('first-move-select');
    const balancingSelect = document.getElementById('balancing-select');
    const wallsSelect = document.getElementById('walls-select');
    const rulesPresetSelect = document.getElementById('rules-preset-select');
    const mobileRulesPresetSelect = document.getElementById('mobile-rules-preset-select');
    const btnApplyTourney = document.getElementById('btn-apply-tourney') || document.getElementById('btn-reset-tourney');
    const btnResetTourney = btnApplyTourney;

    // Mobile Brand Click to Reveal Version
    const headerBrand = document.getElementById('header-brand-clickable');
    const versionBadge = document.getElementById('app-version-badge');
    let versionFadeTimeout = null;

    if (headerBrand && versionBadge) {
        headerBrand.addEventListener('click', () => {
            if (window.innerWidth <= 768) {
                versionBadge.classList.add('show-version');
                if (versionFadeTimeout) clearTimeout(versionFadeTimeout);
                versionFadeTimeout = setTimeout(() => {
                    versionBadge.classList.remove('show-version');
                }, 2000);
            }
        });
    }

    // Static JS computed board cell size for mobile stability
    let resizeTimer = null;
    function updateBoardCellSize() {
        if (window.innerWidth <= 768) {
            const availH = window.innerHeight - 150;
            const sizeByHeight = Math.floor(availH / 15.5);
            const sizeByWidth = Math.floor((window.innerWidth - 100) / 3.4);
            const cellSize = Math.max(26, Math.min(36, Math.min(sizeByHeight, sizeByWidth)));
            document.documentElement.style.setProperty('--board-cell-size', `${cellSize}px`);
        } else {
            document.documentElement.style.removeProperty('--board-cell-size');
        }
    }
    function handleWindowResize() {
        updateBoardCellSize();
        if (resizeTimer) clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            if (typeof renderWalls === 'function') {
                renderWalls();
            }
        }, 50);
    }
    updateBoardCellSize();
    window.addEventListener('resize', handleWindowResize);
    window.addEventListener('orientationchange', handleWindowResize);

    // Floating Side Dock & Bottom Sheet Drawer Handlers
    const btnFloatingAction = document.getElementById('btn-floating-action');
    const btnFloatingSettings = document.getElementById('btn-floating-settings');
    const btnFloatingLog = document.getElementById('btn-floating-log');
    const btnCloseConfigSheet = document.getElementById('btn-close-config-sheet');
    const btnCloseLogSheet = document.getElementById('btn-close-log-sheet');
    const controlPanel = document.querySelector('.control-panel');
    const logPanel = document.querySelector('.log-panel');
    let sheetBackdrop = document.getElementById('sheet-backdrop');

    if (btnFloatingAction) {
        btnFloatingAction.addEventListener('click', (e) => {
            e.stopPropagation();
            const mainBtn = document.getElementById('btn-main-action');
            if (mainBtn) mainBtn.click();
        });
    }

    if (!sheetBackdrop) {
        sheetBackdrop = document.createElement('div');
        sheetBackdrop.id = 'sheet-backdrop';
        sheetBackdrop.className = 'sheet-backdrop';
        sheetBackdrop.style.display = 'none';
        document.body.appendChild(sheetBackdrop);
    }

    function openMobileSheet(panel) {
        if (!panel) return;
        sheetBackdrop.style.display = 'block';
        panel.classList.add('open-as-sheet');
    }

    function closeMobileSheets() {
        sheetBackdrop.style.display = 'none';
        if (controlPanel) controlPanel.classList.remove('open-as-sheet');
        if (logPanel) logPanel.classList.remove('open-as-sheet');
    }

    if (btnFloatingSettings) btnFloatingSettings.addEventListener('click', () => openMobileSheet(controlPanel));
    if (btnFloatingLog) btnFloatingLog.addEventListener('click', () => openMobileSheet(logPanel));
    if (btnCloseConfigSheet) btnCloseConfigSheet.addEventListener('click', closeMobileSheets);
    if (btnCloseLogSheet) btnCloseLogSheet.addEventListener('click', closeMobileSheets);
    sheetBackdrop.addEventListener('click', closeMobileSheets);

    // Tap-to-Dismiss Victory Popup Overlay
    const victoryPopupOverlay = document.getElementById('victory-popup-overlay');
    const victoryPopupEmoji = document.getElementById('victory-popup-emoji');
    const victoryPopupTitle = document.getElementById('victory-popup-title');

    function showVictoryPopup(emoji, title) {
        if (!victoryPopupOverlay) return;
        if (victoryPopupEmoji) victoryPopupEmoji.textContent = emoji;
        if (victoryPopupTitle) victoryPopupTitle.textContent = title;
        victoryPopupOverlay.classList.add('show-popup');
    }

    function hideVictoryPopup() {
        if (victoryPopupOverlay) {
            victoryPopupOverlay.classList.remove('show-popup');
        }
    }

    if (victoryPopupOverlay) {
        victoryPopupOverlay.addEventListener('click', hideVictoryPopup);
    }
    document.addEventListener('click', (e) => {
        if (victoryPopupOverlay && victoryPopupOverlay.classList.contains('show-popup')) {
            hideVictoryPopup();
        }
    });

    // Synchronize Mobile Preset Dropdown with Settings Preset Dropdown
    if (mobileRulesPresetSelect && rulesPresetSelect) {
        mobileRulesPresetSelect.addEventListener('change', (e) => {
            rulesPresetSelect.value = e.target.value;
            rulesPresetSelect.dispatchEvent(new Event('change'));
        });
        rulesPresetSelect.addEventListener('change', (e) => {
            mobileRulesPresetSelect.value = e.target.value;
        });
    }

    // Pie Banner & Chips
    const pieRuleBanner = document.getElementById('pie-rule-banner');
    const btnPieSwap = document.getElementById('btn-pie-swap');
    const btnPieKeep = document.getElementById('btn-pie-keep');
    const swapToastChip = document.getElementById('swap-toast-chip');
    const quickStartChip = document.getElementById('quick-start-chip');
    const btnQuickStart = document.getElementById('btn-quick-start');

    // Autoplay & Hint
    const autoAdvanceGroup = document.getElementById('auto-advance-group');
    const autoAdvanceCheck = document.getElementById('auto-advance-check');
    const centaurCheck = document.getElementById('centaur-check');
    const btnSuggest = document.getElementById('btn-suggest');

    // Player 1 Config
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
    const p1ModelGroup = document.getElementById('p1-model-group');
    const p1CustomModelInput = document.getElementById('p1-custom-model-input');
    const p1TempSlider = document.getElementById('p1-temp-slider');
    const p1TempVal = document.getElementById('p1-temp-val');
    const p1TimeoutInput = document.getElementById('p1-timeout-input');
    const p1FallbackCheck = document.getElementById('p1-fallback-check');
    const p1TypeBadge = document.getElementById('p1-type-badge');

    // Player 2 Config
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
    const p2ModelGroup = document.getElementById('p2-model-group');
    const p2CustomModelInput = document.getElementById('p2-custom-model-input');
    const p2TempSlider = document.getElementById('p2-temp-slider');
    const p2TempVal = document.getElementById('p2-temp-val');
    const p2TimeoutInput = document.getElementById('p2-timeout-input');
    const p2FallbackCheck = document.getElementById('p2-fallback-check');
    const p2TypeBadge = document.getElementById('p2-type-badge');

    // Center Display
    const playerCatCard = document.getElementById('player-cat-card');
    const playerDogCard = document.getElementById('player-dog-card');
    const catWinsCount = document.getElementById('cat-wins-count');
    const dogWinsCount = document.getElementById('dog-wins-count');
    const currentPlayerText = document.getElementById('current-player-text');
    const gridContainer = document.getElementById('grid-container');
    const btnMainAction = document.getElementById('btn-main-action');
    const i18nBtnMain = document.getElementById('i18n-btn-main');

    // Metrics & Logs
    const metricLatency = document.getElementById('metric-latency');
    const metricFallback = document.getElementById('metric-fallback');
    const logContainer = document.getElementById('log-container');
    const btnExportLog = document.getElementById('btn-export-log');

    // Mobile Collapsibles
    const btnToggleConfig = document.getElementById('btn-toggle-config');
    const configCollapsible = document.getElementById('config-collapsible');
    const btnToggleLog = document.getElementById('btn-toggle-log');
    const logCollapsible = document.getElementById('log-collapsible');

    // Modals
    const helpModal = document.getElementById('help-modal');
    const btnCloseModal = document.getElementById('btn-close-modal');
    const confirmModal = document.getElementById('confirm-modal');
    const confirmModalTitle = document.getElementById('confirm-modal-title');
    const confirmModalMsg = document.getElementById('confirm-modal-msg');
    const btnConfirmReset = document.getElementById('btn-confirm-reset');
    const btnConfirmContinue = document.getElementById('btn-confirm-continue');
    const btnConfirmCancel = document.getElementById('btn-confirm-cancel');
    const btnCloseConfirm = document.getElementById('btn-close-confirm');

    // State Variables
    let currentSessionId = null;
    let gameState = null;
    let isProcessing = false;
    let isPaused = false;
    let matchState = 'idle'; // 'idle', 'playing', 'paused', 'round_ended'
    let aiStepTimeout = null;
    let quickStartTimeout = null;
    pendingQuickStartMove = null;

    let catWins = 0;
    let dogWins = 0;
    let targetWins = 3;

    let tournamentRound = 0;
    let lastStarter = 1;
    let lastWinner = 0; // 0 = draw/none, 1 = cat, 2 = dog

    let soundEnabled = localStorage.getItem('catdogs_sound') !== 'false';
    let currentTheme = localStorage.getItem('catdogs_theme') || 'light';
    let currentLang = localStorage.getItem('catdogs_lang') || 'en';

    // Active Settings Cache (for rollback on Cancel)
    let activePresetValue = 'easy';
    let activeFirstMoveValue = 'loser_alt';
    let activeBalancingValue = 'none';
    let activeWallsValue = 'none';
    let activeVariantValue = '15x3';

    // 3-Option Confirmation Modal Handler
    let onModalResetCallback = null;
    let onModalContinueCallback = null;
    let onModalCancelCallback = null;

    function showRulesConfirmModal(title, msg, onReset, onContinue, onCancel) {
        confirmModalTitle.textContent = title;
        confirmModalMsg.textContent = msg;
        onModalResetCallback = onReset;
        onModalContinueCallback = onContinue;
        onModalCancelCallback = onCancel;
        confirmModal.style.display = 'flex';
    }

    function rollbackSelects() {
        if (rulesPresetSelect) rulesPresetSelect.value = activePresetValue;
        if (mobileRulesPresetSelect) mobileRulesPresetSelect.value = activePresetValue;
        if (firstMoveSelect) firstMoveSelect.value = activeFirstMoveValue;
        if (balancingSelect) balancingSelect.value = activeBalancingValue;
        if (wallsSelect) wallsSelect.value = activeWallsValue;
        if (variantSelect) variantSelect.value = activeVariantValue;
        updateRulesSummaryPill();
    }

    function commitActiveSettings() {
        if (rulesPresetSelect) activePresetValue = rulesPresetSelect.value;
        if (mobileRulesPresetSelect) mobileRulesPresetSelect.value = rulesPresetSelect.value;
        if (firstMoveSelect) activeFirstMoveValue = firstMoveSelect.value;
        if (balancingSelect) activeBalancingValue = balancingSelect.value;
        if (wallsSelect) activeWallsValue = wallsSelect.value;
        if (variantSelect) activeVariantValue = variantSelect.value;
    }

    btnConfirmReset.addEventListener('click', () => {
        confirmModal.style.display = 'none';
        commitActiveSettings();
        if (onModalResetCallback) onModalResetCallback();
        onModalResetCallback = null;
        onModalContinueCallback = null;
        onModalCancelCallback = null;
    });

    btnConfirmContinue.addEventListener('click', () => {
        confirmModal.style.display = 'none';
        commitActiveSettings();
        if (onModalContinueCallback) onModalContinueCallback();
        onModalResetCallback = null;
        onModalContinueCallback = null;
        onModalCancelCallback = null;
    });

    btnConfirmCancel.addEventListener('click', () => {
        confirmModal.style.display = 'none';
        rollbackSelects();
        if (onModalCancelCallback) onModalCancelCallback();
        onModalResetCallback = null;
        onModalContinueCallback = null;
        onModalCancelCallback = null;
    });

    btnCloseConfirm.addEventListener('click', () => {
        confirmModal.style.display = 'none';
        rollbackSelects();
        if (onModalCancelCallback) onModalCancelCallback();
        onModalResetCallback = null;
        onModalContinueCallback = null;
        onModalCancelCallback = null;
    });

    // v1.4.2: Rules actually in force on the board currently being played.
    // The dropdowns may differ (queued for next round); the HUD totem shows boardRules.
    let boardRules = null;

    function currentDropdownRules() {
        return {
            variant: variantSelect ? variantSelect.value : '15x3',
            first: firstMoveSelect ? firstMoveSelect.value : 'loser_alt',
            balancing: balancingSelect ? balancingSelect.value : 'none',
            walls: wallsSelect ? wallsSelect.value : 'none'
        };
    }

    function hasQueuedRules() {
        if (matchState === 'idle' || !boardRules) return false;
        if (confirmModal && confirmModal.style.display === 'flex') return false; // decision pending
        const d = currentDropdownRules();
        return d.variant !== boardRules.variant || d.first !== boardRules.first ||
               d.balancing !== boardRules.balancing || d.walls !== boardRules.walls;
    }

    function queueRuleChanges() {
        updateRulesSummaryPill();
        addLog("⏭️ New rules queued — they will apply from the next round (current board unchanged).", "sys");
    }

    // Greyish "soft-lock" look for the 5 structural dropdowns while a game is active
    function updateRulesLockLook() {
        const locked = matchState !== 'idle';
        const card = document.querySelector('.rules-card');
        if (card) card.classList.toggle('rules-locked', locked);
        if (mobileRulesPresetSelect) mobileRulesPresetSelect.classList.toggle('rules-locked', locked);
        [rulesPresetSelect, variantSelect, firstMoveSelect, balancingSelect, wallsSelect].forEach(el => {
            if (el) el.title = locked ? "🔒 Game in progress — changing this offers: Restart / Queue for next round / Cancel" : "";
        });
    }

    // Preset Calculation & Bidirectional Synchronization
    function getPresetForValues(firstMove, balancing, walls) {
        if (firstMove === 'loser_alt' && balancing === 'none' && walls === 'none') return 'easy';
        if (firstMove === 'loser_alt' && balancing === 'pie' && walls === 'none') return 'medium';
        if (firstMove === 'loser_alt' && balancing === 'pie' && walls === '5_random') return 'advanced';
        if (firstMove === 'loser_alt' && balancing === 'grand_pie' && walls === '5_random') return 'profi';
        return 'custom';
    }

    function applyPresetValues(preset) {
        if (preset === 'easy') {
            firstMoveSelect.value = 'loser_alt';
            if (balancingSelect) balancingSelect.value = 'none';
            wallsSelect.value = 'none';
        } else if (preset === 'medium') {
            firstMoveSelect.value = 'loser_alt';
            if (balancingSelect) balancingSelect.value = 'pie';
            wallsSelect.value = 'none';
        } else if (preset === 'advanced') {
            firstMoveSelect.value = 'loser_alt';
            if (balancingSelect) balancingSelect.value = 'pie';
            wallsSelect.value = '5_random';
        } else if (preset === 'profi') {
            firstMoveSelect.value = 'loser_alt';
            if (balancingSelect) balancingSelect.value = 'grand_pie';
            wallsSelect.value = '5_random';
        }
        if (mobileRulesPresetSelect) mobileRulesPresetSelect.value = preset;
    }

    rulesPresetSelect.addEventListener('change', () => {
        const newPreset = rulesPresetSelect.value;
        if (newPreset !== 'custom') {
            applyPresetValues(newPreset);
        }

        if (matchState !== 'idle') {
            const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
            showRulesConfirmModal(
                (dict.confirmModal && dict.confirmModal.title) || "⚠️ Tournament Rules Change",
                (dict.confirmModal && dict.confirmModal.msg) || "Tournament is in progress. How would you like to apply these new settings?",
                () => {
                    performReset();
                    startNewGame(true);
                },
                () => queueRuleChanges(),
                () => rollbackSelects()
            );
        } else {
            commitActiveSettings();
        }
        updateRulesSummaryPill();
    });

    function handleIndividualRuleChange() {
        const currentBalancing = balancingSelect ? balancingSelect.value : 'none';
        const matchingPreset = getPresetForValues(firstMoveSelect.value, currentBalancing, wallsSelect.value);
        rulesPresetSelect.value = matchingPreset;
        if (mobileRulesPresetSelect) mobileRulesPresetSelect.value = matchingPreset;

        if (matchState !== 'idle') {
            const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
            showRulesConfirmModal(
                (dict.confirmModal && dict.confirmModal.title) || "⚠️ Tournament Rules Change",
                (dict.confirmModal && dict.confirmModal.msg) || "Tournament is in progress. How would you like to apply these new settings?",
                () => {
                    performReset();
                    startNewGame(true);
                },
                () => queueRuleChanges(),
                () => rollbackSelects()
            );
        } else {
            commitActiveSettings();
        }
        updateRulesSummaryPill();
    }

    firstMoveSelect.addEventListener('change', handleIndividualRuleChange);
    if (balancingSelect) balancingSelect.addEventListener('change', handleIndividualRuleChange);
    wallsSelect.addEventListener('change', handleIndividualRuleChange);

    variantSelect.addEventListener('change', () => {
        if (matchState !== 'idle') {
            const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
            showRulesConfirmModal(
                (dict.confirmModal && dict.confirmModal.title) || "⚠️ Tournament Rules Change",
                (dict.confirmModal && dict.confirmModal.msg) || "A game is in progress. What would you like to do?",
                () => {
                    performReset();
                    renderInitialBoard();
                    startNewGame(true);
                },
                () => queueRuleChanges(),
                () => rollbackSelects()
            );
        } else {
            commitActiveSettings();
            renderInitialBoard();
        }
        updateRulesSummaryPill();
    });

    // Web Audio Synthesizer Fallback
    let audioCtx = null;
    function getAudioContext() {
        if (!audioCtx) {
            const AudioContext = window.AudioContext || window.webkitAudioContext;
            if (AudioContext) audioCtx = new AudioContext();
        }
        if (audioCtx && audioCtx.state === 'suspended') {
            audioCtx.resume();
        }
        return audioCtx;
    }

    function playSynthBeep(freq = 440, duration = 0.12, type = 'sine') {
        if (!soundEnabled) return;
        try {
            const ctx = getAudioContext();
            if (!ctx) return;
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = type;
            osc.frequency.setValueAtTime(freq, ctx.currentTime);
            gain.gain.setValueAtTime(0.18, ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start();
            osc.stop(ctx.currentTime + duration);
        } catch (e) { }
    }

    function playSound(type) {
        if (!soundEnabled) return;
        try {
            let soundFile = null;
            if (type === 'cat_move') {
                const variants = ['cat_turn_01.mp3', 'cat_turn_02.mp3', 'cat_turn_03.mp3', 'cat_turn_04.mp3', 'cat_turn_06.mp3', 'cat_turn_07.mp3', 'cat_turn_08.mp3', 'cat_turn_09.mp3'];
                soundFile = `audio/${variants[Math.floor(Math.random() * variants.length)]}`;
            } else if (type === 'dog_move') {
                const variants = ['dog_turn_01.mp3', 'dog_turn_02.mp3', 'dog_turn_03.mp3'];
                soundFile = `audio/${variants[Math.floor(Math.random() * variants.length)]}`;
            } else if (type === 'cat_win') {
                soundFile = 'audio/cat_win_round_01.mp3';
            } else if (type === 'dog_win') {
                soundFile = 'audio/dog_win_round_01.mp3';
            } else if (type === 'tourney_cat_win') {
                soundFile = 'audio/cat_win_tournament_01.mp3';
            } else if (type === 'tourney_dog_win') {
                soundFile = 'audio/dog_win_tournament_01.mp3';
            } else if (type === 'swap') {
                playSynthBeep(640, 0.18, 'triangle');
                setTimeout(() => playSynthBeep(880, 0.22, 'sine'), 80);
                return;
            } else if (type === 'wall_placed') {
                playSynthBeep(320, 0.18, 'sawtooth');
                return;
            }

            if (soundFile) {
                const audio = new Audio(soundFile);
                audio.volume = 0.65;
                audio.play().catch(() => {
                    // Fallback to capitalized path if running on legacy mounts
                    const fallbackAudio = new Audio(soundFile.replace('audio/', 'Audio/'));
                    fallbackAudio.volume = 0.65;
                    fallbackAudio.play().catch(() => {
                        if (type === 'cat_move') playSynthBeep(580, 0.12, 'triangle');
                        else if (type === 'dog_move') playSynthBeep(240, 0.12, 'sawtooth');
                        else if (type.includes('win')) playSynthBeep(880, 0.35, 'sine');
                    });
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

    // Status Badge Updater
    function setStatus(text, type = 'idle') {
        statusBadge.textContent = `:8004 • ${text}`;
        statusBadge.className = `status-badge status-${type}`;
    }

    // Language i18n Setup
    function updateLangSelectDisplay() {
        const isMobile = window.innerWidth <= 768;
        const currentVal = langSelect.value || currentLang;
        if (isMobile) {
            langSelect.innerHTML = `
                <option value="en">🇬🇧</option>
                <option value="be">🇧🇾</option>
                <option value="pl">🇵🇱</option>
                <option value="de">🇩🇪</option>
                <option value="eo">🌐</option>
            `;
        } else {
            langSelect.innerHTML = `
                <option value="en">EN 🇬🇧</option>
                <option value="be">BE 🇧🇾</option>
                <option value="pl">PL 🇵🇱</option>
                <option value="de">DE 🇩🇪</option>
                <option value="eo">EO 🌐</option>
            `;
        }
        langSelect.value = currentVal;
    }

    updateLangSelectDisplay();
    window.addEventListener('resize', updateLangSelectDisplay);

    langSelect.addEventListener('change', (e) => {
        currentLang = e.target.value;
        localStorage.setItem('catdogs_lang', currentLang);
        updateLangSelectDisplay();
        applyTranslations();
    });

    // Update Rules Summary HUD "Vertical Glass Totem" (left of the board)
    function updateRulesSummaryPill() {
        const totem = document.getElementById('rules-totem-card');
        if (!totem) return;
        const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
        const header = (dict.winRulePrefix || "🎯 Win:").replace(/:\s*$/, '');
        // Show the rules of the board in play; before a game starts follow the dropdowns.
        const r = (matchState !== 'idle' && boardRules) ? boardRules : currentDropdownRules();
        const is12x4 = r.variant === '12x4';
        const h = is12x4 ? 4 : 3;

        let html = `<div class="totem-sec totem-win"><div class="totem-head">${header}</div>` +
                   `<div class="totem-line">↔️ ${h}</div><div class="totem-line">↗️ ${h}</div><div class="totem-line">↕️ 4</div></div>`;
        const pieNames = { pie: 'Pie', big_pie: 'Big Pie', grand_pie: 'Grand Pie' };
        if (pieNames[r.balancing]) html += `<div class="totem-sec totem-pie">🥧 ${pieNames[r.balancing]}</div>`;
        const wallCount = { '3_random': 3, '5_random': 5, '7_random': 7 }[r.walls];
        if (wallCount) html += `<div class="totem-sec totem-walls">🦴 × ${wallCount}</div>`;
        if (hasQueuedRules()) html += `<div class="totem-sec totem-next" title="New rules are queued for the next round">⏳ Next</div>`;

        if (totem.dataset.html !== html) {
            totem.innerHTML = html;
            totem.dataset.html = html;
        }
        updateRulesLockLook();
    }

    function applyTranslations() {
        const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
        document.getElementById('i18n-subtitle').textContent = dict.subtitle;
        document.getElementById('i18n-btn-help').textContent = dict.btnHelp;
        document.getElementById('i18n-title-config').textContent = dict.titleConfig;
        document.getElementById('i18n-title-rules').textContent = dict.titleRules || "🏆 Rules";
        document.getElementById('i18n-label-variant').textContent = dict.labelVariant;
        document.getElementById('i18n-label-tournament').textContent = dict.labelTournament;
        document.getElementById('i18n-label-first-move').textContent = dict.labelFirstMove || "First Move";
        if (document.getElementById('i18n-label-balancing')) {
            document.getElementById('i18n-label-balancing').textContent = dict.labelBalancing || "Balancing (Pie Rules)";
        }
        document.getElementById('i18n-label-walls').textContent = dict.labelWalls || "Bone Walls 🦴";
        const btnApplySpan = document.getElementById('i18n-btn-apply') || document.getElementById('i18n-btn-reset');
        if (btnApplySpan) btnApplySpan.textContent = dict.btnApply || "Apply";

        const p1NameDisplay = document.getElementById('p1-name-display');
        const p2NameDisplay = document.getElementById('p2-name-display');
        if (p1NameDisplay) p1NameDisplay.textContent = dict.catName || "Cat";
        if (p2NameDisplay) p2NameDisplay.textContent = dict.dogName || "Dog";

        const i18nDockSettings = document.getElementById('i18n-dock-settings');
        const i18nDockLog = document.getElementById('i18n-dock-log');
        if (i18nDockSettings) i18nDockSettings.textContent = dict.dockSettings || "Settings";
        if (i18nDockLog) i18nDockLog.textContent = dict.dockLog || "Log";

        const turnPrefixEl = document.getElementById('i18n-turn-prefix');
        if (turnPrefixEl) turnPrefixEl.textContent = dict.turnPrefix || "Turn:";
        if (!gameState || matchState === 'idle') {
            currentPlayerText.textContent = dict.catName || "Cat";
        } else {
            updateUI();
        }

        if (rulesPresetSelect && dict.rulesPresets) {
            const currentVal = rulesPresetSelect.value;
            rulesPresetSelect.innerHTML = `
                <option value="easy">${dict.rulesPresets.easy}</option>
                <option value="medium">${dict.rulesPresets.medium}</option>
                <option value="advanced">${dict.rulesPresets.advanced}</option>
                <option value="profi">${dict.rulesPresets.profi}</option>
                <option value="custom">${dict.rulesPresets.custom}</option>
            `;
            rulesPresetSelect.value = currentVal;
        }

        if (mobileRulesPresetSelect && dict.rulesPresets) {
            const currentVal = mobileRulesPresetSelect.value || rulesPresetSelect.value;
            mobileRulesPresetSelect.innerHTML = `
                <option value="easy">${dict.rulesPresets.easy}</option>
                <option value="medium">${dict.rulesPresets.medium}</option>
                <option value="advanced">${dict.rulesPresets.advanced}</option>
                <option value="profi">${dict.rulesPresets.profi}</option>
                <option value="custom">${dict.rulesPresets.custom}</option>
            `;
            mobileRulesPresetSelect.value = currentVal;
        }

        if (firstMoveSelect && dict.firstMoveOptions) {
            const currentVal = firstMoveSelect.value;
            firstMoveSelect.innerHTML = `
                <option value="loser_alt">${dict.firstMoveOptions.loser_alt}</option>
                <option value="cat">${dict.firstMoveOptions.cat}</option>
                <option value="dog">${dict.firstMoveOptions.dog}</option>
                <option value="alternate">${dict.firstMoveOptions.alternate}</option>
                <option value="random">${dict.firstMoveOptions.random}</option>
            `;
            firstMoveSelect.value = currentVal;
        }

        if (balancingSelect && dict.balancingOptions) {
            const currentVal = balancingSelect.value;
            balancingSelect.innerHTML = `
                <option value="none">${dict.balancingOptions.none}</option>
                <option value="pie">${dict.balancingOptions.pie}</option>
                <option value="big_pie">${dict.balancingOptions.big_pie}</option>
                <option value="grand_pie">${dict.balancingOptions.grand_pie}</option>
            `;
            balancingSelect.value = currentVal;
        }

        if (wallsSelect && dict.wallsOptions) {
            const currentVal = wallsSelect.value;
            wallsSelect.innerHTML = `
                <option value="none">${dict.wallsOptions.none}</option>
                <option value="3_random">${dict.wallsOptions["3_random"]}</option>
                <option value="5_random">${dict.wallsOptions["5_random"]}</option>
                <option value="7_random">${dict.wallsOptions["7_random"]}</option>
            `;
            wallsSelect.value = currentVal;
        }

        if (document.getElementById('i18n-quick-start')) {
            document.getElementById('i18n-quick-start').textContent = dict.quickStartPrompt || "Start Match Here";
        }
        if (document.getElementById('i18n-btn-pie-swap')) {
            document.getElementById('i18n-btn-pie-swap').textContent = dict.btnPieSwap;
        }
        if (document.getElementById('i18n-btn-pie-keep')) {
            document.getElementById('i18n-btn-pie-keep').textContent = dict.btnPieKeep;
        }

        if (dict.confirmModal) {
            confirmModalTitle.textContent = dict.confirmModal.title;
            btnConfirmReset.textContent = dict.confirmModal.applyReset;
            btnConfirmContinue.textContent = dict.confirmModal.applyContinue;
            btnConfirmCancel.textContent = dict.confirmModal.cancel;
        }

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
        updateMinimaxSliderUI(p1DepthSlider, p1DepthVal);
        updateMinimaxSliderUI(p2DepthSlider, p2DepthVal);
        updateMctsSliderUI(p1MctsSlider, p1MctsVal);
        updateMctsSliderUI(p2MctsSlider, p2MctsVal);
        updateDynamicMainButton();
        updateRulesSummaryPill();
    }

    // Dynamic Action Button State Machine (Clean Single Emojis)
    function setMatchState(state) {
        matchState = state;
        updateDynamicMainButton();
        updateRulesSummaryPill();
    }

    function updateDynamicMainButton() {
        const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
        const btnFloatingAction = document.getElementById('btn-floating-action');

        if (matchState === 'playing') {
            btnMainAction.className = 'btn btn-secondary btn-header-action';
            i18nBtnMain.textContent = `⏸️ ${dict.btnPause}`;
            if (btnFloatingAction) {
                btnFloatingAction.className = 'floating-btn-action btn-action-pause';
                btnFloatingAction.innerHTML = `⏸️ <span id="i18n-floating-action">${dict.btnPause}</span>`;
            }
        } else if (matchState === 'paused') {
            btnMainAction.className = 'btn btn-primary btn-header-action';
            i18nBtnMain.textContent = `▶️ ${dict.btnContinue}`;
            if (btnFloatingAction) {
                btnFloatingAction.className = 'floating-btn-action';
                btnFloatingAction.innerHTML = `▶️ <span id="i18n-floating-action">${dict.btnContinue}</span>`;
            }
        } else if (matchState === 'round_ended') {
            btnMainAction.className = 'btn btn-primary btn-header-action';
            i18nBtnMain.textContent = `▶️ ${dict.btnNextRound}`;
            if (btnFloatingAction) {
                btnFloatingAction.className = 'floating-btn-action btn-action-next';
                const twoLineNext = dict.btnNextRound.includes(' ') ? dict.btnNextRound.replace(' ', '<br>') : dict.btnNextRound;
                btnFloatingAction.innerHTML = `▶️ <span id="i18n-floating-action">${twoLineNext}</span>`;
            }
        } else {
            btnMainAction.className = 'btn btn-primary btn-header-action';
            i18nBtnMain.textContent = `🎮 ${dict.btnStart}`;
            if (btnFloatingAction) {
                btnFloatingAction.className = 'floating-btn-action';
                btnFloatingAction.innerHTML = `🎮 <span id="i18n-floating-action">${dict.btnStart}</span>`;
            }
        }
    }

    // Modal Events
    btnHelp.addEventListener('click', () => helpModal.style.display = 'flex');
    btnCloseModal.addEventListener('click', () => helpModal.style.display = 'none');
    helpModal.addEventListener('click', (e) => {
        if (e.target === helpModal) helpModal.style.display = 'none';
    });

    function updateMinimaxSliderUI(slider, valEl) {
        if (!slider || !valEl) return;
        const d = parseInt(slider.value, 10);
        const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
        const tierText = (dict.depthTiers && dict.depthTiers[d]) || `${d}`;
        valEl.textContent = tierText;
        valEl.className = 'slider-val depth-tier-badge';
        
        if (d <= 2) {
            valEl.classList.add('tier-green');
            slider.style.accentColor = '#10b981';
        } else if (d <= 5) {
            valEl.classList.add('tier-indigo');
            slider.style.accentColor = '#6366f1';
        } else if (d <= 7) {
            valEl.classList.add('tier-rose');
            slider.style.accentColor = '#ec4899';
        } else {
            valEl.classList.add('tier-red');
            slider.style.accentColor = '#ef4444';
        }
    }

    // v1.4.2: 9-tier MCTS gradation (slider = tier, backend receives simulation count)
    const MCTS_TIER_SIMS = { 1: 100, 2: 250, 3: 500, 4: 1000, 5: 1500, 6: 2500, 7: 4000, 8: 6000, 9: 10000 };
    const MCTS_TIER_ETA = { 5: '~0.3s', 6: '~0.4s', 7: '~0.7s', 8: '~1s', 9: '~2s' };

    function mctsSims(slider) {
        return MCTS_TIER_SIMS[parseInt(slider.value, 10)] || 1000;
    }

    function updateMctsSliderUI(slider, valEl) {
        if (!slider || !valEl) return;
        const d = parseInt(slider.value, 10);
        const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
        const m = ((dict.depthTiers && dict.depthTiers[d]) || '').match(/\(([^)]*)\)/);
        let name = m ? m[1].replace(/\s*~\S+/, '').replace(/\s*min!/, '').trim() : '';
        const eta = MCTS_TIER_ETA[d] ? ` ${MCTS_TIER_ETA[d]}` : '';
        valEl.textContent = `${MCTS_TIER_SIMS[d]} (${name}${eta})`;
        valEl.className = 'slider-val depth-tier-badge';
        if (d <= 2) { valEl.classList.add('tier-green'); slider.style.accentColor = '#10b981'; }
        else if (d <= 5) { valEl.classList.add('tier-indigo'); slider.style.accentColor = '#6366f1'; }
        else if (d <= 7) { valEl.classList.add('tier-rose'); slider.style.accentColor = '#ec4899'; }
        else { valEl.classList.add('tier-red'); slider.style.accentColor = '#ef4444'; }
    }

    // Sliders & Input Synchronization
    p1DepthSlider.addEventListener('input', () => updateMinimaxSliderUI(p1DepthSlider, p1DepthVal));
    p1MctsSlider.addEventListener('input', () => updateMctsSliderUI(p1MctsSlider, p1MctsVal));
    p1TempSlider.addEventListener('input', (e) => p1TempVal.textContent = e.target.value);

    p2DepthSlider.addEventListener('input', () => updateMinimaxSliderUI(p2DepthSlider, p2DepthVal));
    p2MctsSlider.addEventListener('input', () => updateMctsSliderUI(p2MctsSlider, p2MctsVal));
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
        el.addEventListener('change', () => {
            updateAllControls();
            if (currentSessionId && matchState !== 'idle') {
                syncOpponentSettingsLive();
            }
        });
    });
    updateAllControls();

    function describePlayerLive(n) {
        const type = (n === 1 ? p1Type : p2Type).value;
        const algo = (n === 1 ? p1Algo : p2Algo).value;
        const name = n === 1 ? 'Cat' : 'Dog';
        if (type === 'Human') return `${name} -> Human`;
        if (type === 'OpenRouter') {
            const sel = (n === 1 ? p1ModelSelect : p2ModelSelect).value;
            const custom = (n === 1 ? p1CustomModelInput : p2CustomModelInput).value.trim();
            const d = (n === 1 ? p1DepthSlider : p2DepthSlider).value;
            return `${name} -> LLM ${sel === 'custom' ? (custom || 'custom') : sel} (fallback d=${d})`;
        }
        if (algo === 'MCTS') return `${name} -> MCTS (${mctsSims(n === 1 ? p1MctsSlider : p2MctsSlider)} sims)`;
        return `${name} -> Minimax (d=${(n === 1 ? p1DepthSlider : p2DepthSlider).value})`;
    }

    // v1.4.2: every AI control (sliders, inputs, checkboxes) hot-syncs to the live session
    [p1DepthSlider, p2DepthSlider, p1MctsSlider, p2MctsSlider, p1TempSlider, p2TempSlider,
     p1TimeoutInput, p2TimeoutInput, p1FallbackCheck, p2FallbackCheck,
     p1CustomModelInput, p2CustomModelInput].forEach(el => {
        if (!el) return;
        el.addEventListener('change', () => {
            if (currentSessionId && matchState !== 'idle') syncOpponentSettingsLive();
        });
    });

    // Live Hot-Sync for Opponents
    async function syncOpponentSettingsLive() {
        if (!currentSessionId) return;
        try {
            await fetch('api/game/update-opponents', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    session_id: currentSessionId,
                    player1_type: p1Type.value,
                    player1_algorithm: p1Algo.value,
                    player1_minimax_depth: parseInt(p1DepthSlider.value, 10),
                    player1_mcts_simulations: mctsSims(p1MctsSlider),
                    player1_openrouter_model: p1ModelSelect.value,
                    player1_custom_model: p1CustomModelInput.value.trim(),
                    player1_temperature: parseFloat(p1TempSlider.value),
                    player1_fallback_enabled: p1FallbackCheck.checked,
                    player1_timeout: parseInt(p1TimeoutInput.value, 10) || 12,

                    player2_type: p2Type.value,
                    player2_algorithm: p2Algo.value,
                    player2_minimax_depth: parseInt(p2DepthSlider.value, 10),
                    player2_mcts_simulations: mctsSims(p2MctsSlider),
                    player2_openrouter_model: p2ModelSelect.value,
                    player2_custom_model: p2CustomModelInput.value.trim(),
                    player2_temperature: parseFloat(p2TempSlider.value),
                    player2_fallback_enabled: p2FallbackCheck.checked,
                    player2_timeout: parseInt(p2TimeoutInput.value, 10) || 12
                })
            });
            addLog(`Opponent settings updated live: ${describePlayerLive(1)} | ${describePlayerLive(2)}`, "sys");
        } catch (e) { }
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

    // Calculate Starting Player for Round
    function calculateStartingPlayer(isNewTournament) {
        const mode = firstMoveSelect ? firstMoveSelect.value : 'loser_alt';
        if (isNewTournament || tournamentRound === 0) {
            tournamentRound = 1;
            lastWinner = 0;
            if (mode === 'dog') return 2;
            if (mode === 'random') return Math.random() < 0.5 ? 1 : 2;
            return 1;
        }

        tournamentRound++;
        if (mode === 'cat') return 1;
        if (mode === 'dog') return 2;
        if (mode === 'alternate') {
            return (lastStarter === 1) ? 2 : 1;
        }
        if (mode === 'random') {
            return Math.random() < 0.5 ? 1 : 2;
        }
        // Default: 'loser_alt'
        if (lastWinner === 1) return 2;
        if (lastWinner === 2) return 1;
        return (lastStarter === 1) ? 2 : 1;
    }

    // Start New Round / Tournament
    async function startNewGame(isNewTournament = true, initialMove = null) {
        if (aiStepTimeout) clearTimeout(aiStepTimeout);
        isProcessing = false;
        isPaused = false;
        selectedWallCell = null;
        btnMainAction.disabled = true;
        setMatchState('playing');
        hideQuickStartChip();
        hideVictoryPopup();
        if (pieRuleBanner) pieRuleBanner.style.display = 'none';

        if (isNewTournament) {
            catWins = 0;
            dogWins = 0;
            catWinsCount.textContent = '0';
            dogWinsCount.textContent = '0';
            targetWins = parseInt(tournamentTargetSelect.value, 10);
            tournamentRound = 0;
        }

        const startPlayer = calculateStartingPlayer(isNewTournament);
        lastStarter = startPlayer;

        const payload = {
            variant: variantSelect.value,
            starting_player: startPlayer,
            first_move_mode: firstMoveSelect ? firstMoveSelect.value : 'loser_alt',
            balancing_mode: balancingSelect ? balancingSelect.value : 'none',
            walls_mode: wallsSelect ? wallsSelect.value : 'none',
            player1_type: p1Type.value,
            player1_algorithm: p1Algo.value,
            player1_minimax_depth: parseInt(p1DepthSlider.value, 10),
            player1_mcts_simulations: mctsSims(p1MctsSlider),
            player1_openrouter_model: p1ModelSelect.value,
            player1_custom_model: p1CustomModelInput.value.trim(),
            player1_temperature: parseFloat(p1TempSlider.value),
            player1_fallback_enabled: p1FallbackCheck.checked,
            player1_timeout: parseInt(p1TimeoutInput.value, 10) || 12,

            player2_type: p2Type.value,
            player2_algorithm: p2Algo.value,
            player2_minimax_depth: parseInt(p2DepthSlider.value, 10),
            player2_mcts_simulations: mctsSims(p2MctsSlider),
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
            const res = await fetch('api/game/new', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            if (!res.ok) throw new Error(`HTTP Error ${res.status}`);
            gameState = await res.json();
            currentSessionId = gameState.session_id;
            boardRules = { variant: payload.variant, first: payload.first_move_mode, balancing: payload.balancing_mode, walls: payload.walls_mode };
            updateRulesSummaryPill();

            if (p1TypeBadge) p1TypeBadge.textContent = payload.player1_type === 'Server' ? `Server (${payload.player1_algorithm})` : payload.player1_type;
            if (p2TypeBadge) p2TypeBadge.textContent = payload.player2_type === 'Server' ? `Server (${payload.player2_algorithm})` : payload.player2_type;

            const starterEmoji = startPlayer === 1 ? 'Cat 🐱' : 'Dog 🐶';
            const presetName = (rulesPresetSelect.options[rulesPresetSelect.selectedIndex] || {}).text || 'Custom';
            const firstMoveName = (firstMoveSelect.options[firstMoveSelect.selectedIndex] || {}).text || payload.first_move_mode;
            const balancingName = (balancingSelect && balancingSelect.options[balancingSelect.selectedIndex] ? balancingSelect.options[balancingSelect.selectedIndex].text : payload.balancing_mode);
            const wallsName = (wallsSelect.options[wallsSelect.selectedIndex] || {}).text || payload.walls_mode;
            
            addLog(`[Round ${tournamentRound}] Started (${payload.variant}). Rules: [${presetName}] ${firstMoveName} | ${balancingName} | ${wallsName}. First move: ${starterEmoji}. Target: ${targetWins} wins.`);
            setStatus('Ready', 'idle');

            // --- Umami: track tournament start ---
            if (typeof umami !== 'undefined') {
                umami.track('game-started', {
                    variant:  payload.variant,
                    cat:      payload.player1_type === 'Server'
                                ? `Server (${payload.player1_algorithm})`
                                : payload.player1_type === 'OpenRouter'
                                    ? `LLM: ${payload.player1_openrouter_model || payload.player1_custom_model || 'unknown'}`
                                    : payload.player1_type,
                    dog:      payload.player2_type === 'Server'
                                ? `Server (${payload.player2_algorithm})`
                                : payload.player2_type === 'OpenRouter'
                                    ? `LLM: ${payload.player2_openrouter_model || payload.player2_custom_model || 'unknown'}`
                                    : payload.player2_type,
                    target:   targetWins,
                    walls:    payload.walls_mode
                });
            }

            renderBoard();
            updateUI();

            if (initialMove && initialMove.initialRow !== undefined) {
                await handleCellClick(initialMove.initialRow, initialMove.initialCol);
            } else {
                checkAndScheduleAITurn();
            }
        } catch (err) {
            addLog(`Error initializing round: ${err.message}`, 'fallback');
            setStatus('Connection Error', 'error');
            setMatchState('idle');
        } finally {
            btnMainAction.disabled = false;
        }
    }

    // Check & Schedule AI Turn
    function checkAndScheduleAITurn() {
        if (!gameState || isProcessing || isPaused || gameState.winner !== 0 || gameState.is_draw) return;

        const currentTurn = gameState.current_turn;
        const currentAgent = currentTurn === 1 ? p1Type.value : p2Type.value;

        if (currentAgent !== 'Human') {
            const statusText = currentAgent === 'OpenRouter' ? 'LLM Querying...' : 'AI Thinking...';
            setStatus(statusText, 'thinking');

            aiStepTimeout = setTimeout(() => {
                executeAIStep();
            }, 750);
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
            const res = await fetch('api/game/ai-suggest', {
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
        const prevPieAvailable = gameState.pie_rule_available;

        try {
            const res = await fetch('api/game/step-ai', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ session_id: currentSessionId })
            });

            if (!res.ok) throw new Error(`AI step failed (${res.status})`);
            gameState = await res.json();

            if (gameState.last_action_log) {
                addLog(gameState.last_action_log, 'move');
                if (gameState.last_action_log.includes("Bone Wall")) {
                    playSound('wall_placed');
                } else if (gameState.last_action_log.includes("Pie Rule Swap")) {
                    triggerSwapVisualNotification();
                } else {
                    // A normal move arrived — dismiss any pending swap toast
                    dismissSwapToast();
                    if (prevPieAvailable && !gameState.pie_rule_available && !gameState.pie_swapped) {
                        triggerNoSwapVisualNotification();
                    }
                    playSound(currentTurn === 1 ? 'cat_move' : 'dog_move');
                }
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

    // Render 3D Bone Walls
    function renderWalls() {
        if (!gameState) return;
        
        gridContainer.querySelectorAll('.bone-wall-h, .bone-wall-v').forEach(el => el.remove());

        const rows = gameState.rows;
        const cols = gameState.cols;
        const containerRect = gridContainer.getBoundingClientRect();

        // Render Placed Bone Walls
        if (gameState.walls) {
            gameState.walls.forEach(w => {
                const [r1, c1, r2, c2] = w;
                const wallEl = document.createElement('div');
                
                const cell1 = gridContainer.querySelector(`.cell[data-row="${r1}"][data-col="${c1}"]`);
                const cell2 = gridContainer.querySelector(`.cell[data-row="${r2}"][data-col="${c2}"]`);
                
                if (!cell1 || !cell2) return;

                const rect1 = cell1.getBoundingClientRect();
                const rect2 = cell2.getBoundingClientRect();

                if (r1 === r2) {
                    wallEl.className = 'bone-wall-v';
                    const minC = Math.min(c1, c2);
                    const leftCell = gridContainer.querySelector(`.cell[data-row="${r1}"][data-col="${minC}"]`);
                    const leftRect = leftCell.getBoundingClientRect();
                    
                    wallEl.style.left = `${leftRect.right - containerRect.left}px`;
                    wallEl.style.top = `${leftRect.top - containerRect.top}px`;
                    wallEl.style.height = `${leftRect.height}px`;
                } else {
                    wallEl.className = 'bone-wall-h';
                    const minR = Math.min(r1, r2);
                    const topCell = gridContainer.querySelector(`.cell[data-row="${minR}"][data-col="${c1}"]`);
                    const topRect = topCell.getBoundingClientRect();

                    wallEl.style.top = `${topRect.bottom - containerRect.top}px`;
                    wallEl.style.left = `${topRect.left - containerRect.left}px`;
                    wallEl.style.width = `${topRect.width}px`;
                }

                gridContainer.appendChild(wallEl);
            });
        }
    }

    // Render Board Grid
    function renderBoard() {
        if (!gameState) return;

        gridContainer.className = `grid-container grid-${gameState.variant || (gameState.cols === 4 ? '12x4' : '15x3')}`;
        gridContainer.innerHTML = '';

        const rows = gameState.rows;
        const cols = gameState.cols;

        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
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
                }

                if (gameState.last_move && gameState.last_move[0] === r && gameState.last_move[1] === c) {
                    cell.classList.add('last-move');
                }

                if (gameState.winning_line) {
                    const isWinCell = gameState.winning_line.some(([wr, wc]) => wr === r && wc === c);
                    if (isWinCell) cell.classList.add('winning-cell');
                }

                cell.addEventListener('click', () => handleCellClick(r, c));
                cell.addEventListener('dblclick', (e) => {
                    e.stopPropagation();
                    handleCellDoubleClick(r, c);
                });
                gridContainer.appendChild(cell);
            }
        }

        setTimeout(renderWalls, 20);
    }

    // Render Initial Empty Board
    function renderInitialBoard() {
        const is12x4 = variantSelect.value === '12x4';
        const rows = is12x4 ? 12 : 15;
        const cols = is12x4 ? 4 : 3;

        gridContainer.className = `grid-container grid-${is12x4 ? '12x4' : '15x3'}`;
        gridContainer.innerHTML = '';

        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                const cell = document.createElement('div');
                cell.className = 'cell';
                cell.dataset.row = r;
                cell.dataset.col = c;
                cell.addEventListener('click', () => handleCellClick(r, c));
                cell.addEventListener('dblclick', (e) => {
                    e.stopPropagation();
                    handleCellDoubleClick(r, c);
                });
                gridContainer.appendChild(cell);
            }
        }
    }

    // Shared clearable timer for swap/no-swap toast chip
    let swapToastTimeout = null;

    function dismissSwapToast() {
        if (swapToastTimeout) {
            clearTimeout(swapToastTimeout);
            swapToastTimeout = null;
        }
        if (swapToastChip) swapToastChip.style.display = 'none';
    }

    // Trigger 3D Coin-Flip & Toast on Swap (5s or until next move)
    function triggerSwapVisualNotification() {
        playSound('swap');
        
        gridContainer.querySelectorAll('.cell.taken').forEach(cell => {
            cell.classList.remove('swapped');
            void cell.offsetWidth;
            cell.classList.add('swapped');
        });

        const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
        dismissSwapToast();
        swapToastChip.textContent = dict.swapToast || "🔄 Roles Swapped!";
        swapToastChip.style.display = 'block';
        swapToastTimeout = setTimeout(() => {
            swapToastChip.style.display = 'none';
            swapToastTimeout = null;
        }, 5000);
    }

    // Trigger AI No-Swap HUD Notification (5s or until next move)
    function triggerNoSwapVisualNotification() {
        const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
        dismissSwapToast();
        swapToastChip.textContent = dict.aiKeptToast || "🐾 AI Kept Role";
        swapToastChip.style.display = 'block';
        swapToastTimeout = setTimeout(() => {
            swapToastChip.style.display = 'none';
            swapToastTimeout = null;
        }, 5000);
    }

    // Quick-Start / Next-Round Prompt on Tile
    function showQuickStartChip(cell, r, c, isNextRound = false) {
        hideQuickStartChip();
        const rect = cell.getBoundingClientRect();
        const wrapperRect = gridContainer.parentElement.getBoundingClientRect();

        quickStartChip.style.left = `${rect.left + rect.width / 2 - wrapperRect.left}px`;
        quickStartChip.style.top = `${rect.top - wrapperRect.top}px`;
        
        const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
        const promptSpan = document.getElementById('i18n-quick-start');
        if (promptSpan) {
            promptSpan.textContent = isNextRound ? (dict.quickNextRoundPrompt || "Next Round Here") : (dict.quickStartPrompt || "Start Match Here");
        }

        quickStartChip.style.display = 'block';
        pendingQuickStartMove = { initialRow: r, initialCol: c, isNextRound };

        btnMainAction.classList.remove('attention-pulse');
        void btnMainAction.offsetWidth;
        btnMainAction.classList.add('attention-pulse');

        quickStartTimeout = setTimeout(hideQuickStartChip, 3000);
    }

    function hideQuickStartChip() {
        if (quickStartTimeout) clearTimeout(quickStartTimeout);
        quickStartChip.style.display = 'none';
        pendingQuickStartMove = null;
    }

    btnQuickStart.addEventListener('click', (e) => {
        e.stopPropagation();
        if (pendingQuickStartMove) {
            const isNext = pendingQuickStartMove.isNextRound;
            const move = { initialRow: pendingQuickStartMove.initialRow, initialCol: pendingQuickStartMove.initialCol };
            hideQuickStartChip();
            startNewGame(!isNext, move);
        }
    });

    document.addEventListener('click', (e) => {
        if (!quickStartChip.contains(e.target) && !e.target.classList.contains('cell')) {
            hideQuickStartChip();
        }
    });

    // Update UI & Scoreboard
    function updateUI() {
        if (!gameState) return;

        const isCatTurn = gameState.current_turn === 1;
        playerCatCard.classList.toggle('active', isCatTurn && gameState.winner === 0);
        playerDogCard.classList.toggle('active', !isCatTurn && gameState.winner === 0);
        playerCatCard.classList.toggle('active-turn', isCatTurn && gameState.winner === 0);
        playerDogCard.classList.toggle('active-turn', !isCatTurn && gameState.winner === 0);

        metricLatency.textContent = `${gameState.last_latency_ms || 0} ms`;
        metricFallback.textContent = gameState.fallback_used || 'None';

        catWinsCount.textContent = catWins;
        dogWinsCount.textContent = dogWins;

        // Pie Rule Banner Visibility & Dynamic Text
        const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
        const currentTurn = gameState.current_turn;
        const currentAgent = currentTurn === 1 ? p1Type.value : p2Type.value;
        const isHumanTurn = currentAgent === 'Human';

        if (gameState.pie_rule_available && isHumanTurn && gameState.winner === 0 && !gameState.is_draw) {
            const stage = gameState.pie_stage || 'pie_move1';
            const promptText = (dict.piePrompts && dict.piePrompts[stage]) || dict.piePrompt;
            document.getElementById('i18n-pie-prompt').innerHTML = promptText;
            pieRuleBanner.style.display = 'flex';
        } else {
            pieRuleBanner.style.display = 'none';
        }

        if (gameState.winner !== 0) {
            lastWinner = gameState.winner;
            const winnerSymbol = gameState.winner === 1 ? 'Cat 🐱' : 'Dog 🐶';
            if (gameState.winner === 1) catWins++;
            else dogWins++;

            catWinsCount.textContent = catWins;
            dogWinsCount.textContent = dogWins;

            const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
            if (catWins >= targetWins || dogWins >= targetWins) {
                const champ = catWins >= targetWins ? (dict.catName || 'Cat') : (dict.dogName || 'Dog');
                setMatchState('idle');
                const champMsg = catWins >= targetWins ? (dict.catChampToast || '🏆 Cat Champ!') : (dict.dogChampToast || '🏆 Dog Champ!');
                currentPlayerText.textContent = champMsg;
                showVictoryPopup('🏆', champMsg);
                addLog(`🏆 CHAMPION: ${champ}! Final Score: Cat ${catWins} - ${dogWins} Dog`, 'win');
                playSound(catWins >= targetWins ? 'tourney_cat_win' : 'tourney_dog_win');
                setStatus('Tournament Complete', 'idle');
            } else {
                setMatchState('round_ended');
                const winMsg = gameState.winner === 1 ? (dict.catWinsToast || '🎉 Cat Wins!') : (dict.dogWinsToast || '🎉 Dog Wins!');
                currentPlayerText.textContent = winMsg;
                showVictoryPopup('🎉', winMsg);
                addLog(`Round Winner: ${winnerSymbol}. Score: Cat ${catWins} - ${dogWins} Dog`, 'win');
                playSound(gameState.winner === 1 ? 'cat_win' : 'dog_win');
                setStatus('Round Complete', 'idle');

                // --- Umami: track round result ---
                if (typeof umami !== 'undefined') {
                    umami.track('round-ended', {
                        winner:    gameState.winner === 1 ? 'Cat' : 'Dog',
                        round:     tournamentRound,
                        moves:     gameState.move_count ?? gameState.history?.length ?? '?',
                        cat_score: catWins,
                        dog_score: dogWins
                    });
                }

                const bothAI = p1Type.value !== 'Human' && p2Type.value !== 'Human';
                if (autoAdvanceCheck.checked && bothAI) {
                    setTimeout(() => {
                        startNewGame(false);
                    }, 2000);
                }
            }
            btnSuggest.disabled = true;
        } else if (gameState.is_draw) {
            const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
            lastWinner = 0;
            setMatchState('round_ended');
            const drawMsg = dict.drawToast || '🤝 Draw!';
            currentPlayerText.textContent = drawMsg;
            showVictoryPopup('🤝', drawMsg);
            addLog('Round ended in a draw.', 'sys');
            setStatus('Draw', 'idle');
            btnSuggest.disabled = true;

            // --- Umami: track draw ---
            if (typeof umami !== 'undefined') {
                umami.track('round-ended', {
                    winner:    'Draw',
                    round:     tournamentRound,
                    moves:     gameState.move_count ?? gameState.history?.length ?? '?',
                    cat_score: catWins,
                    dog_score: dogWins
                });
            }

            const bothAI = p1Type.value !== 'Human' && p2Type.value !== 'Human';
            if (autoAdvanceCheck.checked && bothAI) {
                setTimeout(() => {
                    startNewGame(false);
                }, 2000);
            }
        } else {
            hideVictoryPopup();
            const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
            currentPlayerText.textContent = isCatTurn ? (dict.catName || 'Cat') : (dict.dogName || 'Dog');
            btnSuggest.disabled = false;
        }
    }

    // Pie Rule Button Handlers
    btnPieSwap.addEventListener('click', async () => {
        if (!currentSessionId || isProcessing || isPaused) return;
        isProcessing = true;
        try {
            const res = await fetch('api/game/pie-swap', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ session_id: currentSessionId })
            });
            if (!res.ok) throw new Error(`Pie swap failed (${res.status})`);
            gameState = await res.json();
            if (gameState.last_action_log) {
                addLog(gameState.last_action_log, 'move');
            }
            pieRuleBanner.style.display = 'none';
            triggerSwapVisualNotification();
            renderBoard();
            updateUI();
        } catch (err) {
            addLog(`Pie Swap Error: ${err.message}`, 'fallback');
        } finally {
            isProcessing = false;
            checkAndScheduleAITurn();
        }
    });

    btnPieKeep.addEventListener('click', () => {
        pieRuleBanner.style.display = 'none';
        addLog('Player kept original role and will place regular stone.', 'sys');
    });

    // Handle Human Cell Click
    async function handleCellClick(r, c) {
        // Dismiss any lingering swap/no-swap toast immediately when player acts
        dismissSwapToast();

        if (matchState === 'idle' || !gameState) {
            if (pendingQuickStartMove && pendingQuickStartMove.initialRow === r && pendingQuickStartMove.initialCol === c) {
                const initialMove = { ...pendingQuickStartMove };
                hideQuickStartChip();
                startNewGame(true, initialMove);
                return;
            }
            const cell = gridContainer.querySelector(`.cell[data-row="${r}"][data-col="${c}"]`);
            if (cell) showQuickStartChip(cell, r, c, false);
            return;
        }

        if (matchState === 'round_ended') {
            if (pendingQuickStartMove && pendingQuickStartMove.initialRow === r && pendingQuickStartMove.initialCol === c) {
                const initialMove = { ...pendingQuickStartMove };
                hideQuickStartChip();
                startNewGame(false, initialMove);
                return;
            }
            const cell = gridContainer.querySelector(`.cell[data-row="${r}"][data-col="${c}"]`);
            if (cell) showQuickStartChip(cell, r, c, true);
            return;
        }

        if (isProcessing || isPaused || gameState.winner !== 0 || gameState.is_draw) return;

        const currentTurn = gameState.current_turn;
        const currentAgent = currentTurn === 1 ? p1Type.value : p2Type.value;

        if (currentAgent !== 'Human') {
            addLog(`Wait for AI (${currentAgent}) move...`, 'sys');
            return;
        }

        isProcessing = true;
        playSound(currentTurn === 1 ? 'cat_move' : 'dog_move');

        try {
            const res = await fetch('api/game/move', {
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

    // Handle Double Click on Board Cell
    function handleCellDoubleClick(r, c) {
        if (matchState === 'idle' || !gameState) {
            hideQuickStartChip();
            startNewGame(true, { initialRow: r, initialCol: c });
        } else if (matchState === 'round_ended') {
            hideQuickStartChip();
            startNewGame(false, { initialRow: r, initialCol: c });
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
            startNewGame(false);
        } else {
            startNewGame(true);
        }
    });

    // Reset Tournament Score Button (🔄 in Rules Card Header)
    btnResetTourney.addEventListener('click', () => {
        if (matchState !== 'idle' && (catWins > 0 || dogWins > 0)) {
            const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
            showRulesConfirmModal(
                (dict.confirmModal && dict.confirmModal.title) || "⚠️ Reset Tournament Scores?",
                `Current score is Cat ${catWins} - ${dogWins} Dog. Reset to 0–0 and apply selected rules?`,
                () => performReset(),
                () => performReset(),
                () => rollbackSelects()
            );
        } else {
            performReset();
        }
    });

    function performReset() {
        if (aiStepTimeout) clearTimeout(aiStepTimeout);
        isProcessing = false;
        isPaused = false;
        selectedWallCell = null;
        catWins = 0;
        dogWins = 0;
        tournamentRound = 0;
        lastStarter = 1;
        lastWinner = 0;
        catWinsCount.textContent = '0';
        dogWinsCount.textContent = '0';
        gameState = null;
        currentSessionId = null;
        setMatchState('idle');
        renderInitialBoard();
        addLog('Tournament scores reset to 0–0. Rules applied.', 'sys');
        setStatus('Ready — configure players & press Start', 'idle');
    }

    // AI Hint Button
    btnSuggest.addEventListener('click', async () => {
        if (!currentSessionId || isProcessing) return;
        try {
            const res = await fetch('api/game/ai-suggest', {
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

    // Initialize UI
    applyTranslations();
    renderInitialBoard();
    setStatus('Ready — configure players & press Start', 'idle');
});
