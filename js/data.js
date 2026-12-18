window.LEVELS = [
 {elo:600,  skill:0,  depth:1,  ms:120},
 {elo:900,  skill:3,  depth:2,  ms:200},
 {elo:1200, skill:6,  depth:4,  ms:300},
 {elo:1500, skill:8,  uci:1500, ms:400},
 {elo:1800, skill:11, uci:1800, ms:500},
 {elo:2100, skill:14, uci:2100, ms:700},
 {elo:2400, skill:17, uci:2400, ms:900},
 {elo:2700, skill:19, uci:2700, ms:1200},
 {elo:3000, skill:20, uci:3000, ms:1600},
 {elo:3500, skill:20, max:true, ms:2200}
];
window.TCS = {none:null,'3+0':{b:180,i:0},'5+0':{b:300,i:0},'10+0':{b:600,i:0},'15+10':{b:900,i:10}};

// dots: offsets / rays for the demo board
window.PIECES = [
 {k:'p', col:'w', at:'e2', dots:['e3','e4'],
  mv:{uk:'Пішак ходить уперед на одну клітину, а зі стартової позиції — на одну або дві. Б’є по діагоналі на одну клітину вперед.',en:'A pawn moves one square forward, or one or two squares from its starting position. It captures one square diagonally forward.'},
  ft:{uk:['Єдина фігура, що не ходить назад.','Дійшовши до останньої горизонталі, перетворюється на ферзя, туру, слона або коня.','Має особливе взяття — на проході.'],
      en:['The only piece that never moves backward.','Reaching the last rank it promotes to a queen, rook, bishop or knight.','Has a special capture — en passant.']}},
 {k:'n', col:'w', at:'d4', dots:['b3','b5','c2','c6','e2','e6','f3','f5'],
  mv:{uk:'Кінь ходить буквою «Г»: на дві клітини в одному напрямку і на одну перпендикулярно. Може перестрибувати через інші фігури.',en:'A knight moves in an L-shape: two squares in one direction and one square perpendicular. It can jump over other pieces.'},
  ft:{uk:['Єдина фігура, що може перестрибувати через фігури.','Атакує до 8 клітин із центру дошки.','Ефективний у закритих позиціях.'],
      en:['The only piece that can jump over other pieces.','Attacks up to 8 squares from the center.','Strong in closed positions.']}},
 {k:'b', col:'w', at:'d4', dots:['a1','b2','c3','e5','f6','g7','h8','a7','b6','c5','e3','f2','g1'],
  mv:{uk:'Слон ходить по діагоналях на будь-яку кількість вільних клітин.',en:'A bishop moves any number of free squares diagonally.'},
  ft:{uk:['Завжди залишається на клітинах одного кольору.','Пара слонів дуже сильна у відкритих позиціях.','Особливо ефективний на довгих діагоналях.'],
      en:['Always stays on squares of one color.','The bishop pair is very strong in open positions.','Especially effective on long diagonals.']}},
 {k:'r', col:'w', at:'d4', dots:['d1','d2','d3','d5','d6','d7','d8','a4','b4','c4','e4','f4','g4','h4'],
  mv:{uk:'Тура ходить по горизонталях і вертикалях на будь-яку кількість вільних клітин.',en:'A rook moves any number of free squares horizontally or vertically.'},
  ft:{uk:['Бере участь у рокіровці з королем.','Сильна на відкритих і напіввідкритих лініях.','Дві тури, що з’єднані, дуже небезпечні.'],
      en:['Takes part in castling with the king.','Strong on open and semi-open files.','Two connected rooks are very dangerous.']}},
 {k:'q', col:'w', at:'d4', dots:['d1','d2','d3','d5','d6','d7','d8','a4','b4','c4','e4','f4','g4','h4','a1','b2','c3','e5','f6','g7','h8','a7','b6','c5','e3','f2','g1'],
  mv:{uk:'Ферзь поєднує ходи тури і слона: будь-яка кількість клітин по вертикалі, горизонталі та діагоналі.',en:'The queen combines rook and bishop moves: any number of squares along files, ranks and diagonals.'},
  ft:{uk:['Найсильніша фігура — приблизно 9 пішаків.','Не виводьте її надто рано — її можуть атакувати.','Часто вирішує партію вилками та подвійними ударами.'],
      en:['The strongest piece — about 9 pawns.','Do not bring it out too early — it can be chased.','Often decides games with forks and double attacks.']}},
 {k:'k', col:'w', at:'d4', dots:['c3','c4','c5','d3','d5','e3','e4','e5'],
  mv:{uk:'Король ходить на одну клітину в будь-якому напрямку. Не можна ходити на клітину під боєм.',en:'The king moves one square in any direction. It may not move onto an attacked square.'},
  ft:{uk:['Втрата короля (мат) означає програш.','Рокіровка — один раз за партію, король ходить на дві клітини.','В ендшпілі король стає активною фігурою.'],
      en:['Losing the king (checkmate) loses the game.','Castling is allowed once per game; the king moves two squares.','In the endgame the king becomes an active piece.']}}
];

