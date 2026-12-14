import { SketchIcon } from "@/components/landing/doodles";
import { links } from "@/lib/site";

const offers = [
  {
    key: "course",
    href: links.course,
    title: (
      <>
        Курс «Инстаграм с <span className="digit">0</span>»
      </>
    ),
    text: "Сами соберёте профиль, сторис и короткое видео.",
    prices: ["Групповой от 60 000 ₸", "Индивидуальный от 110 000 ₸"],
    cta: "Записаться на курс",
    icon: "phone" as const,
  },
  {
    key: "shoot",
    href: links.shoot,
    title: "Мобильная фотосессия",
    text: "Живые кадры без натянутых поз.",
    prices: [
      <>
        Фотосессия <span className="whitespace-nowrap">от 10 000 ₸</span> — 20 фото в ретуши, час работы
      </>,
      <>
        Видеосъёмка + 4 готовых рилс <span className="whitespace-nowrap">от 20 000 ₸</span> — час работы
      </>,
    ],
    cta: "Записаться на съёмку",
    icon: "frame" as const,
  },
];

export function Offers() {
  return (
    <section id="offers" className="relative scroll-mt-24 px-5 pb-4" data-reveal>
      <div className="mx-auto grid max-w-6xl gap-4 md:grid-cols-2">
        {offers.map((offer) => (
          <article key={offer.key} className="lift flex flex-col rounded-card bg-card p-6 shadow-card">
            <SketchIcon name={offer.icon} className="w-12" />
            <h2 className="mt-4 font-display text-2xl text-ink">{offer.title}</h2>
            <p className="mt-2 text-muted">{offer.text}</p>
            {offer.prices.length > 0 ? (
              <ul className="mt-4 space-y-2">
                {offer.prices.map((line, index) => (
                  <li key={index} className="font-semibold leading-snug text-ink">
                    {line}
                  </li>
                ))}
              </ul>
            ) : null}
            <a
              href={offer.href}
              className="mt-5 inline-flex h-tap items-center justify-center rounded-full bg-burgundy px-5 text-sm font-semibold text-on-red hover:bg-red"
            >
              {offer.cta}
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
