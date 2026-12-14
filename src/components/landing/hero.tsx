import { DoodleField } from "@/components/landing/doodles";
import { links } from "@/lib/site";

const facts = ["12 лет преподаю", "Первая группа уже выпустилась", "Караганда, офлайн"];

const jumps = [
  { href: "#offers", label: "Услуги" },
  { href: "#course", label: "Курс" },
  { href: "#cases", label: "Кейсы" },
  { href: "#gallery", label: "Галерея" },
  { href: "#about", label: "Обо мне" },
];

export function Hero() {
  return (
    <section id="top" className="relative">
      <DoodleField name="hero" />
      <div className="relative z-10 mx-auto max-w-6xl px-5 pt-5 pb-0 md:grid md:grid-cols-[minmax(0,1fr)_auto] md:items-end md:gap-8 md:pt-12">
        <div>
          <p className="text-sm font-semibold text-burgundy">Караганда · Мария Лим</p>
          <h1 className="mt-2 max-w-xl font-display text-4xl leading-tight text-ink md:mt-3 md:text-6xl">
            Делаю сложное простым
          </h1>
          <p className="mt-3 max-w-xl text-lg leading-relaxed text-muted">
            Курс «Инстаграм с <span className="digit">0</span>» и живые
            мобильные фотосессии.
          </p>
          <div className="mt-4 flex flex-col gap-3 sm:flex-row">
            <a
              href={links.course}
              className="inline-flex h-tap items-center justify-center rounded-full bg-burgundy px-6 text-sm font-semibold text-on-red hover:bg-red"
            >
              Записаться на курс
            </a>
            <a
              href={links.shoot}
              className="inline-flex h-tap items-center justify-center rounded-full border border-burgundy px-6 text-sm font-semibold text-burgundy hover:bg-card"
            >
              Записаться на фотосессию
            </a>
          </div>
          <ul className="mt-5 hidden gap-3 md:grid md:grid-cols-3">
            {facts.map((fact) => (
              <li key={fact} className="lift rounded-card bg-card px-4 py-3 text-sm font-semibold text-ink shadow-card">
                {fact}
              </li>
            ))}
          </ul>
        </div>
        <div className="hero-side mt-4 grid grid-cols-[48%_52%] items-center md:mt-0 md:block">
          <nav className="flex flex-col gap-2 pr-2 md:hidden">
            {jumps.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="hero-jump flex h-10 items-center justify-between gap-2 rounded-full px-3 text-sm"
              >
                {item.label}
                <span className="hero-jump-arrow" aria-hidden>
                  →
                </span>
              </a>
            ))}
          </nav>
          <div className="cut cut-knee hero-figure ml-auto w-full md:w-auto">
            <img
              src="/maria/maria-arms-crossed.webp"
              alt="Мария Лим в бордовом пиджаке, руки скрещены"
              width={447}
              height={1600}
              decoding="async"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