window.RULES = [
 {t:{uk:'Мета гри',en:'Goal of the game'}, d:{uk:'Поставити мат королю суперника — атакувати його так, щоб захиститися було неможливо.',en:'Checkmate the opponent’s king — attack it so that there is no defence.'}},
 {t:{uk:'Шах і мат',en:'Check and mate'}, d:{uk:'Шах — король під атакою; його треба одразу захистити. Мат — захиститися неможливо. Пат — ходів немає, але шаху немає: це нічия.',en:'Check — the king is attacked and must be saved at once. Mate — there is no defence. Stalemate — no legal moves but no check: a draw.'}},
 {t:{uk:'Рокіровка',en:'Castling'}, d:{uk:'Король іде на дві клітини до тури, а тура стає поруч. Можна, якщо король і тура ще не ходили, між ними порожньо і король не під шахом та не проходить через битe поле.',en:'The king moves two squares towards a rook and the rook jumps over it. Allowed if neither has moved, the squares between are empty and the king is not in check nor passes an attacked square.'}},
 {t:{uk:'Взяття на проході',en:'En passant'}, d:{uk:'Якщо пішак пішов на два поля й опинився поруч із пішаком суперника, той може побити його так, ніби той пішов на одне поле — але тільки одразу.',en:'If a pawn advances two squares and lands next to an enemy pawn, that pawn may capture it as if it had moved one square — but only immediately.'}},
 {t:{uk:'Перетворення пішака',en:'Promotion'}, d:{uk:'Пішак, що дійшов до останньої горизонталі, стає ферзем, турою, слоном або конем (зазвичай ферзем).',en:'A pawn reaching the last rank becomes a queen, rook, bishop or knight (usually a queen).'}},
 {t:{uk:'Нічия',en:'Draws'}, d:{uk:'Нічия буває за згодою, при пораті, триразовому повторенні позиції, правилі 50 ходів без взяття та ходу пішака, а також при недостатньому матеріалі.',en:'A draw occurs by agreement, stalemate, threefold repetition, the 50-move rule, or insufficient material.'}}
];
window.STAGES = [
 {t:{uk:'Дебют',en:'Opening'}, d:{uk:'Розвиток фігур, боротьба за центр, рокіровка. Мета — швидко мобілізувати сили і захистити короля.',en:'Develop pieces, fight for the center, castle. The aim is to mobilise quickly and keep the king safe.'}},
 {t:{uk:'Мітельшпіль',en:'Middlegame'}, d:{uk:'Тактика й стратегія: атака на короля, слабкі поля, пішакова структура, обмін фігур з розрахунком.',en:'Tactics and strategy: king attacks, weak squares, pawn structure, calculated exchanges.'}},
 {t:{uk:'Ендшпіль',en:'Endgame'}, d:{uk:'Мало фігур. Король активний, проходні пішаки вирішують. Важливі опозиція та правило квадрата.',en:'Few pieces. The king is active and passed pawns decide. Opposition and the rule of the square matter.'}}
];
window.PRINCIPLES = [
 {t:{uk:'Контролюйте центр',en:'Control the center'}, d:{uk:'Пішаки e4/d4 і фігури, що дивляться в центр, дають простір і мобільність.',en:'Pawns on e4/d4 and pieces aiming at the center give space and mobility.'}},
 {t:{uk:'Розвивайте фігури',en:'Develop your pieces'}, d:{uk:'Спершу коні й слони, не ходіть однією фігурою двічі без потреби.',en:'Knights and bishops first; avoid moving the same piece twice without need.'}},
 {t:{uk:'Рокіруйте вчасно',en:'Castle early'}, d:{uk:'Король у безпеці, тура вступає в гру.',en:'Your king is safe and the rook joins the game.'}},
 {t:{uk:'Не виводьте ферзя рано',en:'Do not rush the queen'}, d:{uk:'Ферзя легко атакують легкими фігурами — ви втратите темп.',en:'Minor pieces can chase it and you lose tempo.'}},
 {t:{uk:'Перевіряйте тактику',en:'Check tactics'}, d:{uk:'Перед кожним ходом питайте: що загрожує мені і що я можу атакувати?',en:'Before every move ask: what does the opponent threaten, and what can I attack?'}},
 {t:{uk:'Матеріал і активність',en:'Material and activity'}, d:{uk:'Пішак — 1, кінь і слон — 3, тура — 5, ферзь — 9. Але активність іноді важливіша за матеріал.',en:'Pawn 1, knight and bishop 3, rook 5, queen 9. But activity is sometimes worth more than material.'}}
];

