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
  },
} as const;
