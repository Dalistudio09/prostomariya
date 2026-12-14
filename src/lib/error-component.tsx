import type { ErrorComponentProps } from "@tanstack/react-router";

export function AppErrorComponent({ error }: ErrorComponentProps) {
  const message = error instanceof Error && error.message ? error.message : "Обновите страницу и попробуйте ещё раз.";
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-3 bg-paper px-6 text-center text-ink">
      <h1 className="font-display text-2xl">Что-то пошло не так</h1>
      <p className="max-w-md text-sm text-muted">{message}</p>
    </main>
  );
}
