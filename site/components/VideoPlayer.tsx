"use client";

import { useState } from "react";
import { video } from "@/lib/media";

/** Click-to-play: no video bytes are requested until the visitor asks for them. */
export function VideoPlayer({ className = "" }: { className?: string }) {
  const [playing, setPlaying] = useState(false);
  return (
    <div className={`frame ${className}`} style={{ aspectRatio: `${video.w} / ${video.h}` }}>
      {playing ? (
        <video
          src={video.src}
          poster={video.poster}
          controls
          autoPlay
          playsInline
          preload="none"
          aria-label={video.alt}
          className="h-full w-full object-cover"
        />
      ) : (
        <button type="button" onClick={() => setPlaying(true)} className="group relative block h-full w-full cursor-pointer p-0" aria-label={`Play video. ${video.alt}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={video.poster} alt="" width={video.w} height={video.h} loading="lazy" decoding="async" className="h-full w-full object-cover" />
          <span className="absolute inset-0 grid place-items-center bg-ink/20 transition-colors group-hover:bg-ink/10">
            <span className="grid h-16 w-16 place-items-center rounded-full bg-amber text-ink">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>
            </span>
          </span>
        </button>
      )}
    </div>
  );
}
