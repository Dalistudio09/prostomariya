import { reviews } from "@/lib/site";

export function Reviews() {
  if (reviews.length === 0) return null;

  return (
    <section id="reviews" className="scroll-mt-24 px-5 py-16 md:py-24">
      <div className="mx-auto max-w-6xl">
        <p className="text-sm font-semibold text-burgundy">Отзывы</p>
        <h2 className="mt-3 font-display text-3xl text-ink md:text-5xl">Слова тех, кто был рядом</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {reviews.map((review) => (
            <figure key={review.src} className="overflow-hidden rounded-card bg-card shadow-card">
              <img src={review.src} alt={review.alt} width={800} height={1000} loading="lazy" className="h-auto w-full" />
              <figcaption className="px-4 py-3 text-sm text-muted">{review.caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
