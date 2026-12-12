export type Lang = 'en' | 'ru';

// Text for the quiz screens. The personality test uses 'en'; the compatibility
// test uses 'ru'. Keep the two objects in the same shape.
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
    selectMushroom: 'Select mushroom',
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
    selectMushroom: 'Выберите гриб',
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
