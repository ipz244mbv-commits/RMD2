import type { ContactItem, NewsItem } from '../types/navigation';

const newsThemes = [
  'Мобільна розробка',
  'UI/UX дизайн',
  'Реактивна архітектура',
  'Оптимізація продуктивності',
  'Віртуалізація списків',
  'Навігація застосунку',
];

const newsSources = ['ZTU Mobile Lab', 'Campus Tech', 'RN Digest', 'Expo Weekly'];

export const createNewsBatch = (offset: number, count: number): NewsItem[] =>
  Array.from({ length: count }, (_, index) => {
    const absoluteIndex = offset + index + 1;

    return {
      id: `news-${absoluteIndex}`,
      title: `Новина ${absoluteIndex}: ${newsThemes[index % newsThemes.length]}`,
      description:
        'Короткий опис демонструє роботу FlatList із віртуалізацією, оновленням жестом та підвантаженням нових елементів.',
      image: `https://images.unsplash.com/photo-${1573164713988 + absoluteIndex}?auto=format&fit=crop&w=900&q=80`,
      category: newsThemes[(absoluteIndex - 1) % newsThemes.length],
      publishedAt: new Date(2026, 3, Math.min(28, absoluteIndex)).toLocaleDateString('uk-UA'),
      source: newsSources[(absoluteIndex - 1) % newsSources.length],
    };
  });

export const initialNews = createNewsBatch(0, 10);

export const totalNewsCount = 40;

export const contactsSections = [
  {
    title: 'Викладачі',
    data: [
      {
        id: 'contact-1',
        name: 'Іван Петренко',
        role: 'Керівник лабораторії',
        phone: '+380 67 111 22 33',
        email: 'ivan.petrenko@ztu.edu.ua',
      },
      {
        id: 'contact-2',
        name: 'Олена Коваль',
        role: 'Старший викладач',
        phone: '+380 50 222 33 44',
        email: 'olena.koval@ztu.edu.ua',
      },
    ],
  },
  {
    title: 'Студенти',
    data: [
      {
        id: 'contact-3',
        name: 'Андрій Мельник',
        role: 'Група ІПЗ-21-1',
        phone: '+380 73 333 44 55',
        email: 'andrii.melnyk@stu.ztu.edu.ua',
      },
      {
        id: 'contact-4',
        name: 'Марія Шевчук',
        role: 'Група ІПЗ-21-1',
        phone: '+380 93 444 55 66',
        email: 'maria.shevchuk@stu.ztu.edu.ua',
      },
      {
        id: 'contact-5',
        name: 'Денис Бойко',
        role: 'Група ІПЗ-21-2',
        phone: '+380 95 555 66 77',
        email: 'denys.boiko@stu.ztu.edu.ua',
      },
    ],
  },
  {
    title: 'Підтримка',
    data: [
      {
        id: 'contact-6',
        name: 'Технічна служба',
        role: 'Кампус 24/7',
        phone: '+380 44 777 88 99',
        email: 'support@ztu.edu.ua',
      },
    ],
  },
] satisfies Array<{ title: string; data: ContactItem[] }>;

export const drawerProfile = {
  fullName: 'Богдан Макарчук',
  group: 'ІПЗ-24-4',
  avatar: '/photos/avatar.jpg'
};