export type Lang = 'en' | 'ru' | 'nl';

// Text for the quiz screens. The personality test follows the language setting
// (en or nl); the compatibility test uses 'ru'. Keep the objects in the same shape.
export const QUIZ_TEXT = {
  en: {
    questionEyebrow: (n: number, total: number) => `Question ${n} of ${total}`,
    loadingTitle: 'Identifying personality, calculating...',
    loadingSubtitle: 'Please hold your clay still',
    revealEyebrow: "It's a match!",
    revealMessage: (name: string) =>
      `You and ${name} are basically the same clay. Friendship: officially founded.`,
    retake: 'Take Again',
    back: 'Back to Mushrooms',
    backToMushroom: (name: string) => `Back to ${name}`,
  },
  ru: {
    questionEyebrow: (n: number, total: number) => `Вопрос ${n} из ${total}`,
    loadingTitle: 'Считаем совместимость...',
    loadingSubtitle: 'Пожалуйста, не двигайтесь: ваша глина ещё сохнет',
    revealEyebrow: 'Вы совместимы!',
    revealMessage: (name: string) =>
      `Вы и ${name} почти из одной глины. Дружба официально основана.`,
    retake: 'Пройти ещё раз',
    back: 'Назад к грибам',
    backToMushroom: (name: string) => `Назад к грибу ${name}`,
  },
  nl: {
    questionEyebrow: (n: number, total: number) => `Vraag ${n} van ${total}`,
    loadingTitle: 'Persoonlijkheid herkennen, even rekenen...',
    loadingSubtitle: 'Hou je klei alsjeblieft stil',
    revealEyebrow: 'Het is een match!',
    revealMessage: (name: string) =>
      `Jij en ${name} zijn van dezelfde klei gemaakt. Vriendschap: officieel gesticht.`,
    retake: 'Nog een keer',
    back: 'Terug naar de paddenstoelen',
    backToMushroom: (name: string) => `Terug naar ${name}`,
  },
} as const;

// The Russian test ends with one of these. The result screen picks one at random.
export const REVEAL_MESSAGES_RU = [
  'Я – это ты. Ты – это гриб. И никого не надо нам!',
  'Огрибенная удача!',
  'С Новым грибом!',
];

export const LANGUAGES: { code: Lang; label: string }[] = [
  { code: 'en', label: 'English' },
  { code: 'ru', label: 'Русский' },
  { code: 'nl', label: 'Nederlands' },
];

