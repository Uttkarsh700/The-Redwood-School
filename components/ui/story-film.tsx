"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import s from "./our-story.module.css";

type FilmProps = {
  clip: string;
  className: string;
  name: string;
  description: string;
  label?: string;
  caption?: string;
};

export function StoryFilm({ clip, className, name, description, label, caption }: FilmProps) {
  const video = useRef<HTMLVideoElement>(null);
  const preference = useRef<boolean | null>(null);
  const syncPlayback = useRef<() => void>(() => {});
  const [playing, setPlaying] = useState(false);
  const [hasFrame, setHasFrame] = useState(false);
  const [failed, setFailed] = useState(false);
  const path = "/assets/story/" + clip;

  useEffect(() => {
    const player = video.current;
    if (!player) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const connection = (navigator as Navigator & { connection?: { saveData: boolean } }).connection;
    let onScreen = false;
    function sync() {
      if (!player) return;
      const wantsPlayback = preference.current ?? (!motion.matches && !connection?.saveData);
      if (!onScreen || document.hidden || !wantsPlayback) {
        player.pause();
        return;
      }
      if (!player.hasAttribute("src")) player.src = path + ".mp4";
      void player.play().catch(() => { /* The play button remains available if autoplay is blocked. */ });
    }
    const observer = new IntersectionObserver(([entry]) => {
      onScreen = entry.intersectionRatio >= .1;
      sync();
    }, { threshold: .1 });
    syncPlayback.current = sync;
    observer.observe(player);
    motion.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      player.pause();
    };
  }, [path]);

  return <figure className={`${s.film} ${className}`}>
    <Image src={path + ".webp"} alt={description} fill sizes="(max-width: 800px) 45vw, (max-width: 1680px) 22vw, 365px" />
    <video ref={video} muted playsInline loop preload="none" aria-hidden="true" data-ready={hasFrame && !failed}
      onPlaying={() => { setHasFrame(true); setPlaying(true); }} onPause={() => setPlaying(false)}
      onError={() => { setFailed(true); setPlaying(false); }} />
    {caption && <figcaption><span className={s.kicker}>{label}</span><strong>{caption}</strong></figcaption>}
    {!failed && <button type="button" className={s.filmControl} aria-label={`${playing ? "Pause" : "Play"}: ${name}`}
      onClick={() => { preference.current = video.current?.paused ?? true; syncPlayback.current(); }}>
      <svg viewBox="0 0 20 20" width="16" height="16" fill="currentColor" aria-hidden="true">
        {playing ? <path d="M5.5 4h3v12h-3zm6 0h3v12h-3z" /> : <path d="m6 3.5 10 6.5-10 6.5z" />}
      </svg>
    </button>}
  </figure>;
}
