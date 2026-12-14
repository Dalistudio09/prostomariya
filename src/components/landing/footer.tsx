import { useEffect, useState } from "react";
import { site } from "@/lib/site";

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="4" y="4" width="16" height="16" rx="5" />
      <circle cx="12" cy="12" r="3.5" />
      <circle cx="17.2" cy="6.8" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}

function TelegramIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" aria-hidden fill="currentColor">
      <path d="M20.7 4.4 3.9 10.8c-1.1.4-1.1 1.1-.2 1.4l4.3 1.3 1.7 5.1c.2.6.1.8.7.8.4 0 .6-.2.9-.5l2.4-2.3 4.4 3.3c.8.4 1.4.2 1.6-.8l2.9-13.6c.3-1.2-.4-1.7-1.9-1.1ZM9.2 13.6l8.8-5.5c.4-.3.8-.1.5.2l-7.5 6.8-.3 3.2-1.5-4.7Z" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" aria-hidden fill="currentColor">
      <path d="M12.1 3.5a8.3 8.3 0 0 0-7.2 12.4L4 20.5l4.8-.9A8.3 8.3 0 1 0 12.1 3.5Zm4.8 11.8c-.2.6-1.2 1.1-1.6 1.1-.4.1-.9.1-1.5-.1-.3-.1-.8-.3-1.3-.5-2.3-1-3.8-3.4-3.9-3.5-.1-.2-1-1.3-1-2.5s.6-1.8.9-2c.2-.2.5-.3.7-.3h.5c.2 0 .4 0 .5.4.2.6.7 2 .7 2.1.1.1 0 .3-.1.4l-.3.4c-.1.1-.3.3-.1.5.2.3.7 1.1 1.4 1.8.9.8 1.7 1.1 2 .1.1-.1.4-.3.6-.2l1.6.8c.2.1.4.2.4.3.1.2 0 .7-.2 1.1Z" />
    </svg>
  );
}

const contacts = [
  { href: site.instagram, label: "Instagram", note: site.instagramHandle, icon: InstagramIcon },
  { href: site.telegram, label: "Telegram", note: "Написать", icon: TelegramIcon },
  { href: site.whatsapp, label: "WhatsApp", note: site.phone, icon: WhatsAppIcon },
];

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-12 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-display text-2xl text-ink">{site.name}</p>
          <p className="mt-2 text-muted">
            {site.person} · {site.city}
          </p>
          <p className="mt-4 text-sm text-muted">© {site.name}, {site.city}</p>
        </div>
        <ul className="flex flex-col gap-3 sm:flex-row sm:gap-6">
          {contacts.map(({ href, label, note, icon: Icon }) => (
            <li key={label}>
              <a href={href} className="group flex items-center gap-3">
                <span className="inline-flex size-11 items-center justify-center rounded-full bg-card text-burgundy group-hover:bg-burgundy group-hover:text-on-red">
                  <Icon />
                </span>
                <span>
                  <span className="block text-sm font-semibold text-ink">{label}</span>
                  <span className="block text-sm text-muted">{note}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
      <p className="px-5 pb-6 text-center">
        <a
          href="https://unibrix.ai"
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs text-muted hover:underline"
        >
          Сделано unibrix.ai
        </a>
      </p>
    </footer>
  );
}

export function WhatsAppFab() {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const onScroll = () => setShown(window.scrollY >= 320);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <a
      href={site.whatsapp}
      className={`wa-fab fixed z-40 inline-flex items-center justify-center rounded-full bg-burgundy text-on-red transition-opacity duration-300 md:hidden ${shown ? "is-on" : ""}`}
      aria-label="Написать в WhatsApp"
      tabIndex={shown ? 0 : -1}
    >
      <svg viewBox="0 0 24 24" className="size-6" aria-hidden fill="currentColor">
        <path d="M12.1 3.5a8.3 8.3 0 0 0-7.2 12.4L4 20.5l4.8-.9A8.3 8.3 0 1 0 12.1 3.5Zm4.8 11.8c-.2.6-1.2 1.1-1.6 1.1-.4.1-.9.1-1.5-.1-.3-.1-.8-.3-1.3-.5-2.3-1-3.8-3.4-3.9-3.5-.1-.2-1-1.3-1-2.5s.6-1.8.9-2c.2-.2.5-.3.7-.3h.5c.2 0 .4 0 .5.4.2.6.7 2 .7 2.1.1.1 0 .3-.1.4l-.3.4c-.1.1-.3.3-.1.5.2.3.7 1.1 1.4 1.8.9.8 1.7 1.1 2 .1.1-.1.4-.3.6-.2l1.6.8c.2.1.4.2.4.3.1.2 0 .7-.2 1.1Z" />
      </svg>
    </a>
  );
}
