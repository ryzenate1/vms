"use client";

import { useEffect, useRef, useState } from "react";
import { clips, type ClipKey } from "@/lib/media";

/**
 * Ambient video that costs nothing until seen: the poster (small WebP) paints first, the MP4 is attached only
 * when the band approaches the viewport, plays while visible and pauses when it scrolls away.
 * Reduced-motion and data-saver visitors keep the poster only. Everyone can pause it (WCAG 2.2.2).
 */
export function VideoBand({ id, className = "", blend, children }: { id: ClipKey; className?: string; blend?: "top" | "bottom" | "both"; children?: React.ReactNode }) {
  const c = clips[id];
  const box = useRef<HTMLDivElement>(null);
  const vid = useRef<HTMLVideoElement>(null);
  const visible = useRef(false);
  const [on, setOn] = useState(false);
  const [paused, setPaused] = useState(false);
  const pausedRef = useRef(false);
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    const el = box.current, v = vid.current;
    if (!el || !v) return;
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || conn?.saveData) return;
    const io = new IntersectionObserver(
      ([e]) => {
        visible.current = e.isIntersecting;
        if (e.isIntersecting) setAllowed(true);
        if (e.isIntersecting && !pausedRef.current) {
          if (!v.src) v.src = c.src;
          v.play().then(() => setOn(true)).catch(() => {});
        } else {
          v.pause();
        }
      },
      { rootMargin: "200px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [c.src]);

  function toggle() {
    const v = vid.current;
    if (!v) return;
    const next = !pausedRef.current;
    pausedRef.current = next;
    setPaused(next);
    if (next) v.pause();
    else if (visible.current) v.play().catch(() => {});
  }

  return (
    <div ref={box} className={`band ${blend ? `blend-${blend}` : ""} ${className}`}>
      <div className="band-media" aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={c.poster} alt="" width={1280} height={720} loading="lazy" decoding="async" />
        <video ref={vid} className={on ? "on" : ""} muted loop playsInline preload="none" tabIndex={-1} />
      </div>
      <div className="band-scrim" />
      {allowed && (
        <button type="button" onClick={toggle} aria-pressed={paused} className="btn btn-white absolute right-4 top-20 z-10 !min-h-11 !px-4 !text-[0.9rem]">
          {paused ? "Play video" : "Pause video"}
        </button>
      )}
      {children}
    </div>
  );
}
