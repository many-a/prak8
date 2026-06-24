export type MatchSortTask = {
  question: string;
  answer: string;
};

export type ChoiceOption = {
  id: string;
  label: string;
  isCorrect: boolean;
};

export type QuizItem =
  | {
      id: number;
      type: 'M' | 'S';
      title: string;
      tasks: MatchSortTask[];
    }
  | {
      id: number;
      type: 'SC' | 'MC';
      title: string;
      question: string;
      options: ChoiceOption[];
    };

export const quizData: QuizItem[] = [
  {
    id: 1,
    type: 'M',
    title: 'Сопоставьте модель автомобиля и страну бренда.',
    tasks: [
      { question: 'Toyota Corolla', answer: 'Япония' },
      { question: 'Ford Mustang', answer: 'США' },
      { question: 'BMW M3', answer: 'Германия' },
      { question: 'Renault Clio', answer: 'Франция' },
    ],
  },
  {
    id: 2,
    type: 'M',
    title: 'Сопоставьте тип кузова и его описание.',
    tasks: [
      { question: 'Седан', answer: 'Отдельный багажник и четыре двери' },
      { question: 'Хэтчбек', answer: 'Короткий задний свес и дверь багажника вместе со стеклом' },
      { question: 'Универсал', answer: 'Удлинённая крыша и увеличенный багажный отсек' },
      { question: 'Купе', answer: 'Обычно две двери и спортивный силуэт' },
    ],
  },
  {
    id: 3,
    type: 'S',
    title: 'Расположите автомобили по возрастанию мощности двигателя.',
    tasks: [
      { question: 'Toyota Corolla 1.6', answer: '1' },
      { question: 'Mazda 6 2.5', answer: '2' },
      { question: 'BMW M340i', answer: '3' },
      { question: 'Porsche 911 Turbo S', answer: '4' },
    ],
  },
  {
    id: 4,
    type: 'S',
    title: 'Расположите этапы покупки автомобиля в логическом порядке.',
    tasks: [
      { question: 'Определить бюджет и требования', answer: '1' },
      { question: 'Сравнить подходящие варианты', answer: '2' },
      { question: 'Провести тест-драйв', answer: '3' },
      { question: 'Оформить сделку и документы', answer: '4' },
    ],
  },
  {
    id: 5,
    type: 'SC',
    title: 'Выберите один вариант ответа.',
    question: 'Какой привод чаще всего используется у классических внедорожников для лучшей проходимости?',
    options: [
      { id: 'a', label: 'Полный привод', isCorrect: true },
      { id: 'b', label: 'Передний привод', isCorrect: false },
      { id: 'c', label: 'Задний привод без блокировок', isCorrect: false },
      { id: 'd', label: 'Ременной привод', isCorrect: false },
    ],
  },
  {
    id: 6,
    type: 'MC',
    title: 'Выберите несколько вариантов ответа.',
    question: 'Какие действия помогают продлить срок службы автомобиля?',
    options: [
      { id: 'a', label: 'Регулярно менять моторное масло', isCorrect: true },
      { id: 'b', label: 'Игнорировать посторонние шумы', isCorrect: false },
      { id: 'c', label: 'Следить за давлением в шинах', isCorrect: true },
      { id: 'd', label: 'Использовать неподходящее топливо', isCorrect: false },
      { id: 'e', label: 'Проходить плановое ТО', isCorrect: true },
    ],
  },
];
