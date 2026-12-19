window.I18N = {
uk: {
sub:'ШАХОВИЙ ТРЕНАЖЕР', play:'Грати', profile:'Профіль', theory:'Теорія', settings:'Налаштування',
newGame:'Нова гра', color:'Колір', white:'Білі', black:'Чорні', random:'Випадково', level:'Рівень бота', time:'Контроль часу', noTime:'Без часу', start:'Почати гру',
you:'Ви', undo:'Назад', flip:'Повернути', resign:'Здатися', draw:'Нічия', menu:'Меню', again:'Нова гра', copyPgn:'PGN', copied:'Скопійовано',
thinking:'Бот думає…', yourMove:'Ваш хід', botMove:'Хід бота', check:'Шах!',
win:'Перемога', drw:'Нічия', loss:'Поразка',
r_mate:'Мат', r_stale:'Пат', r_rep:'Триразове повторення', r_50:'Правило 50 ходів', r_ins:'Недостатньо матеріалу', r_res:'Здача', r_time:'Час вийшов', r_agree:'Нічия за згодою',
confirmResign:'Здатися в цій партії?', yes:'Так', no:'Ні', ok:'OK', close:'Закрити',
drawDecl:'Бот відхилив нічию', promo:'Оберіть фігуру', eloChange:'Ело', xpGain:'Досвід',
elo:'Ело', lvl:'Рівень', wins:'Перемоги', draws:'Нічиї', losses:'Поразки', winrate:'Відсоток перемог', favOpen:'Найчастіший дебют', gameStats:'Статистика партій', games:'партій', history:'Історія партій', all:'Всі партії', less:'Згорнути', noGames:'Ще немає партій', editName:'Ваше ім’я', save:'Зберегти', cancel:'Скасувати', country:'Україна', gamesWord:'партія',
basics:'Основи гри', openings:'Дебюти', basicsSub:'Вивчи правила, фігури та ключові принципи шахів', openSub:'Відкриття партії: ідеї, плани та готові варіанти',
t_pieces:'Фігури', t_rules:'Правила', t_stages:'Етапи партії', t_princ:'Базові принципи',
howMoves:'Як ходить?', features:'Особливості:', search:'Пошук дебюту…', allOp:'Усі дебюти',
c_open:'Відкриті дебюти', c_semi:'Напіввідкриті', c_closed:'Закриті дебюти', c_flank:'Флангові дебюти', c_indian:'Індійські захисти', c_gambit:'Гамбіти',
mainVars:'Основні варіанти', idea:'Ідея дебюту', mainLine:'Головна лінія',
general:'Загальні', graphics:'Графіка', audio:'Аудіо', language:'Мова', showMoves:'Показувати можливі ходи', autoFlip:'Автоперевертання дошки',
themeLbl:'Тема оформлення', light:'Світла', dark:'Темна', anim:'Анімація ходів', soundtrack:'Саундтрек', mainTrack:'Фоновий трек', music:'Музика', sfx:'Звукові ефекти',
engSF:'Рушій: Stockfish', engBI:'Рушій: вбудований (запасний)', engLoad:'Рушій завантажується…', clearData:'Скинути прогрес', confirmClear:'Видалити всю статистику та історію?',
pawn:'Пішак', knight:'Кінь', bishop:'Слон', rook:'Тура', queen:'Ферзь', king:'Король', botName:'Stockfish'
},
en: {
sub:'CHESS TRAINER', play:'Play', profile:'Profile', theory:'Theory', settings:'Settings',
newGame:'New game', color:'Color', white:'White', black:'Black', random:'Random', level:'Bot level', time:'Time control', noTime:'No clock', start:'Start game',
you:'You', undo:'Undo', flip:'Flip', resign:'Resign', draw:'Draw', menu:'Menu', again:'New game', copyPgn:'PGN', copied:'Copied',
thinking:'Bot is thinking…', yourMove:'Your move', botMove:'Bot to move', check:'Check!',
win:'Victory', drw:'Draw', loss:'Defeat',
r_mate:'Checkmate', r_stale:'Stalemate', r_rep:'Threefold repetition', r_50:'50-move rule', r_ins:'Insufficient material', r_res:'Resignation', r_time:'Time out', r_agree:'Draw by agreement',
confirmResign:'Resign this game?', yes:'Yes', no:'No', ok:'OK', close:'Close',
drawDecl:'The bot declined the draw', promo:'Choose a piece', eloChange:'Elo', xpGain:'XP',
elo:'Elo', lvl:'Level', wins:'Wins', draws:'Draws', losses:'Losses', winrate:'Win rate', favOpen:'Favorite opening', gameStats:'Game statistics', games:'games', history:'Game history', all:'All games', less:'Collapse', noGames:'No games yet', editName:'Your name', save:'Save', cancel:'Cancel', country:'Ukraine', gamesWord:'game',
basics:'Basics', openings:'Openings', basicsSub:'Learn the rules, pieces and key principles of chess', openSub:'Game openings: ideas, plans and ready-made lines',
t_pieces:'Pieces', t_rules:'Rules', t_stages:'Game stages', t_princ:'Core principles',
howMoves:'How does it move?', features:'Features:', search:'Search opening…', allOp:'All openings',
c_open:'Open games', c_semi:'Semi-open', c_closed:'Closed games', c_flank:'Flank openings', c_indian:'Indian defences', c_gambit:'Gambits',
mainVars:'Main variations', idea:'Opening idea', mainLine:'Main line',
general:'General', graphics:'Graphics', audio:'Audio', language:'Language', showMoves:'Show possible moves', autoFlip:'Auto-flip board',
themeLbl:'Theme', light:'Light', dark:'Dark', anim:'Move animation', soundtrack:'Soundtrack', mainTrack:'Background track', music:'Music', sfx:'Sound effects',
engSF:'Engine: Stockfish', engBI:'Engine: built-in (fallback)', engLoad:'Engine is loading…', clearData:'Reset progress', confirmClear:'Delete all stats and history?',
pawn:'Pawn', knight:'Knight', bishop:'Bishop', rook:'Rook', queen:'Queen', king:'King', botName:'Stockfish'
}
};