// Text for the page around the quizzes (header, cards, dialogs).
// Mushroom names, descriptions and quiz questions are content, not UI, so they are not here.
export const UI_TEXT = {
  en: {
    searchPlaceholder: 'Search',
    findMyMushroomLink: 'Not sure',
    gridEmpty: 'No mushrooms match that name. Try a different search.',
    sold: 'Sold',
    startTest: 'Take the Personality Test',
    soldMessage: 'This mushroom has already found its person.',
    markAvailable: 'Mark Available',
    markSold: 'Mark Sold',
    matchTitle: 'What are you like?',
    matchSubtitle: (n: number) =>
      `Pick at least 3 traits and we'll find your closest clay match — ${n} selected`,
    findMyMushroomButton: 'Find my mushroom',
    matchLoadingSubtitle: 'Comparing your traits to every mushroom in the patch',
    resultsTitle: 'Your top matches',
    resultsSubtitle: 'Ranked by shared personality traits',
    sharedTraits: (shared: number, total: number) => `${shared} of ${total} traits shared`,
    resultsEmpty: 'No overlap found with those traits — try picking a different mix.',
    close: 'Close',
    filters: 'Filters',
    filterButton: 'Filter',
    hideSold: 'Hide sold mushrooms',
    hideSoldHint: 'They stay in the catalog. They just do not show in the list.',
    settings: 'Settings',
    language: 'Language',
    bookkeeping: 'Bookkeeping',
    back: 'Back',
    colMushroom: 'Mushroom',
    colPrice: 'Price (€)',
    colPayment: 'Payment',
    selectMushroom: 'Select item',
    payCard: 'Card',
    payCash: 'Cash',
    addDay: 'Add day',
    addEntry: 'Add entry',
    colDate: 'Date',
    deleteRecord: 'Delete entry',
    deleteItem: 'Remove item',
    bags: 'Bags',
    addItem: 'Add item',
    other: 'Other',
    otherPlaceholder: 'Other: describe it',
    deleteDay: 'Delete day',
    confirmDeleteDay: 'Delete this day and all its entries?',
    noDays: 'No days yet. Add a market day, then add its sales.',
  },
  ru: {
    searchPlaceholder: 'Поиск',
    findMyMushroomLink: 'Не уверен',
    gridEmpty: 'Грибов с таким именем нет. Попробуйте другой запрос.',
    sold: 'Продан',
    startTest: 'Пройти тест на совместимость',
    soldMessage: 'Этот гриб уже нашёл своего человека.',
    markAvailable: 'Сделать доступным',
    markSold: 'Отметить проданным',
    matchTitle: 'Какие вы?',
    matchSubtitle: (n: number) =>
      `Выберите минимум 3 черты, и мы найдём ближайшего глиняного друга — выбрано: ${n}`,
    findMyMushroomButton: 'Найти мой гриб',
    matchLoadingSubtitle: 'Сравниваем ваши черты со всеми грибами на поляне',
    resultsTitle: 'Ваши лучшие совпадения',
    resultsSubtitle: 'По числу общих черт',
    sharedTraits: (shared: number, total: number) => `Общих черт: ${shared} из ${total}`,
    resultsEmpty: 'Совпадений не найдено — попробуйте выбрать другие черты.',
    close: 'Закрыть',
    filters: 'Фильтры',
    filterButton: 'Фильтр',
    hideSold: 'Скрыть проданные грибы',
    hideSoldHint: 'Они не удаляются. Их просто нет в списке.',
    settings: 'Настройки',
    language: 'Язык',
    bookkeeping: 'Бухгалтерия',
    back: 'Назад',
    colMushroom: 'Гриб',
    colPrice: 'Цена (€)',
    colPayment: 'Оплата',
    selectMushroom: 'Выберите позицию',
    payCard: 'Картой',
    payCash: 'Наличными',
    addDay: 'Добавить день',
    addEntry: 'Добавить запись',
    colDate: 'Дата',
    deleteRecord: 'Удалить запись',
    deleteItem: 'Убрать позицию',
    bags: 'Пакеты',
    addItem: 'Добавить позицию',
    other: 'Другое',
    otherPlaceholder: 'Другое: опишите',
    deleteDay: 'Удалить день',
    confirmDeleteDay: 'Удалить этот день и все его записи?',
    noDays: 'Дней пока нет. Добавьте день на рынке, затем его продажи.',
  },
  nl: {
    searchPlaceholder: 'Zoeken',
    findMyMushroomLink: 'Weet ik niet',
    gridEmpty: 'Geen paddenstoelen met die naam. Probeer een andere zoekopdracht.',
    sold: 'Verkocht',
    startTest: 'Doe de persoonlijkheidstest',
    soldMessage: 'Deze paddenstoel heeft zijn mens al gevonden.',
    markAvailable: 'Markeer als beschikbaar',
    markSold: 'Markeer als verkocht',
    matchTitle: 'Hoe ben jij?',
    matchSubtitle: (n: number) =>
      `Kies minstens 3 eigenschappen en we zoeken je dichtstbijzijnde kleimatch — ${n} gekozen`,
    findMyMushroomButton: 'Vind mijn paddenstoel',
    matchLoadingSubtitle: 'We vergelijken je eigenschappen met alle paddenstoelen in het bos',
    resultsTitle: 'Jouw beste matches',
    resultsSubtitle: 'Gerangschikt op gedeelde eigenschappen',
    sharedTraits: (shared: number, total: number) => `${shared} van ${total} eigenschappen gedeeld`,
    resultsEmpty: 'Geen overlap gevonden met die eigenschappen — probeer een andere mix.',
    close: 'Sluiten',
    filters: 'Filters',
    filterButton: 'Filter',
    hideSold: 'Verberg verkochte paddenstoelen',
    hideSoldHint: 'Ze blijven in de catalogus. Ze staan alleen niet in de lijst.',
    settings: 'Instellingen',
    language: 'Taal',
    bookkeeping: 'Boekhouding',
    back: 'Terug',
    colMushroom: 'Paddenstoel',
    colPrice: 'Prijs (€)',
    colPayment: 'Betaling',
    selectMushroom: 'Kies een item',
    payCard: 'Pin',
    payCash: 'Contant',
    addDay: 'Dag toevoegen',
    addEntry: 'Verkoop toevoegen',
    colDate: 'Datum',
    deleteRecord: 'Verkoop verwijderen',
    deleteItem: 'Item verwijderen',
    bags: 'Zakjes',
    addItem: 'Item toevoegen',
    other: 'Anders',
    otherPlaceholder: 'Anders: beschrijf het',
    deleteDay: 'Dag verwijderen',
    confirmDeleteDay: 'Deze dag en alle verkopen verwijderen?',
    noDays: 'Nog geen dagen. Voeg een marktdag toe en daarna de verkopen.',
  },
} as const;

