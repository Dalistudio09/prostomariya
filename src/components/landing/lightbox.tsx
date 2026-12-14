import { useEffect, useRef, useState, type TouchEvent } from "react";

export type Slide = {
  src: string;
  width: number;
  height: number;
  alt: string;
};

export function Lightbox({
  images,
  start,
  onClose,
}: {
  images: Slide[];
  start: number | null;
  onClose: () => void;
}) {
  const [index, setIndex] = useState(0);

  const open = start !== null;
  const closeRef = useRef(onClose);
  closeRef.current = onClose;

  useEffect(() => {
    if (start !== null) setIndex(start);
  }, [start]);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    history.pushState({ mariaLightbox: 1 }, "");
    const onPop = () => closeRef.current();
    window.addEventListener("popstate", onPop);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("popstate", onPop);
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        if (history.state?.mariaLightbox) history.back();
        else closeRef.current();
      }
      if (event.key === "ArrowRight") setIndex((value) => (value + 1) % images.length);
      if (event.key === "ArrowLeft") setIndex((value) => (value - 1 + images.length) % images.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, images.length]);

  useEffect(() => {
    if (start === null) return;
    for (const next of [index - 1, index + 1]) {
      const slide = images[(next + images.length) % images.length];
      if (!slide) continue;
      const image = new Image();
      image.src = slide.src;
    }
  }, [index, start, images]);

  if (start === null) return null;
  const slide = images[index] ?? images[0];
  if (!slide) return null;

  function close() {
    if (history.state?.mariaLightbox) history.back();
    else onClose();
  }

  function swipe(event: TouchEvent<HTMLDivElement>) {
    const startX = Number(event.currentTarget.getAttribute("data-x") || 0);
    const startY = Number(event.currentTarget.getAttribute("data-y") || 0);
    const dx = event.changedTouches[0].clientX - startX;
    const dy = event.changedTouches[0].clientY - startY;
    if (Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(dy)) return;
    setIndex((value) => (value + (dx < 0 ? 1 : -1) + images.length) % images.length);
  }

  return (
    <div
      className="lightbox flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Просмотр фото"
      onClick={close}
      data-x="0"
      data-y="0"
      onTouchStart={(event) => {
        event.currentTarget.setAttribute("data-x", String(event.touches[0].clientX));
        event.currentTarget.setAttribute("data-y", String(event.touches[0].clientY));
      }}
      onTouchEnd={swipe}
    >
      <button
        type="button"
        className="absolute top-3 right-3 inline-flex size-11 items-center justify-center rounded-full bg-paper text-ink"
        aria-label="Закрыть"
        onClick={(event) => {
          event.stopPropagation();
          close();
        }}
      >
        <span aria-hidden className="text-2xl leading-none">
          ×
        </span>
      </button>
      {images.length > 1 ? (
        <>
          <button
            type="button"
            className="absolute left-2 inline-flex size-11 items-center justify-center rounded-full bg-paper text-ink"
            aria-label="Предыдущее фото"
            onClick={(event) => {
              event.stopPropagation();
              setIndex((value) => (value - 1 + images.length) % images.length);
            }}
          >
            ‹
          </button>
          <button
            type="button"
            className="absolute right-2 inline-flex size-11 items-center justify-center rounded-full bg-paper text-ink"
            aria-label="Следующее фото"
            onClick={(event) => {
              event.stopPropagation();
              setIndex((value) => (value + 1) % images.length);
            }}
          >
            ›
          </button>
        </>
      ) : null}
      <img
        src={slide.src}
        alt={slide.alt}
        width={slide.width}
        height={slide.height}
        className="max-h-[85vh] max-w-full object-contain"
        onClick={(event) => event.stopPropagation()}
      />
      {images.length > 1 ? (
        <p className="absolute bottom-4 text-sm text-paper">
          {index + 1} / {images.length}
        </p>
      ) : null}
    </div>
  );
}
