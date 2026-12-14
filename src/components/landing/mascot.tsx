import { useLayoutEffect, useRef, useState } from "react";

type MascotProps = {
  src: string;
  alt: string;
  width: number;
  height: number;
  quote?: string;
  className?: string;
  frameClassName?: string;
  priority?: boolean;
};

export function Mascot({
  src,
  alt,
  width,
  height,
  quote,
  className,
  frameClassName,
  priority,
}: MascotProps) {
  const ref = useRef<HTMLElement>(null);
  const [armed, setArmed] = useState(false);
  const [shown, setShown] = useState(false);

  useLayoutEffect(() => {
    const node = ref.current;
    if (!node) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const rect = node.getBoundingClientRect();
    const inView = rect.top < window.innerHeight * 0.92 && rect.bottom > 0;
    if (reduce || inView) {
      setShown(true);
      return;
    }
    setArmed(true);
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) setShown(true);
      },
      { threshold: 0.2 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <figure ref={ref} className={`mascot relative w-fit ${armed ? "armed" : ""} ${shown ? "is-in" : ""} ${frameClassName ?? ""}`}>
      <div className="relative">
        <span className="mascot-shadow" aria-hidden />
        <img
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          className={`mascot-img relative z-10 ${className ?? ""}`}
        />
      </div>
      {quote ? (
        <figcaption className="relative z-10 mx-auto mt-3 max-w-44 rounded-2xl bg-card px-3 py-2 text-center font-script text-xl leading-tight text-burgundy shadow-card">
          {quote}
        </figcaption>
      ) : null}
    </figure>
  );
}
