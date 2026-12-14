import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { links, menuLinks, site } from "@/lib/site";

export function Header() {
  const [open, setOpen] = useState(false);
  const [compact, setCompact] = useState(false);
  const items = menuLinks();

  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  function go(href: string) {
    setOpen(false);
    const id = href.slice(1);
    requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  return (
    <>
      <header
        className={`site-header sticky top-0 z-40 border-b border-line transition-[padding] duration-200 ${compact ? "shadow-card" : ""}`}
      >
        <div className={`mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 ${compact ? "py-1.5" : "py-3"}`}>
          <a href="#top" className="flex shrink-0 items-center gap-3">
            <img src="/favicon.svg" alt="" className="size-9 rounded-lg" />
            <span className="leading-tight">
              <span className="block font-display text-sm text-ink">{site.name}</span>
              <span className="hidden text-xs text-muted xl:block">{site.city}</span>
            </span>
          </a>

          <nav className="hidden items-center gap-1 lg:flex">
            {items.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="inline-flex h-11 items-center rounded-full px-3 text-sm font-medium text-ink hover:bg-card"
              >
                {item.label}
              </a>
            ))}
            <a
              href={links.course}
              className="ml-1 inline-flex h-tap items-center rounded-full bg-burgundy px-4 text-sm font-semibold text-on-red hover:bg-red"
            >
              Записаться
            </a>
          </nav>

          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-full bg-card text-ink shadow-card lg:hidden"
            aria-expanded={open}
            aria-label={open ? "Закрыть меню" : "Открыть меню"}
            onClick={() => setOpen(true)}
          >
            <Menu className="size-5" />
          </button>
        </div>
      </header>

      {open ? (
        <div className="menu-sheet flex flex-col overflow-hidden px-4 pt-3 pb-4 lg:hidden">
          <p className="menu-egg" aria-hidden>
            БезгRUNичные
          </p>
          <div className="relative z-10 flex items-center justify-end">
            <button
              type="button"
              className="inline-flex size-11 items-center justify-center rounded-full bg-card text-ink"
              aria-label="Закрыть меню"
              onClick={() => setOpen(false)}
            >
              <X className="size-5" />
            </button>
          </div>
          <p className="relative z-10 mt-1 font-script text-3xl leading-none text-burgundy">Со мной всё просто</p>
          <div className="relative z-10 mt-3 grid min-h-0 flex-1 grid-cols-[52%_48%] items-stretch gap-2">
            <nav className="flex flex-col justify-center gap-2">
              {items.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="menu-jump flex h-10 items-center justify-between gap-2 rounded-full px-3 text-sm"
                  onClick={(event) => {
                    event.preventDefault();
                    go(item.href);
                  }}
                >
                  {item.label}
                  <span className="hero-jump-arrow" aria-hidden>
                    →
                  </span>
                </a>
              ))}
            </nav>
            <img
              src="/maria/maria-pointing.webp"
              alt="Мария Лим указывает на разделы меню"
              width={689}
              height={1600}
              className="h-full min-h-0 w-full -scale-x-100 object-contain object-bottom"
            />
          </div>
          <a
            href={links.course}
            className="relative z-10 mt-3 inline-flex h-tap items-center justify-center rounded-full bg-burgundy text-sm font-semibold text-on-red"
            onClick={() => setOpen(false)}
          >
            Записаться
          </a>
        </div>
      ) : null}
    </>
  );
}
