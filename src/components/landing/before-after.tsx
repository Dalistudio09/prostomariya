import { useRef, useState } from "react";

export function BeforeAfter({
  before,
  after,
  width,
  height,
}: {
  before: string;
  after: string;
  width: number;
  height: number;
}) {
  const frame = useRef<HTMLDivElement>(null);
  const [value, setValue] = useState(50);

  function setFromX(clientX: number) {
    const rect = frame.current?.getBoundingClientRect();
    if (!rect) return;
    setValue(Math.min(100, Math.max(0, ((clientX - rect.left) / rect.width) * 100)));
  }

  return (
    <div ref={frame} className="relative overflow-hidden rounded-xl" style={{ aspectRatio: `${width} / ${height}` }}>
      <img src={after} alt="После" width={width} height={height} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
      <img
        src={before}
        alt="До"
        width={width}
        height={height}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover"
        style={{ clipPath: `inset(0 ${100 - value}% 0 0)` }}
      />
      <span className="absolute top-3 left-3 rounded-full bg-paper/90 px-2 py-1 text-xs font-semibold text-muted">До</span>
      <span className="absolute top-3 right-3 rounded-full bg-paper/90 px-2 py-1 text-xs font-semibold text-burgundy">После</span>
      <div className="absolute inset-y-0 w-px bg-paper" style={{ left: `${value}%` }} aria-hidden />
      <button
        type="button"
        role="slider"
        aria-label="До и после"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(value)}
        className="absolute top-0 bottom-0 w-11 -translate-x-1/2 touch-none"
        style={{ left: `${value}%` }}
        onPointerDown={(event) => event.currentTarget.setPointerCapture(event.pointerId)}
        onPointerMove={(event) => {
          if (!event.currentTarget.hasPointerCapture(event.pointerId)) return;
          setFromX(event.clientX);
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") setValue((current) => Math.max(0, current - 5));
          if (event.key === "ArrowRight") setValue((current) => Math.min(100, current + 5));
        }}
      >
        <span className="absolute top-1/2 left-1/2 size-11 -translate-x-1/2 -translate-y-1/2 rounded-full border border-burgundy bg-paper" />
      </button>
    </div>
  );
}
