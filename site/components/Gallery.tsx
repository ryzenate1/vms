"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { photos, type PhotoKey } from "@/lib/media";
import { Picture } from "./Picture";

export type Tile = {
  id: PhotoKey;
  /** Grid placement classes (Tailwind), so each page composes its own rhythm. */
  className: string;
  ratio?: string;
  sizes: string;
  /** Set on the first tile of a page when it is above the fold (LCP). */
  priority?: boolean;
};

/** Photo grid + native <dialog> lightbox (focus trap, Esc, backdrop and arrow keys handled by the browser/these handlers). */
export function Gallery({ tiles, className = "" }: { tiles: Tile[]; className?: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);

  const open = (i: number) => {
    setIndex(i);
    dialog.current?.showModal();
  };
  const step = useCallback(
    (d: number) => setIndex((i) => (i + d + tiles.length) % tiles.length),
    [tiles.length],
  );

  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    const onKey = (e: KeyboardEvent) => {
      if (!el.open) return;
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [step]);

  const current = photos[tiles[index].id];

  return (
    <>
      <ul className={className}>
        {tiles.map((t, i) => (
          <li key={t.id} className={t.className}>
            <button
              type="button"
              onClick={() => open(i)}
              className="frame group block h-full w-full cursor-zoom-in p-0"
              aria-label={`View larger: ${photos[t.id].caption}`}
            >
              <Picture
                id={t.id}
                sizes={t.sizes}
                ratio={t.ratio}
                priority={t.priority}
                className="transition-transform duration-500 ease-out group-hover:scale-[1.02]"
              />
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        className="lightbox"
        aria-label="Photo viewer"
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
      >
        <div className="flex h-full flex-col" onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}>
          <div className="flex items-center justify-between px-5 py-4">
            <p className="text-sm text-paper/70" aria-live="polite">
              {index + 1} of {tiles.length}
            </p>
            <button type="button" onClick={() => dialog.current?.close()} className="btn btn-line !min-h-11 !px-5">
              Close
            </button>
          </div>
          <div className="relative flex min-h-0 flex-1 items-center justify-center px-3 md:px-16">
            <Picture
              id={tiles[index].id}
              sizes="100vw"
              className="max-h-full w-auto max-w-full rounded-[6px] object-contain"
            />
            <button type="button" onClick={() => step(-1)} aria-label="Previous photo" className="btn btn-line absolute left-2 !h-12 !min-h-12 !w-12 !px-0 bg-ink/60 md:left-4">‹</button>
            <button type="button" onClick={() => step(1)} aria-label="Next photo" className="btn btn-line absolute right-2 !h-12 !min-h-12 !w-12 !px-0 bg-ink/60 md:right-4">›</button>
          </div>
          <p className="px-5 py-4 text-center text-paper/80">{current.caption}</p>
        </div>
      </dialog>
    </>
  );
}
