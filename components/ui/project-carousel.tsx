"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import s from "./project-showcase.module.css";

export function ProjectCarousel({count, children}: {count:number; children:ReactNode}) {
  const section = useRef<HTMLElement>(null);
  const rail = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [pinned, setPinned] = useState(false);
  const navigate = useRef<(target:number) => void>(() => {});

  useEffect(() => {
    const root = section.current!, track = rail.current!;
    const stage = track.parentElement!;
    root.style.setProperty("--scroll-distance", (count - 1) * 450 + "px");
    const first = track.children[0] as HTMLElement;
    const second = track.children[1] as HTMLElement;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let step = 1, pin = false, frame = 0;
    const pinnedRange = () => root.offsetHeight - stage.offsetHeight;
    const startY = () => root.getBoundingClientRect().top + window.scrollY;
    const update = () => {
      frame = 0;
      if (!pin) return;
      const progress = Math.max(0, Math.min(1, -root.getBoundingClientRect().top / pinnedRange()));
      track.scrollLeft = progress * step * (count - 1);
    };
    const onPageScroll = () => { if (!frame && pin) frame = requestAnimationFrame(update); };
    const onRailScroll = () => setIndex(Math.max(0, Math.min(count - 1, Math.round(track.scrollLeft / step))));
    const measure = () => {
      step = second.offsetLeft - first.offsetLeft;
      pin = !reduced.matches && stage.scrollHeight <= window.innerHeight + 1 && window.innerWidth >= 700;
      root.dataset.pinned = String(pin);
      setPinned(pin);
      if (pin) update();
      onRailScroll();
    };
    navigate.current = target => {
      const i = Math.max(0, Math.min(count - 1, target));
      const behavior = reduced.matches ? "instant" : "smooth";
      if (pin) window.scrollTo({top:startY() + pinnedRange() * i / (count - 1), behavior});
      else track.scrollTo({left:step * i, behavior});
    };
    const horizontalWheel = (e:WheelEvent) => {
      if (!pin || Math.abs(e.deltaX) <= Math.abs(e.deltaY) || e.ctrlKey) return;
      e.preventDefault();
      const scale = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? track.clientWidth : 1;
      window.scrollBy({top:e.deltaX * scale * pinnedRange() / (step * (count-1)), behavior:"instant"});
    };
    // Horizontal touch gestures on a pinned tablet advance the page to the same chapter.
    let touchX = 0, touchY = 0;
    const touchStart = (e:TouchEvent) => { touchX = e.touches[0].clientX; touchY = e.touches[0].clientY; };
    const touchEnd = (e:TouchEvent) => {
      const dx = touchX - e.changedTouches[0].clientX;
      if (pin && Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(touchY - e.changedTouches[0].clientY))
        navigate.current(Math.round(track.scrollLeft / step) + Math.sign(dx));
    };
    const resize = new ResizeObserver(measure);
    resize.observe(first);
    resize.observe(stage);
    const visibility = new IntersectionObserver(entries => {
      for (const entry of entries) (entry.target as HTMLElement).dataset.visible = String(entry.isIntersecting);
    }, {threshold:.1});
    for (const card of track.children) visibility.observe(card);
    const textVisibility = new IntersectionObserver(entries => {
      for (const entry of entries) (entry.target as HTMLElement).dataset.revealed = String(entry.intersectionRatio >= .15);
    }, {root:track, threshold:[0,.15]});
    track.querySelectorAll("." + s.copy).forEach(copy => textVisibility.observe(copy));
    measure();
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", onPageScroll, {passive:true});
    track.addEventListener("scroll", onRailScroll, {passive:true});
    track.addEventListener("wheel", horizontalWheel, {passive:false});
    track.addEventListener("touchstart", touchStart, {passive:true});
    track.addEventListener("touchend", touchEnd, {passive:true});
    reduced.addEventListener("change", measure);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect(); visibility.disconnect(); textVisibility.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", onPageScroll);
      track.removeEventListener("scroll", onRailScroll);
      track.removeEventListener("wheel", horizontalWheel);
      track.removeEventListener("touchstart", touchStart);
      track.removeEventListener("touchend", touchEnd);
      reduced.removeEventListener("change", measure);
    };
  }, [count]);

  return <section id="projects" ref={section} className={s.section} aria-labelledby="projects-title">
    <div className={s.stage}>
      <h2 id="projects-title">Build real-world projects.<br/>Engineer intelligent systems.</h2>
      <div ref={rail} className={s.rail} tabIndex={0} role="region" aria-label="Student project showcase"
        onKeyDown={e => {
          const targets:Record<string,number> = {ArrowRight:index+1, ArrowLeft:index-1, Home:0, End:count-1};
          if (e.key in targets) { e.preventDefault(); navigate.current(targets[e.key]); }
        }}>{children}</div>
      {pinned && <a className={s.skip} href="#after-projects">Skip project carousel</a>}
    </div>
    <span id="after-projects" tabIndex={-1} className={s.end} />
  </section>;
}
