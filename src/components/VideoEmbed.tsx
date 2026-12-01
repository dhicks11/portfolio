"use client";

import { useState } from "react";

interface VideoEmbedProps {
  embedUrl: string;
  title: string;
}

/** Extracts the YouTube video ID from a standard /embed/<id> URL. */
function getYouTubeId(embedUrl: string): string | null {
  const match = embedUrl.match(/\/embed\/([a-zA-Z0-9_-]+)/);
  return match ? match[1] : null;
}

export default function VideoEmbed({ embedUrl, title }: VideoEmbedProps) {
  const [loaded, setLoaded] = useState(false);
  const videoId = getYouTubeId(embedUrl);
  const watchUrl = videoId ? `https://www.youtube.com/watch?v=${videoId}` : embedUrl;

  if (loaded) {
    return (
      <div className="relative mb-6 rounded-lg overflow-hidden border border-[var(--color-border)] aspect-video">
        <iframe
          src={`${embedUrl}?autoplay=1`}
          title={title}
          allow="autoplay"
          allowFullScreen
          className="absolute inset-0 h-full w-full"
        />
      </div>
    );
  }

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => setLoaded(true)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          setLoaded(true);
        }
      }}
      aria-label={`Play ${title}`}
      className="group relative mb-6 block w-full rounded-lg overflow-hidden border border-[var(--color-border)] aspect-video bg-[var(--color-surface-2)] cursor-pointer"
    >
      {videoId && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={`https://img.youtube.com/vi/${videoId}/hqdefault.jpg`}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover"
          loading="lazy"
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).style.display = "none";
          }}
        />
      )}
      <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors" />
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-white">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/95 text-[var(--color-accent)] shadow-lg transition-transform group-hover:scale-105">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
            <path d="M8 5v14l11-7z" />
          </svg>
        </div>
        <span className="text-xs font-semibold tracking-wide uppercase bg-black/50 px-3 py-1 rounded-full">
          Watch Demo
        </span>
      </div>
      <a
        href={watchUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={(e) => e.stopPropagation()}
        className="absolute bottom-3 right-3 text-[11px] font-medium text-white/90 bg-black/50 hover:bg-black/70 px-2.5 py-1 rounded-full transition-colors"
      >
        Watch on YouTube ↗
      </a>
    </div>
  );
}
