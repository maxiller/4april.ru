// Проекты портфолио. Картинки лежат в public/img/<slug>/: cover.jpg, 1.jpg, 2.jpg.
export interface Project {
  slug: string;
  category: 'Квартиры' | 'Дома' | 'Коммерция';
  title: string;
  place: string;
  year: number;
  area: string;
  cover: string;
  images: string[];
  text: string;
}

export const categories = ['Квартиры', 'Дома', 'Коммерция'] as const;

export const projects: Project[] = [
  { slug: 'kvartira-na-patriarshih', category: 'Квартиры', title: 'Квартира на Патриарших', place: 'Москва', year: 2026, area: '96 м²', cover: '/img/kvartira-na-patriarshih/cover.jpg', images: ['/img/kvartira-na-patriarshih/1.jpg', '/img/kvartira-na-patriarshih/2.jpg'], text: 'Тёплый минимализм: дуб, лён и мягкий рассеянный свет.' },
  { slug: 'dom-v-podmoskove', category: 'Дома', title: 'Дом в Подмосковье', place: 'Истра', year: 2025, area: '240 м²', cover: '/img/dom-v-podmoskove/cover.jpg', images: ['/img/dom-v-podmoskove/1.jpg', '/img/dom-v-podmoskove/2.jpg'], text: 'Загородный дом с панорамными окнами и камином в центре гостиной.' },
  { slug: 'studiya-loft', category: 'Квартиры', title: 'Лофт-студия', place: 'Санкт-Петербург', year: 2025, area: '54 м²', cover: '/img/studiya-loft/cover.jpg', images: ['/img/studiya-loft/1.jpg', '/img/studiya-loft/2.jpg'], text: 'Кирпич, металл и много воздуха в небольшом пространстве.' },
  { slug: 'kvartira-v-hamovnikah', category: 'Квартиры', title: 'Квартира в Хамовниках', place: 'Москва', year: 2024, area: '120 м²', cover: '/img/kvartira-v-hamovnikah/cover.jpg', images: ['/img/kvartira-v-hamovnikah/1.jpg', '/img/kvartira-v-hamovnikah/2.jpg'], text: 'Спокойная графитовая гамма и мебель на заказ.' },
  { slug: 'kofeynya', category: 'Коммерция', title: 'Кофейня у парка', place: 'Москва', year: 2024, area: '70 м²', cover: '/img/kofeynya/cover.jpg', images: ['/img/kofeynya/1.jpg', '/img/kofeynya/2.jpg'], text: 'Коммерческий интерьер с натуральным камнем и терракотой.' },
];
