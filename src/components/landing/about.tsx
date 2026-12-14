import { DoodleField } from "@/components/landing/doodles";

export function About() {
  return (
    <section id="about" className="relative scroll-mt-24 py-12 md:py-20">
      <DoodleField name="about" />
      <div className="stand relative z-10 mx-auto max-w-6xl px-5">
        <div className="stand-row is-start">
          <div className="stand-photo cut cut-chest">
            <img
              src="/maria/maria-presenting.webp"
              alt="Мария Лим"
              width={701}
              height={1600}
              loading="lazy"
              decoding="async"
            />
          </div>
          <p className="stand-caption">Познакомимся поближе</p>
        </div>
        <div className="stand-card rounded-card bg-card shadow-card">
          <h2 className="font-display text-3xl text-ink md:text-5xl">Обо мне</h2>
          <p className="mt-3 text-lg text-burgundy">Мария Лим</p>
          <div className="about-copy text-ink">
            <p>
              Преподаватель курса «Инстаграм с <span className="digit">0</span>» в учебном центре Personal (Караганда), мобильный
              фотограф, наставник по упаковке и продвижению личного бренда, UGC-креатор.
            </p>
            <p>
              Помогаю оформить профиль, выстроить контент, освоить съёмку и монтаж на телефоне — на практике, прямо в вашем
              Instagram.
            </p>
            <p>
              Мобильный фотограф — помогаю увидеть себя красивыми и настоящими. Люблю мобильную фотографию за возможность
              замечать красоту в простых моментах и сохранять её на память.
            </p>
            <p>
              Модератор мастермайнд-групп Life + Community в Караганде — набираю группы, где мы вместе идём к целям и
              поддерживаем друг друга.
            </p>
            <p>Моя жизнь — это ещё и хор, фитнес, квизы и книжные клубы. Люблю пробовать новое, знакомиться с людьми и наполнять дни впечатлениями.</p>
          </div>
          <p className="mt-3 font-script text-2xl leading-tight text-burgundy">
            Просто Мария: рядом со мной всё, что было сложным, становится «Просто»!
          </p>
        </div>
      </div>
    </section>
  );
}
