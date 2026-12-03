"use client";

import { useEffect, useRef } from "react";
import s from "./redwood-experience.module.css";

const base = "/assets/experience/";
const scenes = [
  { caption: "Inside a project lab", video: "coding.mp4", poster: "pair-programming.jpg" },
  { caption: "Pair programming", image: "pair-programming.jpg" },
  { caption: "Building at the terminal", video: "workstation.mp4", poster: "code-review.jpg" },
  { caption: "One-on-one code review", image: "code-review.jpg" },
];

export function DynamicFrameLayout({ scene, running }: { scene: number; running: boolean }) {
  const stage = useRef<HTMLElement>(null);
  const active = scene % scenes.length;
  useEffect(() => {
    stage.current?.querySelectorAll("video").forEach(video => {
      if (running && Number(video.dataset.scene) === active) {
        void video.play().catch(() => {});
      } else video.pause();
    });
  }, [active, running]);
  return <figure ref={stage} className={s.film}>
    {scenes.map((item, index) => item.video
      ? <video key={item.video} className={s.shot} data-scene={index} data-active={index === active}
          src={base + item.video} poster={base + item.poster} preload="none" muted loop playsInline aria-hidden="true" />
      : <img key={item.image} className={s.shot} data-active={index === active} src={base + item.image} loading="lazy" alt="" />)}
    <figcaption><small>Redwood studio</small><strong>{scenes[active].caption}</strong>
      <span className={s.reel} aria-hidden="true">{scenes.map((item,i) => <i key={item.caption} data-active={i === active} />)}</span>
    </figcaption>
  </figure>;
}
