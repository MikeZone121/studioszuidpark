import { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";

type Photo = { src: string; alt: string };

export default function Gallery({ photos }: { photos: Photo[] }) {
  const [index, setIndex] = useState<number | null>(null);

  const close = useCallback(() => setIndex(null), []);
  const step = useCallback(
    (delta: number) =>
      setIndex((current) =>
        current === null ? current : (current + delta + photos.length) % photos.length,
      ),
    [photos.length],
  );

  useEffect(() => {
    if (index === null) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") step(1);
      if (event.key === "ArrowLeft") step(-1);
    };

    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [index, close, step]);

  const active = index === null ? null : photos[index];

  return (
    <>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
        {photos.map((photo, i) => (
          <li key={photo.src + i}>
            <button
              type="button"
              onClick={() => setIndex(i)}
              className="group relative block aspect-4/3 w-full overflow-hidden rounded-sm bg-sand"
            >
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute inset-0 bg-ink/0 transition-colors duration-300 group-hover:bg-ink/25" />
              <span className="sr-only">Vergroot foto: {photo.alt}</span>
            </button>
          </li>
        ))}
      </ul>

      {/* Rendered on <body> so no animated ancestor can clip the overlay. */}
      {active !== null &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={active.alt}
            className="fixed inset-0 z-100 flex flex-col bg-ink/95 p-4 sm:p-8"
            onClick={close}
          >
            <div className="flex justify-end">
              <button
                type="button"
                onClick={close}
                aria-label="Sluiten"
                autoFocus
                className="rounded-sm p-2 text-4xl leading-none text-white/70 transition-colors hover:text-white"
              >
                ×
              </button>
            </div>

            <div
              className="flex min-h-0 flex-1 items-center justify-center gap-2 sm:gap-6"
              onClick={(event) => event.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="Vorige foto"
                className="shrink-0 rounded-sm px-2 py-4 text-3xl text-white/60 transition-colors hover:text-white sm:px-4"
              >
                ‹
              </button>
              <img
                src={active.src}
                alt={active.alt}
                className="max-h-full min-h-0 w-auto max-w-full rounded-sm object-contain"
              />
              <button
                type="button"
                onClick={() => step(1)}
                aria-label="Volgende foto"
                className="shrink-0 rounded-sm px-2 py-4 text-3xl text-white/60 transition-colors hover:text-white sm:px-4"
              >
                ›
              </button>
            </div>

            <p className="mt-4 text-center text-sm text-white/60">
              {active.alt} — {(index ?? 0) + 1} / {photos.length}
            </p>
          </div>,
          document.body,
        )}
    </>
  );
}
