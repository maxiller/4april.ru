// Проекты портфолио. Замените картинки в public/img на реальные фото.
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
  { slug: 'kvartira-na-patriarshih', category: 'Квартиры', title: 'Квартира на Патриарших', place: 'Москва', year: 2026, area: '96 м²', cover: '/img/placeholder-1.svg', images: ['/img/placeholder-2.svg', '/img/placeholder-3.svg'], text: 'Тёплый минимализм: дуб, лён и мягкий рассеянный свет.' },
  { slug: 'dom-v-podmoskove', category: 'Дома', title: 'Дом в Подмосковье', place: 'Истра', year: 2025, area: '240 м²', cover: '/img/placeholder-2.svg', images: ['/img/placeholder-4.svg', '/img/placeholder-5.svg'], text: 'Загородный дом с панорамными окнами и камином в центре гостиной.' },
  { slug: 'studiya-loft', category: 'Квартиры', title: 'Лофт-студия', place: 'Санкт-Петербург', year: 2025, area: '54 м²', cover: '/img/placeholder-3.svg', images: ['/img/placeholder-6.svg', '/img/placeholder-1.svg'], text: 'Кирпич, металл и много воздуха в небольшом пространстве.' },
  { slug: 'kvartira-v-hamovnikah', category: 'Квартиры', title: 'Квартира в Хамовниках', place: 'Москва', year: 2024, area: '120 м²', cover: '/img/placeholder-4.svg', images: ['/img/placeholder-3.svg', '/img/placeholder-2.svg'], text: 'Спокойная графитовая гамма и мебель на заказ.' },
  { slug: 'kofeynya', category: 'Коммерция', title: 'Кофейня у парка', place: 'Москва', year: 2024, area: '70 м²', cover: '/img/placeholder-5.svg', images: ['/img/placeholder-6.svg', '/img/placeholder-4.svg'], text: 'Коммерческий интерьер с натуральным камнем и терракотой.' },
];