Object.assign(I18N.uk,{modeLbl:"Режим гри",m_bot:"З ботом",m_rated:"Рейтингова",m_online:"Онлайн",m_local:"Сам із собою",m_puzzle:"Тренажер",m_fen:"З позиції",m_onlineNote:"Підбір суперника з’явиться після підключення сервера.",m_puzzleNote:"Тактичний тренажер у підготовці — обери інший режим для партії.",m_fenPh:"Встав FEN (необов’язково)",m_fenBad:"Некоректний FEN",localOpp:"Другий гравець"});
Object.assign(I18N.en,{modeLbl:"Game mode",m_bot:"Vs Bot",m_rated:"Rated",m_online:"Online",m_local:"Pass & Play",m_puzzle:"Trainer",m_fen:"From FEN",m_onlineNote:"Matchmaking will go live once the game server is linked.",m_puzzleNote:"Tactics trainer is in progress — pick another mode to play.",m_fenPh:"Paste FEN (optional)",m_fenBad:"Invalid FEN",localOpp:"Second player"});

Object.assign(I18N.uk,{hintBtn:"Підказка",threatBtn:"Загроза",premoveSet:"Премув: ",calcWait:"Рахую...",noThreat:"Прямих загроз немає"});
Object.assign(I18N.en,{hintBtn:"Hint",threatBtn:"Threat",premoveSet:"Premove: ",calcWait:"Thinking...",noThreat:"No immediate threat"});

Object.assign(I18N.uk,{revBtn:"Аналіз партії",revRun:"Аналізую ходи...",accW:"Точність білих",accB:"Точність чорних",tagBest:"Найкращий",tagInacc:"Неточність",tagMist:"Помилка",tagBlun:"Зевок",pgnBtn:"PGN / FEN",copyPgn:"Копіювати PGN",copyFen:"Копіювати FEN",impPgn:"Завантажити PGN",copied:"Скопійовано",badPgn:"Не вдалося прочитати PGN",revMode:"Перегляд позиції (натисни >| щоб повернутися)"});
Object.assign(I18N.en,{revBtn:"Game Review",revRun:"Reviewing moves...",accW:"White accuracy",accB:"Black accuracy",tagBest:"Best",tagInacc:"Inaccuracy",tagMist:"Mistake",tagBlun:"Blunder",pgnBtn:"PGN / FEN",copyPgn:"Copy PGN",copyFen:"Copy FEN",impPgn:"Load PGN",copied:"Copied",badPgn:"Invalid PGN",revMode:"Viewing history (tap >| to return)"});

Object.assign(I18N.uk,{drawAsk:"Запропонувати нічию?",drawBotOffer:"Суперник пропонує нічию",drawDeclined:"Суперник відхилив нічию",takebackAsk:"Запросити повернення ходу?",takebackDeclined:"Повернення ходу відхилено",accBtn:"Прийняти",decBtn:"Відхилити",lowTime:"Мало часу!",installBtn:"Встановити як додаток"});
Object.assign(I18N.en,{drawAsk:"Offer a draw?",drawBotOffer:"Opponent offers a draw",drawDeclined:"Draw offer declined",takebackAsk:"Request a takeback?",takebackDeclined:"Takeback declined",accBtn:"Accept",decBtn:"Decline",lowTime:"Low on time!",installBtn:"Install app"});