// moves are SAN from the starting position
window.OPENINGS = [
 {id:'ruy', cat:'open', n:{uk:'Іспанська партія',en:'Ruy Lopez'}, m:'e4 e5 Nf3 Nc6 Bb5',
  d:{uk:'Один із найстаріших дебютів. Білі тиснуть на коня c6, що захищає пішак e5, і готують сильний центр.',en:'One of the oldest openings. White pressures the knight on c6, which guards e5, and prepares a strong center.'},
  v:[{n:{uk:'Захист Морфі',en:'Morphy Defence'},m:'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O'},{n:{uk:'Берлінська стіна',en:'Berlin Wall'},m:'e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4'},{n:{uk:'Обмінний варіант',en:'Exchange Variation'},m:'e4 e5 Nf3 Nc6 Bb5 a6 Bxc6 dxc6'}]},
 {id:'ita', cat:'open', n:{uk:'Італійська партія',en:'Italian Game'}, m:'e4 e5 Nf3 Nc6 Bc4',
  d:{uk:'Класичний дебют: слон цілиться в f7, фігури швидко розвиваються.',en:'A classical opening: the bishop eyes f7 and pieces develop quickly.'},
  v:[{n:{uk:'Giuoco Piano',en:'Giuoco Piano'},m:'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3'},{n:{uk:'Два коні',en:'Two Knights'},m:'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5'},{n:{uk:'Гамбіт Евансa',en:'Evans Gambit'},m:'e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3'}]},
 {id:'scotch', cat:'open', n:{uk:'Шотландська партія',en:'Scotch Game'}, m:'e4 e5 Nf3 Nc6 d4 exd4 Nxd4',
  d:{uk:'Білі одразу відкривають центр і отримують активну гру.',en:'White opens the center at once and gets active play.'},
  v:[{n:{uk:'Класичний варіант',en:'Classical'},m:'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Bc5 Be3 Qf6 c3 Nge7'},{n:{uk:'Шотландський гамбіт',en:'Scotch Gambit'},m:'e4 e5 Nf3 Nc6 d4 exd4 Bc4 Nf6 e5'}]},
 {id:'petrov', cat:'open', n:{uk:'Захист Петрова',en:'Petrov Defence'}, m:'e4 e5 Nf3 Nf6',
  d:{uk:'Надійний симетричний захист: чорні відразу контратакують пішак e4.',en:'A solid symmetrical defence: Black counter-attacks the e4 pawn at once.'},
  v:[{n:{uk:'Головна лінія',en:'Main line'},m:'e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 d4 d5'},{n:{uk:'Три коні',en:'Three Knights'},m:'e4 e5 Nf3 Nf6 Nc3 Nc6 Bb5'}]},
 {id:'sicilian', cat:'semi', n:{uk:'Сицилійський захист',en:'Sicilian Defence'}, m:'e4 c5',
  d:{uk:'Один із найпопулярніших і найгнучкіших дебютів. Чорні не дзеркалять хід e4, а одразу борються за центр, створюючи асиметричну динамічну позицію.',en:'One of the most popular and flexible openings. Black does not mirror e4 but fights for the center at once, creating an asymmetrical, dynamic position.'},
  v:[{n:{uk:'Варіант Найдорфа',en:'Najdorf'},m:'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6'},{n:{uk:'Дракон',en:'Dragon'},m:'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6'},{n:{uk:'Схевенінген',en:'Scheveningen'},m:'e4 c5 Nf3 e6 d4 cxd4 Nxd4 Nf6 Nc3 d6'},{n:{uk:'Класичний варіант',en:'Classical'},m:'e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 d6'}]},
 {id:'french', cat:'semi', n:{uk:'Французький захист',en:'French Defence'}, m:'e4 e6',
  d:{uk:'Міцна пішакова структура, контргра на ферзевому фланзі.',en:'A solid pawn structure with counterplay on the queenside.'},
  v:[{n:{uk:'Варіант Вінавера',en:'Winawer'},m:'e4 e6 d4 d5 Nc3 Bb4'},{n:{uk:'Класичний',en:'Classical'},m:'e4 e6 d4 d5 Nc3 Nf6 Bg5'},{n:{uk:'Просування',en:'Advance'},m:'e4 e6 d4 d5 e5 c5 c3'}]},
 {id:'caro', cat:'semi', n:{uk:'Захист Каро-Канн',en:'Caro-Kann'}, m:'e4 c6',
  d:{uk:'Надійний захист: чорні готують d5 без послаблень.',en:'A reliable defence: Black prepares d5 without weaknesses.'},
  v:[{n:{uk:'Класичний варіант',en:'Classical'},m:'e4 c6 d4 d5 Nc3 dxe4 Nxe4 Bf5'},{n:{uk:'Варіант просування',en:'Advance'},m:'e4 c6 d4 d5 e5 Bf5'}]},
 {id:'alekhine', cat:'semi', n:{uk:'Захист Алехіна',en:'Alekhine’s Defence'}, m:'e4 Nf6',
  d:{uk:'Чорні провокують білих на просування пішаків, щоб потім атакувати центр.',en:'Black provokes White’s pawns forward in order to attack the center later.'},
  v:[{n:{uk:'Чотири пішаки',en:'Four Pawns'},m:'e4 Nf6 e5 Nd5 d4 d6 c4 Nb6 f4'}]},
 {id:'scandi', cat:'semi', n:{uk:'Скандинавський захист',en:'Scandinavian Defence'}, m:'e4 d5',
  d:{uk:'Чорні відразу вимагають обміну центрального пішака.',en:'Black immediately challenges the e4 pawn.'},
  v:[{n:{uk:'Головна лінія',en:'Main line'},m:'e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6'}]},
 {id:'qg', cat:'gambit', n:{uk:'Ферзевий гамбіт',en:'Queen’s Gambit'}, m:'d4 d5 c4',
  d:{uk:'Білі пропонують пішак c4 заради контролю центру. Це не справжня жертва.',en:'White offers the c-pawn to control the center. It is not a true sacrifice.'},
  v:[{n:{uk:'Прийнятий',en:'Accepted'},m:'d4 d5 c4 dxc4 Nf3 Nf6 e3 e6 Bxc4'},{n:{uk:'Відхилений',en:'Declined'},m:'d4 d5 c4 e6 Nc3 Nf6 Bg5 Be7'}]},
 {id:'kg', cat:'gambit', n:{uk:'Королівський гамбіт',en:'King’s Gambit'}, m:'e4 e5 f4',
  d:{uk:'Романтичний дебют: білі жертвують пішак заради швидкої атаки.',en:'A romantic opening: White sacrifices a pawn for a fast attack.'},
  v:[{n:{uk:'Прийнятий',en:'Accepted'},m:'e4 e5 f4 exf4 Nf3 g5 h4 g4 Ne5'},{n:{uk:'Відхилений',en:'Declined'},m:'e4 e5 f4 Bc5 Nf3 d6 c3'}]},
 {id:'london', cat:'closed', n:{uk:'Лондонська система',en:'London System'}, m:'d4 d5 Nf3 Nf6 Bf4',
  d:{uk:'Простий у вивченні дебют зі стабільною схемою розвитку.',en:'Easy to learn, with a stable development scheme.'},
  v:[{n:{uk:'Основна схема',en:'Main setup'},m:'d4 d5 Nf3 Nf6 Bf4 e6 e3 c5 c3 Nc6'},{n:{uk:'Проти Індійської',en:'Versus King’s Indian'},m:'d4 Nf6 Nf3 g6 Bf4 Bg7 e3 d6'}]},
 {id:'slav', cat:'closed', n:{uk:'Слов’янський захист',en:'Slav Defence'}, m:'d4 d5 c4 c6',
  d:{uk:'Чорні тримають центр і зберігають слона c8 активним.',en:'Black holds the center and keeps the c8 bishop active.'},
  v:[{n:{uk:'Основний варіант',en:'Main line'},m:'d4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 a4 Bf5'}]},
 {id:'english', cat:'flank', n:{uk:'Англійський початок',en:'English Opening'}, m:'c4',
  d:{uk:'Гнучкий флангований дебют: білі контролюють центр здалеку.',en:'A flexible flank opening: White controls the center from a distance.'},
  v:[{n:{uk:'Симетричний',en:'Symmetrical'},m:'c4 c5 Nc3 Nc6 g3 g6 Bg2 Bg7'},{n:{uk:'Зворотний Сицилійський',en:'Reversed Sicilian'},m:'c4 e5 Nc3 Nf6 Nf3 Nc6 g3 d5 cxd5 Nxd5'}]},
 {id:'reti', cat:'flank', n:{uk:'Початок Рéті',en:'Réti Opening'}, m:'Nf3 d5 c4',
  d:{uk:'Гіпермодерністський дебют: центр атакується фігурами і фіанкетто.',en:'A hypermodern opening: the center is attacked with pieces and fianchettos.'},
  v:[{n:{uk:'Основний варіант',en:'Main line'},m:'Nf3 d5 c4 e6 g3 Nf6 Bg2 Be7 O-O O-O'}]},
 {id:'kid', cat:'indian', n:{uk:'Староіндійський захист',en:'King’s Indian Defence'}, m:'d4 Nf6 c4 g6 Nc3 Bg7 e4 d6',
  d:{uk:'Чорні віддають центр, а потім атакують його з флангів. Багато гострої гри.',en:'Black concedes the center and then strikes at it from the flanks. Lots of sharp play.'},
  v:[{n:{uk:'Класичний',en:'Classical'},m:'d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5'},{n:{uk:'Саме́ш',en:'Sämisch'},m:'d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f3 O-O Be3'}]},
 {id:'nimzo', cat:'indian', n:{uk:'Захист Німцовича',en:'Nimzo-Indian Defence'}, m:'d4 Nf6 c4 e6 Nc3 Bb4',
  d:{uk:'Чорні зв’язують коня c3 й боряться за поле e4.',en:'Black pins the c3 knight and fights for e4.'},
  v:[{n:{uk:'Класичний',en:'Classical'},m:'d4 Nf6 c4 e6 Nc3 Bb4 Qc2 O-O a3 Bxc3 Qxc3'},{n:{uk:'Рубінштейн',en:'Rubinstein'},m:'d4 Nf6 c4 e6 Nc3 Bb4 e3 O-O Bd3 d5'}]},
 {id:'grunfeld', cat:'indian', n:{uk:'Захист Грюнфельда',en:'Grünfeld Defence'}, m:'d4 Nf6 c4 g6 Nc3 d5',
  d:{uk:'Чорні дозволяють білим великий центр, щоб потім його атакувати.',en:'Black allows White a big center in order to attack it.'},
  v:[{n:{uk:'Обмінний варіант',en:'Exchange'},m:'d4 Nf6 c4 g6 Nc3 d5 cxd5 Nxd5 e4 Nxc3 bxc3 Bg7'}]}
];
