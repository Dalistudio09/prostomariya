import { useState } from "react";
import { DoodleField } from "@/components/landing/doodles";
import { Lightbox, type Slide } from "@/components/landing/lightbox";
import { courseDetails, filledFacts, links } from "@/lib/site";

const forWhom = [
  {
    title: "Страница ещё пустая",
    text: "Хотите начать сами и не понимаете, с чего открыть профиль.",
  },
  {
    title: "Дело есть, ленты нет",
    text: "Услуги уже идут, а сторис и посты всё время «на потом».",
  },
  {
    title: "Камера смущает",
    text: "Говорить в кадр страшно. Начнём с маленького и спокойного.",
  },
  {
    title: "Надоело зависеть",
    text: "Хочется самой собрать пост, карусель и короткое видео.",
  },
];

const chips = [
  "5 практических занятий по 5 часов",
  "25 часов практики",
  "Учебный центр Personal, Караганда",
  "Диплом учебного центра",
];

const steps: { title: string; text: string[]; tags?: string[]; photo: Slide }[] = [
  {
    title: "Преображаем профиль",
    text: ["Моя методика «Сверху вниз». Начинаем с имени, аватара и BIO. Оформляем актуальные, закрепы и ленту."],
    tags: ["Аватар и имя", "BIO (о вас и ваших услугах)", "Актуальные (удобная навигация)", "Закрепы (главное на виду)", "Визуал ленты"],
    photo: { src: "/course/step-1-profile.webp", width: 716, height: 1275, alt: "Шаг 1. Преображаем профиль" },
  },
  {
    title: "Создаём контент",
    text: [
      "Сторис и сторителлинги. Посты и карусели. Reels и экспертный контент.",
      "Каждый новый навык сразу закрепляем на практике, прямо в своих Instagram-профилях.",
    ],
    photo: { src: "/course/step-2-content.webp", width: 716, height: 1275, alt: "Шаг 2. Создаём контент" },
  },
  {
    title: "Практикуемся снимать контент",
    text: ["Учимся снимать фото и видео для Reels, сторис и постов."],
    tags: ["Фото для ленты", "Reels", "Сторис и сторителлинги", "Работа со светом, ракурсами и идеями"],
    photo: { src: "/course/step-3-shooting.webp", width: 716, height: 1275, alt: "Шаг 3. Практикуемся снимать контент" },
  },
  {
    title: "Монтируем и подключаем ИИ",
    text: ["Осваиваем видеомонтаж в Edits. А ChatGPT помогает придумывать идеи, писать сценарии, создавать тексты и контент-планы."],
    photo: { src: "/course/step-4-editing-ai.webp", width: 716, height: 1275, alt: "Шаг 4. Монтируем и подключаем ИИ" },
  },
];

const outcome = [
  "Понимаете, что публиковать и зачем",
  "Собираете сторис, пост и короткое видео сами",
  "Профиль выглядит собранно и по-вашему",
  "Страница начинает работать на ваши услуги",
];

const format = filledFacts([
  { label: "Длительность", value: courseDetails.duration },
  { label: "Занятий", value: courseDetails.sessions },
  { label: "Группа", value: courseDetails.groupSize },
  { label: "Расписание", value: courseDetails.schedule },
  { label: "Что взять с собой", value: courseDetails.bring },
]);

