import { useState } from "react";
import { DoodleField } from "@/components/landing/doodles";
import { Lightbox, type Slide } from "@/components/landing/lightbox";
import { filledFacts, links, shootDetails } from "@/lib/site";

const formats = ["Портрет", "В движении", "Для профиля", "Детали"];

const steps = [
  "Пишете мне — договариваемся, где снимать и зачем вам кадры.",
  "На месте подсказываю свет, руки и момент. Вставать «в стойку» не нужно.",
  "Уходите с живыми кадрами для профиля, сторис или просто для себя.",
];

const included = filledFacts([
  { label: "Кадров", value: shootDetails.frames },
  { label: "Обработка", value: shootDetails.editing },
  { label: "Срок", value: shootDetails.turnaround },
]);

const photos: Slide[] = Array.from({ length: 12 }, (_, index) => {
  const n = String(index + 1).padStart(2, "0");
  const height = [1350, 1350, 1349, 1349, 1348, 1348, 1349, 1348, 1350, 1348, 1348, 1348][index];
  return {
    src: `/gallery/photo-${n}.webp`,
    width: 1080,
    height,
    alt: `Фотосессия ${index + 1}`,
  };
});

export function Shoots() {
  const [photo, setPhoto] = useState<number | null>(null);
  return (
    <section id="shoots" className="relative scroll-mt-24 py-12 md:py-20">
      <DoodleField name="shoots" />
      <div className="relative z-10 mx-auto max-w-6xl px-5">
        <div className="stand">
          <div className="stand-row is-start">
            <div className="stand-photo cut cut-present">
              <img
                src="/maria/maria-presenting.webp"
                alt="Мария Лим открытой ладонью показывает описание съёмки"
                width={701}
                height={1600}
                loading="lazy"
                decoding="async"
              />
            </div>
            <p className="stand-caption">Устроим фотосессию</p>
          </div>
          <article className="stand-card rounded-card bg-card shadow-card">
            <p className="text-sm font-semibold text-burgundy">Мобильные фотосессии</p>
            <h2 className="mt-2 font-display text-3xl text-ink md:text-5xl">Живые кадры, без натянутых поз</h2>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
              Снимаю на телефон и помогаю в кадре: куда встать, что сделать руками, когда лучше
              поймать момент. Не прошу улыбаться десять раз подряд. Получается так, как вы есть —
              только собраннее и светлее. Для профиля, услуг или просто для себя. Караганда: студия,
              улица или место, где вам спокойно.
            </p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {formats.map((title) => (
                <li key={title} className="rounded-full bg-paper px-3 py-1 text-sm font-medium text-ink">
                  {title}
                </li>
              ))}
            </ul>
          </article>
        </div>

        <div id="gallery" className="gallery-grid mt-8 scroll-mt-24">
          {photos.map((shot, index) => (
            <button key={shot.src} type="button" className="block overflow-hidden rounded-xl" onClick={() => setPhoto(index)}>
              <img
                src={shot.src}
                alt={shot.alt}
                width={shot.width}
                height={shot.height}
                loading="lazy"
                className="aspect-[4/5] w-full object-cover object-top"
              />
            </button>
          ))}
        </div>
        <a
          href={links.shoot}
          className="mt-6 inline-flex h-tap items-center justify-center rounded-full bg-burgundy px-6 text-sm font-semibold text-on-red hover:bg-red"
        >
          Записаться на съёмку
        </a>

        <div className="mt-10">
          <h3 className="font-display text-2xl text-ink">Как проходит съёмка</h3>
          <ol className="mt-5 max-w-2xl space-y-4">
            {steps.map((step, index) => (
              <li key={step} className="flex gap-3">
                <span className="font-display text-sm text-burgundy">0{index + 1}</span>
                <p className="leading-relaxed text-ink">{step}</p>
              </li>
            ))}
          </ol>
          {included.length > 0 || shootDetails.priceFrom.trim() ? (
            <div className="mt-6 max-w-md rounded-card bg-card p-6 shadow-card">
              {included.length > 0 ? (
                <>
                  <h3 className="font-display text-2xl text-ink">Что входит</h3>
                  <dl className="mt-4 space-y-3">
                    {included.map((row) => (
                      <div key={row.label}>
                        <dt className="text-sm text-muted">{row.label}</dt>
                        <dd className="font-semibold text-ink">{row.value}</dd>
                      </div>
                    ))}
                  </dl>
                </>
              ) : null}
              {shootDetails.priceFrom.trim() ? (
                <p className="mt-4 font-semibold text-ink">от {shootDetails.priceFrom}</p>
              ) : null}
            </div>
          ) : null}
        </div>
      </div>
      <Lightbox images={photos} start={photo} onClose={() => setPhoto(null)} />
    </section>
  );
}
