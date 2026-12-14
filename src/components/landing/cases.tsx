import { useState } from "react";
import { BeforeAfter } from "@/components/landing/before-after";
import { Lightbox, type Slide } from "@/components/landing/lightbox";

const tatianaCard: Slide = {
  src: "/cases/tatiana-case-card.webp",
  width: 1080,
  height: 1349,
  alt: "Татьяна Оськина, было и стало",
};

const oxanaSlides: Slide[] = [
  { src: "/cases/oxana-before-after.webp", width: 900, height: 1600, alt: "Оксана, было и стало" },
  { src: "/cases/oxana-details.webp", width: 900, height: 1600, alt: "Оксана, детали профиля" },
];

const olga: Slide = {
  src: "/cases/olga-before-after.webp",
  width: 716,
  height: 1275,
  alt: "Ольга Ангеленич, было и стало",
};

export function Cases() {
  const [lightbox, setLightbox] = useState<{ images: Slide[]; start: number } | null>(null);
  const [oxana, setOxana] = useState(0);

  return (
    <section id="cases" className="scroll-mt-24 px-5 py-12 md:py-20">
      <div className="mx-auto max-w-6xl">
        <p className="font-script text-4xl text-burgundy">Кейсы учениц</p>
        <div className="mt-6 grid gap-4">
          <article className="rounded-card border border-burgundy bg-paper p-4 md:grid md:grid-cols-2 md:gap-6 md:p-6">
            <BeforeAfter before="/cases/tatiana-before.webp" after="/cases/tatiana-after.webp" width={591} height={976} />
            <div className="mt-4 md:mt-0">
              <h2 className="font-display text-2xl text-ink">Татьяна Оськина</h2>
              <a
                href="https://www.instagram.com/massage_by_tatityana/"
                target="_blank"
                rel="noreferrer"
                className="mt-1 inline-block text-sm text-burgundy"
              >
                @massage_by_tatityana
              </a>
              <p className="text-sm text-muted">массажист</p>
              <p className="mt-4 text-sm font-semibold text-muted">До курса</p>
              <ul className="mt-2 flex flex-wrap gap-2">
                {["1 публикация", "120 подписчиков", "пустая шапка"].map((item) => (
                  <li key={item} className="rounded-full bg-card px-3 py-1 text-sm text-muted">
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm font-semibold text-burgundy">После</p>
              <ul className="mt-2 flex flex-wrap gap-2">
                {[
                  "14 публикаций",
                  "182 подписчика (+51,7%)",
                  "оформленный профиль",
                  "актуальные",
                  "Reels до 3 564 просмотров",
                  "монтаж в Edits и видео «говорящая голова»",
                ].map((item) => (
                  <li key={item} className="rounded-full bg-blush px-3 py-1 text-sm text-burgundy">
                    {item}
                  </li>
                ))}
              </ul>
              <button
                type="button"
                className="mt-4 inline-flex h-11 items-center rounded-full border border-burgundy px-4 text-sm font-semibold text-burgundy"
                onClick={() => setLightbox({ images: [tatianaCard], start: 0 })}
              >
                Было / Стало
              </button>
            </div>
          </article>

          <article className="rounded-card border border-burgundy bg-paper p-4 md:grid md:grid-cols-2 md:gap-6 md:p-6">
            <div>
              <button
                type="button"
                className="block w-full"
                onClick={() => setLightbox({ images: oxanaSlides, start: oxana })}
                data-x="0"
                data-y="0"
                onTouchStart={(event) => {
                  event.currentTarget.setAttribute("data-x", String(event.touches[0].clientX));
                  event.currentTarget.setAttribute("data-y", String(event.touches[0].clientY));
                }}
                onTouchEnd={(event) => {
                  const dx = event.changedTouches[0].clientX - Number(event.currentTarget.getAttribute("data-x"));
                  const dy = event.changedTouches[0].clientY - Number(event.currentTarget.getAttribute("data-y"));
                  if (Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(dy)) return;
                  setOxana((value) => (value + (dx < 0 ? 1 : -1) + oxanaSlides.length) % oxanaSlides.length);
                }}
              >
                <img
                  src={oxanaSlides[oxana].src}
                  alt={oxanaSlides[oxana].alt}
                  width={900}
                  height={1600}
                  loading="lazy"
                  className="aspect-[9/16] w-full rounded-xl object-cover object-top"
                />
              </button>
              <div className="mt-3 flex items-center justify-center gap-3">
                <button type="button" className="inline-flex size-11 items-center justify-center text-2xl text-burgundy" aria-label="Предыдущий слайд" onClick={() => setOxana((value) => (value - 1 + 2) % 2)}>
                  ‹
                </button>
                {oxanaSlides.map((slide, index) => (
                  <button
                    key={slide.src}
                    type="button"
                    aria-label={`Слайд ${index + 1}`}
                    className="inline-flex size-11 items-center justify-center"
                    onClick={() => setOxana(index)}
                  >
                    <span className={`size-2 rounded-full ${index === oxana ? "bg-burgundy" : "bg-line"}`} />
                  </button>
                ))}
                <button type="button" className="inline-flex size-11 items-center justify-center text-burgundy" aria-label="Следующий слайд" onClick={() => setOxana((value) => (value + 1) % 2)}>
                  ›
                </button>
              </div>
            </div>
            <div className="mt-4 md:mt-0">
              <h2 className="font-display text-2xl text-ink">Оксана</h2>
              <a href="https://www.instagram.com/oxana_manikur_krg/" target="_blank" rel="noreferrer" className="mt-1 inline-block text-sm text-burgundy">
                @oxana_manikur_krg
              </a>
              <p className="text-sm text-muted">мастер маникюра и педикюра, 20 лет опыта</p>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-ink">
                <li>
                  Подписчики: <span className="text-muted">259</span> → <span className="font-semibold text-burgundy">282 (+8,9%)</span>
                </li>
                <li>
                  Публикации: <span className="text-muted">548</span> → <span className="font-semibold text-burgundy">556</span>
                </li>
                <li>Просмотры Reels выросли с 50–200 до 1 000+ (1 330 и 1 664)</li>
                <li>Структурированные актуальные и экспертные видео</li>
              </ul>
            </div>
          </article>

          <article className="rounded-card border border-burgundy bg-paper p-4 md:grid md:grid-cols-2 md:gap-6 md:p-6">
            <button type="button" className="block w-full" onClick={() => setLightbox({ images: [olga], start: 0 })}>
              <img src={olga.src} alt={olga.alt} width={olga.width} height={olga.height} loading="lazy" className="w-full rounded-xl" />
            </button>
            <div className="mt-4 md:mt-0">
              <h2 className="font-display text-2xl text-ink">Ольга Ангеленич</h2>
              <a href="https://www.instagram.com/olga_massage.krg/" target="_blank" rel="noreferrer" className="mt-1 inline-block text-sm text-burgundy">
                @olga_massage.krg
              </a>
              <p className="text-sm text-muted">массаж</p>
              <p className="mt-4 text-sm font-semibold text-muted">До курса</p>
              <ul className="mt-2 flex flex-wrap gap-2">
                {["0 публикаций", "0 подписчиков", "пустой профиль"].map((item) => (
                  <li key={item} className="rounded-full bg-card px-3 py-1 text-sm text-muted">
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm font-semibold text-burgundy">После 3 занятий</p>
              <ul className="mt-2 flex flex-wrap gap-2">
                {["оформленные имя, аватар и BIO", "актуальные разделы", "4 первые публикации", "25 подписчиков"].map((item) => (
                  <li key={item} className="rounded-full bg-blush px-3 py-1 text-sm text-burgundy">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </div>
      </div>
      <Lightbox images={lightbox?.images ?? []} start={lightbox?.start ?? null} onClose={() => setLightbox(null)} />
    </section>
  );
}
