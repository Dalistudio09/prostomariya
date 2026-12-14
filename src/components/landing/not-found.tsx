import { Link } from "@tanstack/react-router";
import { Mascot } from "@/components/landing/mascot";

export function NotFoundPage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col items-center justify-center gap-6 px-5 py-16 text-center">
      <Mascot
        src="/maria/maria-presenting.webp"
        alt="Мария Лим показывает, что такой страницы нет"
        width={701}
        height={1600}
        className="figure-aside"
      />
      <h1 className="font-display text-4xl text-ink">Такой страницы нет</h1>
      <p className="max-w-md text-muted">Ссылка устарела или в адресе опечатка. На главной всё на месте.</p>
      <Link
        to="/"
        className="inline-flex h-tap items-center justify-center rounded-full bg-burgundy px-6 text-sm font-semibold text-on-red"
      >
        На главную
      </Link>
    </main>
  );
}