export function Course() {
  const [open, setOpen] = useState<number[]>([0]);
  const [photo, setPhoto] = useState<Slide | null>(null);
  return (
    <section id="course" className="relative scroll-mt-24 py-16 md:py-24">
      <DoodleField name="course" />
      <div className="relative z-10 mx-auto max-w-6xl px-5">
        <div data-reveal className="max-w-2xl">
          <p className="text-sm font-semibold text-burgundy">Курс</p>
          <h2 className="mt-3 font-display text-3xl text-ink md:text-5xl">
            Инстаграм с <span className="digit">0</span>
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted">
            Офлайн в Караганде. Не лекция на два часа, а живые занятия: смотрим, пробуем, сразу
            публикуем. Первая группа уже выпустилась — набор на следующие идёт.
          </p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {chips.map((chip) => (
              <li key={chip} className="inline-flex min-h-11 items-center rounded-full bg-card px-3 py-2 text-sm font-medium text-ink">
                {chip}
              </li>
            ))}
          </ul>
        </div>

        <h3 className="mt-12 font-display text-2xl text-ink">Для кого</h3>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {forWhom.map((item) => (
            <article key={item.title} className="lift rounded-card bg-card p-6 shadow-card">
              <h4 className="text-lg font-semibold text-ink">{item.title}</h4>
              <p className="mt-2 leading-relaxed text-muted">{item.text}</p>
            </article>
          ))}
        </div>

        <div className="stand mt-12">
          <div className="stand-row">
            <p className="stand-caption">Покажу на вашем телефоне</p>
            <div className="stand-photo cut cut-waist">
              <img
                src="/maria/maria-tablet-explain.webp"
                alt="Мария Лим с планшетом показывает на программу курса"
                width={590}
                height={1600}
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
          <div className="stand-card rounded-card bg-card shadow-card">
            <h3 className="font-display text-2xl text-ink">Что входит</h3>
            <div className="mt-4 space-y-2">
              {steps.map((step, index) => {
                const shown = open.includes(index);
                return (
                  <div key={step.title} className="rounded-2xl bg-paper">
                    <button
                      type="button"
                      className="flex min-h-12 w-full items-center gap-3 px-3 py-3 text-left"
                      aria-expanded={shown}
                      onClick={() =>
                        setOpen((current) =>
                          current.includes(index) ? current.filter((item) => item !== index) : [...current, index],
                        )
                      }
                    >
                      <span className="font-display text-3xl text-burgundy">{index + 1}</span>
                      <span className="flex-1 font-semibold text-ink">{step.title}</span>
                      <span
                        className={`inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-card text-burgundy transition-transform duration-300 ${shown ? "rotate-180" : ""}`}
                        aria-hidden
                      >
                        <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8">
                          <path d="M3 6l5 5 5-5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </span>
                    </button>
                    {shown ? (
                      <div className="px-3 pb-4">
                        {step.text.map((paragraph) => (
                          <p key={paragraph} className="mt-2 leading-relaxed text-ink first:mt-0">
                            {paragraph}
                          </p>
                        ))}
                        {step.tags ? (
                          <ul className="mt-3 flex flex-wrap gap-2">
                            {step.tags.map((tag) => (
                              <li key={tag} className="inline-flex min-h-11 items-center rounded-full bg-card px-3 text-sm text-ink">
                                {tag}
                              </li>
                            ))}
                          </ul>
                        ) : null}
                        <button
                          type="button"
                          className="mt-4 flex w-full items-center gap-3 rounded-xl bg-card px-3 py-2 text-left"
                          onClick={() => setPhoto(step.photo)}
                        >
                          <img
                            src={step.photo.src}
                            alt=""
                            width={48}
                            height={48}
                            loading="lazy"
                            className="size-12 shrink-0 rounded-lg object-cover object-top"
                          />
                          <span className="flex-1 text-sm font-semibold text-ink">Смотреть слайд программы</span>
                          <svg viewBox="0 0 24 24" className="size-5 shrink-0 text-burgundy" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
                            <circle cx="10.5" cy="10.5" r="6" />
                            <path d="M15 15l5 5" strokeLinecap="round" />
                          </svg>
                        </button>
                      </div>
                    ) : null}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <div className="rounded-card bg-card p-6 shadow-card md:p-8">
            <h3 className="font-display text-2xl text-ink">Что будет на выходе</h3>
            <ul className="mt-5 space-y-3">
              {outcome.map((item) => (
                <li key={item} className="leading-relaxed text-ink">
                  <span className="text-burgundy">— </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-card border border-line bg-paper-2 p-6 md:p-8">
            <h3 className="font-display text-2xl text-ink">Формат</h3>
            <p className="mt-3 leading-relaxed text-muted">
              Офлайн в Караганде, практика сразу на вашем телефоне.
            </p>
            <dl className="mt-5 grid gap-3">
              {format.map((row) => (
                <div key={row.label}>
                  <dt className="text-sm text-muted">{row.label}</dt>
                  <dd className="font-semibold text-ink">{row.value}</dd>
                </div>
              ))}
            </dl>
            <a
              href={links.course}
              className="mt-6 inline-flex h-tap items-center justify-center rounded-full bg-burgundy px-6 text-sm font-semibold text-on-red hover:bg-red"
            >
              Записаться на курс
            </a>
          </div>
        </div>
      </div>
      <Lightbox images={photo ? [photo] : []} start={photo ? 0 : null} onClose={() => setPhoto(null)} />
    </section>
  );
}
