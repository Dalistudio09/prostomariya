const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

function Phone() {
  return (
    <svg viewBox="0 0 64 80" aria-hidden>
      <rect x="16" y="6" width="32" height="68" rx="6" {...stroke} />
      <circle cx="32" cy="62" r="3" {...stroke} />
      <path d="M26 16h12" {...stroke} />
    </svg>
  );
}

function Frame() {
  return (
    <svg viewBox="0 0 80 80" aria-hidden>
      <rect x="8" y="10" width="64" height="60" rx="3" {...stroke} />
      <path d="M29 10v60M51 10v60M8 30h64M8 50h64" {...stroke} />
    </svg>
  );
}

function Stories() {
  return (
    <svg viewBox="0 0 96 40" aria-hidden>
      <circle cx="18" cy="20" r="12" {...stroke} />
      <circle cx="48" cy="20" r="12" {...stroke} />
      <circle cx="78" cy="20" r="12" {...stroke} />
    </svg>
  );
}

function Heart() {
  return (
    <svg viewBox="0 0 64 58" aria-hidden>
      <path d="M32 50C14 36 6 26 8 16c2-8 12-10 18-4 4 4 6 6 6 6s2-2 6-6c6-6 16-4 18 4 2 10-6 20-24 34Z" {...stroke} />
    </svg>
  );
}

function Comment() {
  return (
    <svg viewBox="0 0 78 64" aria-hidden>
      <path d="M10 10h56c4 0 6 3 6 7v22c0 4-2 7-6 7H34l-14 12v-12H10c-4 0-6-3-6-7V17c0-4 2-7 6-7Z" {...stroke} />
    </svg>
  );
}

function Carousel() {
  return (
    <svg viewBox="0 0 96 64" aria-hidden>
      <rect x="8" y="12" width="34" height="42" rx="3" {...stroke} />
      <rect x="46" y="8" width="34" height="48" rx="3" {...stroke} />
      <path d="M84 20l8 12-8 12" {...stroke} />
    </svg>
  );
}

function Ring() {
  return (
    <svg viewBox="0 0 72 72" aria-hidden>
      <circle cx="36" cy="36" r="16" {...stroke} />
      <circle cx="36" cy="36" r="26" {...stroke} />
    </svg>
  );
}

function Tripod() {
  return (
    <svg viewBox="0 0 72 80" aria-hidden>
      <rect x="22" y="8" width="28" height="20" rx="3" {...stroke} />
      <path d="M36 28v10M36 38L14 72M36 38l22 34M36 38v34" {...stroke} />
    </svg>
  );
}

function Sun() {
  return (
    <svg viewBox="0 0 72 72" aria-hidden>
      <circle cx="36" cy="36" r="10" {...stroke} />
      <path d="M36 8v10M36 54v10M8 36h10M54 36h10M16 16l7 7M49 49l7 7M56 16l-7 7M23 49l-7 7" {...stroke} />
    </svg>
  );
}

function Arrow() {
  return (
    <svg viewBox="0 0 88 48" aria-hidden>
      <path d="M6 28c18-16 36-6 52 2 6 3 12 2 20-6" {...stroke} />
      <path d="M66 14l14 10-16 4" {...stroke} />
    </svg>
  );
}

function Stars() {
  return (
    <svg viewBox="0 0 72 56" aria-hidden>
      <path d="M14 28l3-8 3 8 8 2-8 3-3 8-3-8-8-3 8-2Z" {...stroke} />
      <path d="M42 16l2-6 2 6 6 2-6 2-2 6-2-6-6-2 6-2Z" {...stroke} />
    </svg>
  );
}

function Chart() {
  return (
    <svg viewBox="0 0 80 56" aria-hidden>
      <path d="M8 48h66M12 40l14-12 12 8 22-22" {...stroke} />
    </svg>
  );
}

function Rec() {
  return (
    <svg viewBox="0 0 84 36" aria-hidden>
      <rect x="4" y="6" width="76" height="24" rx="12" {...stroke} />
      <circle cx="22" cy="18" r="4" fill="currentColor" stroke="none" />
      <path d="M34 22V14h8c3 0 5 1.4 5 4s-2 4-5 4h-8" {...stroke} />
    </svg>
  );
}

function Hash() {
  return (
    <svg viewBox="0 0 56 56" aria-hidden>
      <path d="M20 6l-6 44M40 6l-6 44M8 20h40M6 36h40" {...stroke} />
    </svg>
  );
}

const icons = {
  phone: Phone,
  frame: Frame,
  stories: Stories,
  heart: Heart,
  comment: Comment,
  carousel: Carousel,
  ring: Ring,
  tripod: Tripod,
  sun: Sun,
  arrow: Arrow,
  stars: Stars,
  chart: Chart,
  rec: Rec,
  hash: Hash,
} as const;

type IconName = keyof typeof icons;

const fields: Record<string, { icon: IconName; className: string; drift: number; rot: number }[]> = {
  hero: [
    { icon: "stars", className: "bottom-2 left-2 w-7 xl:bottom-auto xl:left-auto xl:top-8 xl:right-6 xl:w-14", drift: -0.03, rot: 8 },
    { icon: "phone", className: "top-10 left-2 hidden w-12 xl:block", drift: -0.04, rot: -8 },
    { icon: "heart", className: "bottom-6 left-3 hidden w-10 xl:block", drift: -0.03, rot: 12 },
  ],
  course: [
    { icon: "hash", className: "top-1 right-2 w-7 xl:bottom-10 xl:top-auto xl:right-4 xl:w-12", drift: -0.04, rot: 8 },
    { icon: "stories", className: "top-8 right-3 hidden w-24 xl:block", drift: -0.05, rot: 6 },
    { icon: "chart", className: "bottom-8 left-2 hidden w-20 xl:block", drift: -0.03, rot: -4 },
  ],
  shoots: [
    { icon: "sun", className: "top-1 right-2 w-7 xl:top-8 xl:right-4 xl:w-14", drift: -0.04, rot: 6 },
    { icon: "frame", className: "top-12 left-2 hidden w-16 xl:block", drift: -0.04, rot: -6 },
    { icon: "ring", className: "bottom-8 right-3 hidden w-14 xl:block", drift: -0.05, rot: 4 },
  ],
  about: [
    { icon: "heart", className: "top-1 right-2 w-7 xl:top-10 xl:right-4 xl:w-12", drift: -0.04, rot: 10 },
    { icon: "stars", className: "bottom-8 left-2 hidden w-12 xl:block", drift: -0.03, rot: -8 },
  ],
  finale: [
    { icon: "stars", className: "top-1 right-2 w-7 xl:top-8 xl:right-6 xl:w-12", drift: -0.03, rot: 10 },
    { icon: "rec", className: "bottom-4 left-2 hidden w-20 xl:block", drift: -0.03, rot: -6 },
  ],
};

export function DoodleField({ name }: { name: keyof typeof fields }) {
  return (
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden>
      {fields[name].map((item) => {
        const Icon = icons[item.icon];
        return (
          <span
            key={`${item.icon}-${item.className}`}
            className={`doodle ${item.className}`}
            style={{ ["--drift" as string]: item.drift, rotate: `${item.rot}deg` }}
          >
            <Icon />
          </span>
        );
      })}
    </div>
  );
}

export function SketchIcon({ name, className }: { name: IconName; className?: string }) {
  const Icon = icons[name];
  return (
    <span className={`block text-burgundy ${className ?? "w-12"}`} aria-hidden>
      <Icon />
    </span>
  );
}