// Trait words stay English in the data (matching uses them); this only changes
// what is shown on screen.
export const TRAIT_RU: Record<string, string> = {
  confident: 'уверенный', playful: 'игривый', sassy: 'дерзкий', energetic: 'энергичный',
  silly: 'дурашливый', surprised: 'удивлённый', alert: 'настороженный', curious: 'любопытный',
  cheerful: 'жизнерадостный', happy: 'счастливый', friendly: 'дружелюбный', sweet: 'милый',
  gentle: 'нежный', cozy: 'уютный', calm: 'спокойный', serene: 'безмятежный',
  sleepy: 'сонный', dreamy: 'мечтательный', chill: 'расслабленный', quiet: 'тихий',
  mysterious: 'загадочный', wise: 'мудрый', grumpy: 'ворчливый', stubborn: 'упрямый',
  serious: 'серьёзный', angry: 'сердитый', sad: 'грустный', frustrated: 'раздражённый',
  nervous: 'нервный', quirky: 'чудаковатый',
};

export const GROUP_RU: Record<string, string> = {
  'Bold & Energetic': 'Смелые и энергичные',
  'Warm & Social': 'Тёплые и общительные',
  'Calm & Grounded': 'Спокойные и уравновешенные',
  'Careful & Steady': 'Осторожные и стойкие',
};

export const TRAIT_NL: Record<string, string> = {
  confident: 'zelfverzekerd', playful: 'speels', sassy: 'brutaal', energetic: 'energiek',
  silly: 'gek', surprised: 'verrast', alert: 'alert', curious: 'nieuwsgierig',
  cheerful: 'vrolijk', happy: 'blij', friendly: 'vriendelijk', sweet: 'lief',
  gentle: 'zachtaardig', cozy: 'gezellig', calm: 'rustig', serene: 'sereen',
  sleepy: 'slaperig', dreamy: 'dromerig', chill: 'relaxed', quiet: 'stil',
  mysterious: 'mysterieus', wise: 'wijs', grumpy: 'chagrijnig', stubborn: 'koppig',
  serious: 'serieus', angry: 'boos', sad: 'verdrietig', frustrated: 'gefrustreerd',
  nervous: 'zenuwachtig', quirky: 'eigenzinnig',
};

export const GROUP_NL: Record<string, string> = {
  'Bold & Energetic': 'Stoer en energiek',
  'Warm & Social': 'Warm en sociaal',
  'Calm & Grounded': 'Rustig en nuchter',
  'Careful & Steady': 'Voorzichtig en standvastig',
};

// Shown trait and group words per language. English shows the data words as they are.
export const TRAIT_LABELS: Partial<Record<Lang, Record<string, string>>> = { ru: TRAIT_RU, nl: TRAIT_NL };
export const GROUP_LABELS: Partial<Record<Lang, Record<string, string>>> = { ru: GROUP_RU, nl: GROUP_NL };
