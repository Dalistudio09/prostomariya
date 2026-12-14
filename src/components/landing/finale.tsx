import { DoodleField } from "@/components/landing/doodles";
import { links, site } from "@/lib/site";

export function Finale() {
  return (
    <section className="before-footer relative px-5 py-10 md:py-20">
      <DoodleField name="finale" />
      <div className="relative z-10 mx-auto max-w-6xl">
        <h2 className="max-w-xl font-display text-3xl text-ink md:text-5xl">Напишите, скажу ближайшие даты</h2>
        <p className="mt-2 font-script text-3xl text-burgundy">Пишите, отвечу сама</p>
        <div className="mt-4 flex items-end gap-3 md:mt-8 md:items-center md:gap-10">
          <figure className="w-[42%] max-w-[190px] shrink-0 md:w-[230px] md:max-w-none">
            <img
              src="/maria/maria-pointing.webp"
              alt="Мария Лим указывает на кнопки записи"
              width={689}
              height={1600}
              loading="lazy"
              decoding="async"
              className="block h-auto w-full"
            />
          </figure>
          <div className="flex w-[60%] flex-col justify-end gap-2 pb-2 md:w-auto md:max-w-md md:translate-y-2 md:gap-3 md:pb-8">
            <a
              href={links.hello}
              className="inline-flex h-tap items-center justify-center rounded-full bg-burgundy px-5 text-sm font-semibold text-on-red hover:bg-red"
            >
              WhatsApp
            </a>
            <a
              href={site.telegram}
              className="inline-flex h-tap items-center justify-center rounded-full border border-burgundy px-5 text-sm font-semibold text-burgundy hover:bg-card"
            >
              Telegram
            </a>
            <a
              href={site.instagram}
              className="inline-flex h-tap items-center justify-center rounded-full border border-burgundy px-5 text-sm font-semibold text-burgundy hover:bg-card"
            >
              Instagram
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
