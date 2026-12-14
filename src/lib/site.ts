export const site = {
  name: "Просто Мария",
  person: "Мария Лим",
  city: "Караганда",
  headline: "Делаю сложное простым",
  instagram: "https://www.instagram.com/prosto_mariya_8662/",
  instagramHandle: "@prosto_mariya_8662",
  phone: "+7 705 303 86 68",
  phoneTel: "+77053038668",
  whatsapp: "https://wa.me/77053038668",
  telegram: "https://t.me/+77053038668",
} as const;

export function whatsappLink(text: string) {
  return `${site.whatsapp}?text=${encodeURIComponent(text)}`;
}

export const links = {
  course: whatsappLink("Здравствуйте! Хочу записаться на курс «Инстаграм с 0»."),
  shoot: whatsappLink("Здравствуйте, Мария! Интересует: Мобильная фотосессия"),
  hello: whatsappLink("Здравствуйте! Хочу узнать ближайшие даты."),
} as const;

/**
 * Пустая строка на сайте не показывается и не заменяется выдуманной цифрой.
 * Пример: priceFrom: "45 000 ₸"
 */
export const courseDetails = {
  priceFrom: "",
  duration: "",
  sessions: "",
  groupSize: "",
  schedule: "",
  bring: "Свой телефон",
};

export const shootDetails = {
  priceFrom: "",
  frames: "",
  editing: "",
  turnaround: "",
};

export function priceLine(from: string) {
  const value = from.trim();
  return value ? `от ${value}` : "Цену скажу лично";
}

export type Review = {
  src: string;
  alt: string;
  caption: string;
};

export const reviews: Review[] = [];

export type GalleryShot = {
  src?: string;
  alt: string;
  caption: string;
  tall?: boolean;
};

export const gallery: GalleryShot[] = [
  { alt: "Эскиз кадра: спокойный портрет", caption: "Портрет" },
  { alt: "Эскиз кадра: шаг в движении", caption: "В движении", tall: true },
  { alt: "Эскиз кадра: свет из окна", caption: "Свет", tall: true },
  { alt: "Эскиз кадра: аватар и обложка", caption: "Для профиля" },
  { alt: "Эскиз кадра: руки и ткань", caption: "Детали" },
  { alt: "Эскиз кадра: улица Караганды", caption: "Город" },
];

export const faq = [
  {
    q: "Нужен ли дорогой телефон?",
    a: "Нет. Снимаем и собираем всё на том телефоне, который уже у вас в руке.",
  },
  {
    q: "Если я совсем не умею?",
    a: "Курс как раз с нуля. Начнём с маленького и спокойного: без лекции «для своих» и без стыда, что чего-то не знаете.",
  },
  {
    q: "Сколько длится курс?",
    a: "5 практических занятий по 5 часов, 25 часов практики. Учебный центр Personal, Караганда.",
  },
  {
    q: "Где проходит фотосессия?",
    a: "В Караганде: студия, улица или место, где вам спокойно. Договоримся заранее.",
  },
  {
    q: "Как оплатить?",
    a: "Напишите в WhatsApp. Пришлю, что входит и как удобнее оплатить — без сюрприза в переписке.",
  },
  {
    q: "Можно ли подарочный сертификат?",
    a: "Напишите, для кого он. Скажу, могу ли оформить и на что именно: на курс или на съёмку.",
  },
] as const;

export function menuLinks() {
  return [
    { href: "#offers", label: "Услуги" },
    { href: "#course", label: "Курс" },
    { href: "#cases", label: "Кейсы" },
    { href: "#gallery", label: "Галерея" },
    { href: "#about", label: "Обо мне" },
    { href: "#faq", label: "Вопросы" },
  ];
}

export function filledFacts(rows: { label: string; value: string }[]) {
  return rows.filter((row) => row.value.trim().length > 0);
}
