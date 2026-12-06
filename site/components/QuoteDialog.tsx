"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { QuoteForm } from "./QuoteForm";

/**
 * Any link marked data-quote (href="/contact/#quote") opens this dialog instead of navigating.
 * Without JavaScript the link simply goes to the contact page form.
 */
export function QuoteDialog() {
  const ref = useRef<HTMLDialogElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("[data-quote]");
      if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
      if (pathname.replace(/\/$/, "") === "/contact") return; // the page already shows the form
      e.preventDefault();
      e.stopPropagation();
      ref.current?.showModal();
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [pathname]);

  useEffect(() => ref.current?.close(), [pathname]);

  return (
    <dialog
      ref={ref}
      aria-labelledby="quote-dialog-h"
      className="m-auto w-[min(40rem,calc(100vw-1.5rem))] max-h-[92dvh] overflow-auto rounded-[18px] border-0 bg-paper p-0 text-ink backdrop:bg-ink/60"
      onClick={(e) => e.target === e.currentTarget && ref.current?.close()}
    >
      <div className="p-6 md:p-9">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 id="quote-dialog-h" className="h2 !text-[clamp(1.75rem,3.4vw,2.5rem)]">Request a quote</h2>
            <p className="muted mt-2">Tell us the job and the site. Minimum booking is 3 hours.</p>
          </div>
          <button type="button" onClick={() => ref.current?.close()} className="btn btn-white !min-h-11 !px-4" aria-label="Close quote form">Close</button>
        </div>
        <div className="mt-7"><QuoteForm idPrefix="qd" onDone={() => ref.current?.close()} /></div>
      </div>
    </dialog>
  );
}
