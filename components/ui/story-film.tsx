"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import s from "./our-story.module.css";

type FilmProps = {
  clip: string;
  className: string;
  description: string;
  label?: string;
  caption?: string;
};

export function StoryFilm({ clip, className, description, label, caption }: FilmProps) {
  const video = useRef<HTMLVideoElement>(null);
  const [hasFrame, setHasFrame] = useState(false);
  const path = "/assets/story/" + clip;

  useEffect(() => {
    const player = video.current;
    if (!player) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const connection = (navigator as Navigator & { connection?: { saveData: boolean } }).connection;
    let onScreen = false;
    function sync() {
      if (!player) return;
      if (!onScreen || document.hidden || motion.matches || connection?.saveData) {
        player.pause();
        return;
      }
      if (!player.hasAttribute("src")) player.src = path + ".mp4";
      void player.play().catch(() => { /* The poster stays visible if autoplay is blocked. */ });
    }
    const observer = new IntersectionObserver(([entry]) => {
      onScreen = entry.intersectionRatio >= .1;
      sync();
    }, { threshold: .1 });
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
    <video ref={video} muted playsInline loop preload="none" aria-hidden="true" data-ready={hasFrame}
      onPlaying={() => setHasFrame(true)} onError={() => setHasFrame(false)} />
    {caption && <figcaption><span className={s.kicker}>{label}</span><strong>{caption}</strong></figcaption>}
  </figure>;
}
