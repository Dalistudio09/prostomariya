import { useState } from "react";
import { faq } from "@/lib/site";

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="scroll-mt-24 px-5 py-16 md:py-24">
      <div className="mx-auto max-w-3xl">
        <p className="text-sm font-semibold text-burgundy">Вопросы</p>
        <h2 className="mt-3 font-display text-3xl text-ink md:text-5xl">Коротко, до записи</h2>
        <div className="mt-8 divide-y divide-line rounded-card border border-line bg-paper">
          {faq.map((item, index) => {
            const isOpen = open === index;
            return (
              <div key={item.q}>
                <button
                  type="button"
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? null : index)}
                >
                  <span className="font-semibold text-ink">{item.q}</span>
                  <span className="font-display text-burgundy" aria-hidden>
                    {isOpen ? "–" : "+"}
                  </span>
                </button>
                {isOpen ? <p className="px-5 pb-5 leading-relaxed text-muted">{item.a}</p> : null}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