Object.assign(I18N.uk,{m_puzzle:"Тренажер",trHub:"Програма тренажера (від новачка до профі)",trL1:"1. Початківець · Уроки",trL2:"2. Зір і наосліп",trL3:"3. Тактика · Задачі",trL4:"4. Дебюти · Повторення",trL5:"5. Ендшпілі · Stockfish",trL6:"6. Тренер · Помилки і Ліга",lsTitle:"Обери урок",ls1:"Урок 1: Вилка конем",ls2:"Урок 2: Зв’язка слоном",ls3:"Урок 3: Лінійний мат",ls4:"Урок 4: Рокіровка і безпека",vsFind:"Знайди клітинку: ",vsBlind:"Режим наосліп (фігури приховано)",vsHit:"Влучно! Рахунок: ",vsMiss:"Помилка, спробуй ще",coMode:"Режим тренера увімкнено: пояснюю ідеї ходів",coGood:"Сильний розвиваючий хід у центр",coCap:"Вигідний розмін / взяття",coWeak:"Обережно: фігура лишається без захисту — збережено в «Мої помилки»",trMist:"Тренувати мої помилки",noMist:"Помилок ще немає — зіграй партію з тренером",lgDay:"Днів поспіль",lgName:"Ліга"});
Object.assign(I18N.en,{m_puzzle:"Trainer",trHub:"Training roadmap (Beginner to Pro)",trL1:"1. Beginner · Lessons",trL2:"2. Board Vision & Blindfold",trL3:"3. Tactics · Puzzles",trL4:"4. Openings · Spaced",trL5:"5. Endgames · Stockfish",trL6:"6. Coach · Mistakes & League",lsTitle:"Choose a lesson",ls1:"Lesson 1: Knight Fork",ls2:"Lesson 2: Bishop Pin",ls3:"Lesson 3: Back-Rank Mate",ls4:"Lesson 4: Castling & Safety",vsFind:"Find square: ",vsBlind:"Blindfold mode (pieces hidden)",vsHit:"Hit! Score: ",vsMiss:"Missed, try again",coMode:"Coach mode active: explaining move ideas",coGood:"Strong central development",coCap:"Clean capture / trade",coWeak:"Careful: loose piece — saved to My Mistakes",trMist:"Drill my mistakes",noMist:"No saved mistakes yet — play a Coach game first",lgDay:"Day streak",lgName:"League"});

Object.assign(I18N.uk,{bdCust:"Оформлення дошки",bdPal:"Колір клітинок",pSlate:"Сланець",pMarble:"Мармур",pFjord:"Фьорд",pStone:"Камінь",pcStyle:"Стиль фігур",pcStd:"Класичні",pcSharp:"Контрастні",pcInk:"Графітові",bdCoords:"Координати на дошці",bdVib:"Вібрація при ходах",prEdit:"Редагувати профіль",prNick:"Нікнейм",prCountry:"Країна",prAvatar:"Аватар",prSave:"Зберегти"});
Object.assign(I18N.en,{bdCust:"Board customization",bdPal:"Board colors",pSlate:"Slate",pMarble:"Marble",pFjord:"Fjord",pStone:"Stone",pcStyle:"Piece style",pcStd:"Classic",pcSharp:"High contrast",pcInk:"Graphite",bdCoords:"Board coordinates",bdVib:"Haptic vibration",prEdit:"Edit profile",prNick:"Nickname",prCountry:"Country",prAvatar:"Avatar",prSave:"Save"});

Object.assign(I18N.uk,{ls1:"Урок 1: Ходи та взяття",ls2:"Урок 2: Захист від шаху",ls3:"Урок 3: Мат в 1 хід",ls4:"Урок 4: Рокіровка",ls5:"Урок 5: Вилка конем",ls6:"Урок 6: Зв’язка фігури",lsNext:"Наступний урок",lsStep:"Крок",lsTryAgain:"Не той хід — подивись підказку вище й спробуй ще раз."});
Object.assign(I18N.en,{ls1:"Lesson 1: Moves & Captures",ls2:"Lesson 2: Defending Check",ls3:"Lesson 3: Mate in 1",ls4:"Lesson 4: Castling",ls5:"Lesson 5: Knight Fork",ls6:"Lesson 6: Pinning a Piece",lsNext:"Next lesson",lsStep:"Step",lsTryAgain:"Not the target move — read the tip above and try again."});

Object.assign(I18N.uk,{pWalnut:"Ретро-дерево",pcFaceted:"Грановані"});
Object.assign(I18N.en,{pWalnut:"Retro Walnut",pcFaceted:"Faceted"});
