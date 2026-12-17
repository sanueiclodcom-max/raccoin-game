// Общие правила игры: используются и в браузере, и на сервере.
// Чтобы переименовать игру, поменяйте NAME и TICKER.
(function (root) {
  const GAME = {
    NAME: 'Raccoin',
    TICKER: 'RACC',
    LEVELS: [
      ['Новичок', 0], ['Стажёр', 5e3], ['Менеджер', 25e3], ['Директор', 1e5], ['Бизнесмен', 5e5],
      ['Магнат', 2e6], ['Олигарх', 1e7], ['Миллиардер', 5e7], ['Легенда', 2.5e8], ['Енот-император', 1e9]
    ],
    CATS: ['Бизнес', 'Рынки', 'Команда', 'Особые'],
    // id, категория, название, цена, доход в час, нужен уровень
    CARDS: [
      ['lemon', 'Бизнес', 'Лимонадный ларёк', 100, 10, 0], ['shawa', 'Бизнес', 'Шаурмичная', 500, 45, 0],
      ['coffee', 'Бизнес', 'Сеть кофеен', 2500, 180, 1], ['mall', 'Бизнес', 'Торговый центр', 15000, 900, 3],
      ['bank', 'Бизнес', 'Собственный банк', 120000, 6000, 5],
      ['gold', 'Рынки', 'Золото', 300, 25, 0], ['oil', 'Рынки', 'Нефть', 2000, 140, 1],
      ['fx', 'Рынки', 'Валютный рынок', 8000, 500, 2], ['ipo', 'Рынки', 'IPO компании', 60000, 3200, 4],
      ['space', 'Рынки', 'Космические акции', 400000, 18000, 6],
      ['intern', 'Команда', 'Стажёр-енот', 150, 12, 0], ['dev', 'Команда', 'Программисты', 3000, 200, 1],
      ['mkt', 'Команда', 'Маркетологи', 12000, 700, 2], ['ceo', 'Команда', 'Топ-менеджер', 90000, 4500, 4],
      ['yt', 'Особые', 'Блог про енотов', 5000, 320, 2], ['ai', 'Особые', 'Свой ИИ-стартап', 250000, 12000, 5],
      ['moon', 'Особые', 'База на Луне', 2000000, 80000, 7]
    ],
    DAILY: [500, 1000, 2000, 3000, 4500, 6000, 8000, 10000],
    REF_BONUS: 5000,          // монет пригласившему и приглашённому
    REF_BONUS_PREMIUM: 15000, // если у друга Telegram Premium
    REF_TAP: 1,               // +1 к силе тапа за каждого друга
    REF_TAP_MAX: 100,
    TASK_BONUS: 10000,        // за подписку на канал
    GAME_PLAYS: 5,            // попыток в день на каждую мини-игру
    GAME_MAX: { catch: 3000, memory: 3000, react: 3000, run: 3000 },
    MAX_TAPS_PER_SEC: 15,
    OFFLINE_HOURS: 3,
    // Награды за прогресс: id, название, описание, сколько монет заработать всего, сообщений в день
    REWARDS: [
      ['translator', 'Бот-переводчик', 'Переводит любой текст на нужный язык прямо в Telegram', 1e4, 20],
      ['helper', 'Бот-помощник', 'Отвечает на вопросы, пишет тексты, подсказывает идеи', 1e7, 50],
      ['agent', 'Личный ИИ-агент', 'Разбирает задачи по шагам, составляет планы и помогает с делами', 5e7, 100]
    ],
    // Колесо удачи раз в сутки: подпись, монеты (0 — полная энергия), шанс, цвет сектора
    WHEEL: [['1K', 1000, 30, '#3a2f25'], ['5K', 5000, 22, '#4d3a24'], ['⚡', 0, 18, '#2d3b2a'], ['25K', 25000, 14, '#5a4124'],
      ['100K', 100000, 8, '#6b4a1f'], ['10K', 10000, 5, '#3a2f25'], ['250K', 250000, 2.5, '#8a5a16'], ['1M', 1000000, 0.5, '#b7741a']],
    WHEEL_HOURS: 24,
    CIPHER_REWARD: 1000000,   // шифр дня (азбука Морзе)
    COMBO_REWARD: 5000000,    // комбо дня: угадать 3 карточки
    COMBO_TRIES: 3,           // попыток угадать комбо в день
    // Рулетка: ставки на монеты, крутить можно сколько угодно раз — выигрыш решает сервер
    ROUL_MIN_BET: 100,
    ROUL_MAX_BET: 10000000,
    ROUL_RED: [1, 3, 5, 7, 9, 12, 14, 16, 18, 19, 21, 23, 25, 27, 30, 32, 34, 36],
    // Авиатор: множитель растёт как e^(K*t) — та же формула, что и на сервере
    AVIATOR_K: 0.12,
    AVIATOR_EDGE: 0.02,
    // Камнепад: камень проходит ряды штырьков — та же формула (биномиальное распределение), что и на сервере
    CAMN_MIN_BET: 100,
    CAMN_MAX_BET: 10000000,
    CAMN_ROWS: 10,
    CAMN_MULT: [14, 7, 3, 1.4, 0.3, 0.15, 0.3, 1.4, 3, 7, 14],
    // Енот: 3 барабана, считается только средняя линия — три одинаковых символа подряд
    RACCOON_MIN_BET: 100,
    RACCOON_MAX_BET: 10000000,
    RACCOON_SYMS: ['🍒', '🍋', '🔔', '💎', '7️⃣', '🦝'],
    RACCOON_W: [30, 25, 20, 15, 7, 3],          // вес символа на барабане (чем больше — тем чаще выпадает)
    RACCOON_MULT: [10, 15, 25, 50, 100, 250],   // выплата за 3 одинаковых подряд
    // Енот Делюкс: поле 6x6, считаем количество символа 🦝 по всему полю (без линий)
    RD_MIN_BET: 100,
    RD_MAX_BET: 10000000,
    RD_CELLS: 36,
    RD_RACC_P: 0.05,          // вероятность, что клетка окажется енотом
    RD_MULT_P: 0.08,          // вероятность, что за прокрут выпадет ОДНА клетка-множитель (не больше одной)
    RD_MULT_VALUES: [1, 5, 10, 20, 50],
    RD_MULT_W: [40, 28, 18, 10, 4],   // чем крупнее множитель — тем реже
    // 21 (блэкджек): бесконечная колода, карта берётся независимо; против дилера, дилер берёт до 17+
    BJ_MIN_BET: 100,
    BJ_MAX_BET: 10000000,
    // Баккара: игрок/банкир/ничья, стандартные правила добора третьей карты
    BAC_MIN_BET: 100,
    BAC_MAX_BET: 10000000,
    // Кости: сумма двух костей — меньше 7 / ровно 7 / больше 7
    DICE_MIN_BET: 100,
    DICE_MAX_BET: 10000000,
    DICE_UNDER_MULT: 2.2,
    DICE_OVER_MULT: 2.2,
    DICE_SEVEN_MULT: 5.5,
    // Статусы персонажа: название, нужно опыта (XP), значок, бонусы (накопительные):
    // % к доходу в час, +часов офлайн-дохода, +к лимиту энергии.
    // Опыт даётся за вложения в развитие (прокачка и карточки) и за достижения — не за выигрыши в играх.
    STATUSES: [
      ['Новичок', 0, '🦝', 0, 0, 0],
      ['Работник', 100, '🧰', 0, 1, 0],
      ['Специалист', 1000, '🛠️', 5, 1, 0],
      ['Менеджер', 5000, '📋', 5, 1, 500],
      ['Директор', 25000, '💼', 10, 1, 500],
      ['Лидер', 100000, '🏅', 10, 3, 500],
      ['VIP', 500000, '💎', 15, 3, 500],
      ['VIP Elite', 2000000, '👑', 15, 3, 1500],
      ['Легенда', 10000000, '🌟', 20, 4, 1500]
    ],
    XP_PER_SPENT: 100,        // 1 опыт за каждые 100 монет, вложенных в развитие
    // Достижения: id, значок, название, условие, опыт (все — за развитие, не за выигрыши)
    ACHIEVEMENTS: [
      ['card1', '🍋', 'Первый бизнес', 'Купить любую карточку дохода', 20],
      ['cards25', '🏪', 'Деловой енот', '25 уровней карточек в сумме', 200],
      ['cards100', '🏙️', 'Империя', '100 уровней карточек в сумме', 2000],
      ['allcards', '🗂️', 'Коллекционер', 'Все карточки хотя бы 1-го уровня', 5000],
      ['tap10', '👊', 'Сильная лапа', 'Мультитап 10-го уровня', 300],
      ['en10', '🔋', 'Выносливый', 'Лимит энергии 10-го уровня', 300],
      ['regen10', '⚡', 'Быстрая зарядка', 'Скорость энергии 10-го уровня', 300],
      ['pph10k', '📈', 'Пассивный доход', '10 000 монет в час без бонусов статуса', 1000],
      ['pph1k', '💰', 'Свой доход', '1 000 монет в час без бонусов статуса', 50],
      ['pph100k', '🏦', 'Магнат', '100 000 монет в час без бонусов статуса', 10000]
    ],
    // Гардероб енота. Простые и редкие вещи — за игровые монеты; эксклюзивы — за Telegram Stars.
    // Слоты: одежда, голова, глаза, шея, в лапе, сияние. Надеть можно по одной вещи на слот.
    WARD_SLOTS: [['body', 'Одежда'], ['head', 'Голова'], ['eyes', 'Глаза'], ['neck', 'Шея'], ['hand', 'В лапе'], ['aura', 'Сияние']],
    WARD_MAX_LVL: 5,          // простую одежду можно прокачать до 5-го уровня: +1% к доходу в час за уровень
    // id, слот, значок, название, тип (simple | rare | stars), цена (монеты; для stars — звёзды),
    // нужен статус (номер в STATUSES), бонус редкой вещи % к доходу, тираж (только для stars)
    // Эксклюзивы за звёзды — только внешний вид: монет и бонусов к доходу не дают.
    WARDROBE: [
      ['tee', 'body', '👕', 'Футболка', 'simple', 2500, 0, 0],
      ['tank', 'body', '🎽', 'Спортивная майка', 'simple', 5000, 0, 0],
      ['vest', 'body', '🦺', 'Рабочий жилет', 'simple', 7000, 0, 0],
      ['labcoat', 'body', '🥼', 'Халат учёного', 'simple', 9000, 0, 0],
      ['coat', 'body', '🧥', 'Пальто', 'simple', 20000, 0, 0],
      ['cap', 'head', '🧢', 'Кепка', 'simple', 2000, 0, 0],
      ['sunhat', 'head', '👒', 'Шляпа', 'simple', 6000, 0, 0],
      ['helmet', 'head', '⛑️', 'Каска', 'simple', 10000, 0, 0],
      ['tophat', 'head', '🎩', 'Цилиндр', 'simple', 15000, 0, 0],
      ['glasses', 'eyes', '👓', 'Очки', 'simple', 3000, 0, 0],
      ['shades', 'eyes', '🕶️', 'Тёмные очки', 'simple', 12000, 0, 0],
      ['goggles', 'eyes', '🥽', 'Очки-маска', 'simple', 18000, 0, 0],
      ['bow', 'neck', '🎀', 'Бант', 'simple', 3500, 0, 0],
      ['scarf', 'neck', '🧣', 'Шарф', 'simple', 4000, 0, 0],
      ['tie', 'neck', '👔', 'Галстук', 'simple', 6000, 0, 0],
      ['coffee', 'hand', '☕', 'Кофе', 'simple', 1500, 0, 0],
      ['umbrella', 'hand', '🌂', 'Зонт', 'simple', 5000, 0, 0],
      ['bag', 'hand', '💼', 'Портфель', 'simple', 8000, 0, 0],
      ['phone', 'hand', '📱', 'Смартфон', 'simple', 12000, 0, 0],
      ['guitar', 'hand', '🎸', 'Гитара', 'simple', 25000, 0, 0],
      ['kimono', 'body', '🥋', 'Кимоно мастера', 'rare', 800000, 3, 6],
      ['grad', 'head', '🎓', 'Шапка магистра', 'rare', 1000000, 2, 8],
      ['medal', 'neck', '🏅', 'Медаль лидера', 'rare', 3000000, 5, 10],
      ['crown', 'head', '👑', 'Корона', 'rare', 5000000, 4, 12],
      ['diamond', 'hand', '💎', 'Бриллиант', 'rare', 20000000, 6, 15],
      ['halo', 'aura', '✨', 'Золотое сияние', 'rare', 50000000, 7, 20],
      ['rocket', 'hand', '🚀', 'Личная ракета', 'stars', 100, 0, 0, 1000],
      ['trophy', 'hand', '🏆', 'Кубок чемпиона', 'stars', 150, 0, 0, 500],
      ['fire', 'aura', '🔥', 'Огненная аура', 'stars', 200, 0, 0, 500],
      ['rainbow', 'aura', '🌈', 'Радужное сияние', 'stars', 300, 0, 0, 300],
      ['starcrown', 'head', '🌟', 'Звёздный венец', 'stars', 500, 0, 0, 100],
      // Люкс-коллекция за звёзды (LUX_IDS)
      ['monocle', 'eyes', '🧐', 'Золотой монокль', 'stars', 25, 0, 0, 1000],
      ['champagne', 'hand', '🍾', 'Шампанское', 'stars', 15, 0, 0, 1000],
      ['moneybag', 'hand', '💰', 'Мешок золота', 'stars', 35, 0, 0, 800],
      ['goldchain', 'neck', '⛓️', 'Золотая цепь', 'stars', 50, 0, 0, 1000],
      ['goldcap', 'head', '🧢', 'Золотая кепка', 'stars', 75, 0, 0, 500],
      ['pearls', 'neck', '📿', 'Жемчужное ожерелье', 'stars', 90, 0, 0, 500],
      ['watch', 'hand', '⌚', 'Золотые часы', 'stars', 60, 0, 0, 500],
      ['tux', 'body', '🤵', 'Смокинг', 'stars', 100, 0, 0, 500],
      ['diamondshades', 'eyes', '🕶️', 'Бриллиантовые очки', 'stars', 120, 0, 0, 300],
      ['furcoat', 'body', '🧥', 'Белая шуба', 'stars', 140, 0, 0, 200],
      ['goldrain', 'aura', '🪙', 'Золотой дождь', 'stars', 160, 0, 0, 200],
      ['supercar', 'hand', '🏎️', 'Спорткар', 'stars', 180, 0, 0, 150],
      ['goldsuit', 'body', '🥇', 'Золотой костюм', 'stars', 200, 0, 0, 100],
      ['diamondaura', 'aura', '💎', 'Бриллиантовое сияние', 'stars', 210, 0, 0, 100],
      ['yacht', 'hand', '🛥️', 'Яхта', 'stars', 225, 0, 0, 75],
      ['robe', 'body', '👘', 'Королевская мантия', 'stars', 240, 0, 0, 50],
      ['emperor', 'head', '👑', 'Императорская корона', 'stars', 250, 0, 0, 25]
    ],
    // Пополнение звёздного баланса в кошельке: [звёзд оплачено, бонусных звёзд].
    // Звёзды тратятся только на эксклюзивы енота — в монеты не превращаются и не выводятся.
    TOPUP_TIERS: [[25, 0], [50, 0], [100, 0], [250, 10], [500, 30], [1000, 80], [2500, 250], [5000, 750]],
    // Премиум-уровень кошелька по сумме всех пополнений
    SUPPORT_BADGES: [[1, '🤍', 'Raccoin Club'], [250, '🥈', 'Silver'], [1000, '🥇', 'Gold'], [5000, '🖤', 'Black']],
    LUX_IDS: ['champagne', 'monocle', 'moneybag', 'goldchain', 'watch', 'goldcap', 'pearls', 'tux', 'diamondshades', 'furcoat', 'goldrain', 'supercar', 'goldsuit', 'diamondaura', 'yacht', 'robe', 'emperor'],
    COMMISSION_PCT: 1         // комиссия платформы: 1% от каждого подтверждённого платежа звёздами, учитывается отдельно
  };

  GAME.cardLvl = (S, id) => (S.cards && S.cards[id]) || 0;
  GAME.cardCost = (c, lvl) => Math.round(c[3] * Math.pow(1.55, lvl));
  GAME.cardInc = (c, lvl) => Math.round(c[4] * Math.pow(1.12, lvl));
  // доход в час от карточек без бонуса статуса
  GAME.basePph = S => GAME.CARDS.reduce((s, c) => {
    let t = 0; const l = GAME.cardLvl(S, c[0]);
    for (let i = 0; i < l; i++) t += GAME.cardInc(c, i);
    return s + t;
  }, 0);
  GAME.tapCost = l => Math.round(500 * Math.pow(1.8, l));
  GAME.enCost = l => Math.round(1000 * Math.pow(1.9, l));
  GAME.regenCost = l => Math.round(2000 * Math.pow(2.1, l));
  // --- персонаж: достижения, опыт, статус (всё считается из прогресса, поэтому сервер проверяет это сам)
  GAME.achTest = (S, id) => {
    const lv = GAME.CARDS.map(c => GAME.cardLvl(S, c[0])), sum = lv.reduce((a, b) => a + b, 0);
    switch (id) {
      case 'card1': return sum >= 1;
      case 'cards25': return sum >= 25;
      case 'cards100': return sum >= 100;
      case 'allcards': return lv.every(l => l >= 1);
      case 'tap10': return (S.tapLvl || 0) >= 10;
      case 'en10': return (S.enLvl || 0) >= 10;
      case 'regen10': return (S.regenLvl || 0) >= 10;
      case 'pph10k': return GAME.basePph(S) >= 10000;
      case 'pph1k': return GAME.basePph(S) >= 1000;
      case 'pph100k': return GAME.basePph(S) >= 100000;
    }
    return false;
  };
  GAME.achDone = S => GAME.ACHIEVEMENTS.filter(a => GAME.achTest(S, a[0])).map(a => a[0]);
  // --- гардероб: S.ward = { id: уровень }, S.wear = { слот: id }
  GAME.wardItem = id => GAME.WARDROBE.find(w => w[0] === id);
  GAME.wardLvl = (S, id) => (S.ward && S.ward[id]) || 0;
  GAME.wardMax = w => (w[4] === 'simple' ? GAME.WARD_MAX_LVL : 1);
  GAME.wardCost = (w, lvl) => Math.round(w[5] * Math.pow(2.2, lvl)); // цена покупки (lvl=0) или улучшения до lvl+1
  GAME.wardBonus = (S, id) => { const w = GAME.wardItem(id), l = GAME.wardLvl(S, id); return !w || !l ? 0 : (w[4] === 'simple' ? l : w[7]); };
  GAME.wearPct = S => GAME.WARD_SLOTS.reduce((s, sl) => s + GAME.wardBonus(S, S.wear && S.wear[sl[0]]), 0);
  GAME.wardSpent = (prev, next) => {
    let s = 0;
    for (const w of GAME.WARDROBE) if (w[4] !== 'stars') for (let l = GAME.wardLvl(prev, w[0]); l < GAME.wardLvl(next, w[0]); l++) s += GAME.wardCost(w, l);
    return s;
  };
  // вложения в развитие (прокачка и карточки) — из них считается опыт
  GAME.devSpent = (prev, next) => {
    let s = 0;
    const step = (from, to, f) => { for (let l = from; l < to; l++) s += f(l); };
    step(prev.tapLvl || 0, next.tapLvl || 0, GAME.tapCost);
    step(prev.enLvl || 0, next.enLvl || 0, GAME.enCost);
    step(prev.regenLvl || 0, next.regenLvl || 0, GAME.regenCost);
    for (const c of GAME.CARDS) step(GAME.cardLvl(prev, c[0]), GAME.cardLvl(next, c[0]), l => GAME.cardCost(c, l));
    return s;
  };
  GAME.xp = S => Math.floor(GAME.devSpent({}, S) / GAME.XP_PER_SPENT) +
    GAME.ACHIEVEMENTS.reduce((s, a) => s + (GAME.achTest(S, a[0]) ? a[4] : 0), 0);
  GAME.statusIdx = S => { const x = GAME.xp(S); let i = 0; GAME.STATUSES.forEach((st, k) => { if (x >= st[1]) i = k; }); return i; };
  GAME.perks = S => { const st = GAME.STATUSES[GAME.statusIdx(S)]; return { pphPct: st[3], offH: st[4], energy: st[5] }; };
  GAME.pph = S => Math.round(GAME.basePph(S) * (1 + (GAME.perks(S).pphPct + GAME.wearPct(S)) / 100));
  GAME.offlineHours = S => GAME.OFFLINE_HOURS + GAME.perks(S).offH;
  GAME.tapPow = (S, friends) => 1 + (S.tapLvl || 0) + Math.min((friends || 0) * GAME.REF_TAP, GAME.REF_TAP_MAX);
  GAME.maxEn = S => 1000 + (S.enLvl || 0) * 500 + GAME.perks(S).energy;
  GAME.regen = S => 3 + (S.regenLvl || 0);
  // 21: ранг карты 1..13 (1=туз, 11=валет, 12=дама, 13=король); очки — как в обычном блэкджеке
  GAME.bjLabel = r => (r === 1 ? 'A' : r === 11 ? 'J' : r === 12 ? 'Q' : r === 13 ? 'K' : String(r));
  GAME.bjTotal = cards => {
    let total = 0, aces = 0;
    for (const r of cards) { const v = r >= 10 ? 10 : r; total += v; if (r === 1) aces++; }
    while (aces > 0 && total + 10 <= 21) { total += 10; aces--; }
    return total;
  };
  GAME.bjIsBlackjack = cards => cards.length === 2 && GAME.bjTotal(cards) === 21;
  // Баккара: очки карты (туз=1, 2-9=номинал, 10/валет/дама/король=0); сумма руки — последняя цифра
  GAME.bacVal = r => (r >= 10 ? 0 : r);
  GAME.bacTotal = cards => cards.reduce((s, r) => s + GAME.bacVal(r), 0) % 10;
  GAME.lvlIdx = total => { let i = 0; GAME.LEVELS.forEach((l, k) => { if (total >= l[1]) i = k; }); return i; };
  // сколько стоит перейти от уровней prev к уровням next
  // все траты монет между двумя состояниями: развитие + гардероб (сервер сверяет с балансом)
  GAME.spent = (prev, next) => GAME.devSpent(prev, next) + GAME.wardSpent(prev, next);
  GAME.supportBadge = S => { let b = null; for (const x of GAME.SUPPORT_BADGES) if ((S.supporter || 0) >= x[0]) b = x; return b; };
  GAME.fresh = () => ({ coins: 0, total: 0, energy: 1000, tapLvl: 0, enLvl: 0, regenLvl: 0, cards: {},
    refills: 3, refDay: '', streak: 0, lastClaim: '', lastClaimAt: 0, games: { day: '', plays: {} }, saved: Date.now(),
    wheelAt: 0, cipherDay: '', comboDay: '', comboTryDay: '', comboTries: 0, wallet: '',
    aviatorAmt: 0, aviatorCrash: 0, aviatorAt: 0, rdFreeSpins: 0, rdFreeStake: 0,
    bjAmt: 0, bjPlayer: [], bjDealer: [], ward: {}, wear: {}, supporter: 0, stars: 0 });

  if (typeof module !== 'undefined' && module.exports) module.exports = GAME;
  else root.GAME = GAME;
})(typeof globalThis !== 'undefined' ? globalThis : this);
