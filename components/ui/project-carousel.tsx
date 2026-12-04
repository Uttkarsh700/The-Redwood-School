"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import s from "./project-showcase.module.css";

export function ProjectCarousel({count, children}: {count:number; children:ReactNode}) {
  const section = useRef<HTMLElement>(null);
  const rail = useRef<HTMLDivElement>(null);
  const [pinned, setPinned] = useState(false);

  useEffect(() => {
    const root = section.current!, track = rail.current!;
    const stage = track.parentElement!;
    root.style.setProperty("--scroll-distance", (count - 1) * 450 + "px");
    const first = track.children[0] as HTMLElement;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let travel = 0, pin = false, frame = 0;
    let stops: number[] = [];
    const pinnedRange = () => root.offsetHeight - stage.offsetHeight;
    const startY = () => root.getBoundingClientRect().top + window.scrollY;
    const update = () => {
      frame = 0;
      if (!pin) return;
      const progress = Math.max(0, Math.min(1, -root.getBoundingClientRect().top / pinnedRange()));
      track.scrollLeft = progress * travel;
    };
    const onPageScroll = () => { if (!frame && pin) frame = requestAnimationFrame(update); };
    const measure = () => {
      root.style.setProperty("--rail-bleed", Math.max(0, root.getBoundingClientRect().left) + "px");
      travel = track.scrollWidth - track.clientWidth;
      const firstLeft = first.offsetLeft;
      stops = Array.from(track.children, card => (card as HTMLElement).offsetLeft - firstLeft)
        .filter(offset => offset < travel);
      stops.push(travel);
      pin = travel > 0 && !reduced.matches && stage.scrollHeight <= window.innerHeight + 1 && window.innerWidth >= 700;
      root.dataset.pinned = String(pin);
      setPinned(pin);
      if (pin) update();
    };
    const navigate = (key: string) => {
      let offset: number;
      switch (key) {
        case "Home": offset = 0; break;
        case "End": offset = travel; break;
        case "ArrowRight": offset = stops.find(x => x > track.scrollLeft + 1) ?? travel; break;
        case "ArrowLeft": offset = stops.findLast(x => x < track.scrollLeft - 1) ?? 0; break;
        default: return false;
      }
      const behavior = reduced.matches ? "instant" : "smooth";
      if (pin) window.scrollTo({top:startY() + pinnedRange() * offset / travel, behavior});
      else track.scrollTo({left:offset, behavior});
      return true;
    };
    const keyDown = (e:KeyboardEvent) => {
      if (navigate(e.key)) e.preventDefault();
    };
    const horizontalWheel = (e:WheelEvent) => {
      if (!pin || Math.abs(e.deltaX) <= Math.abs(e.deltaY) || e.ctrlKey) return;
      e.preventDefault();
      const scale = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? track.clientWidth : 1;
      window.scrollBy({top:e.deltaX * scale * pinnedRange() / travel, behavior:"instant"});
    };
    // Horizontal touch gestures on a pinned tablet advance the page to the same chapter.
    let touchX = 0, touchY = 0;
    const touchStart = (e:TouchEvent) => { touchX = e.touches[0].clientX; touchY = e.touches[0].clientY; };
    const touchEnd = (e:TouchEvent) => {
      const dx = touchX - e.changedTouches[0].clientX;
      if (pin && Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(touchY - e.changedTouches[0].clientY))
        navigate(dx > 0 ? "ArrowRight" : "ArrowLeft");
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
    track.addEventListener("keydown", keyDown);
    track.addEventListener("wheel", horizontalWheel, {passive:false});
    track.addEventListener("touchstart", touchStart, {passive:true});
    track.addEventListener("touchend", touchEnd, {passive:true});
    reduced.addEventListener("change", measure);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect(); visibility.disconnect(); textVisibility.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", onPageScroll);
      track.removeEventListener("keydown", keyDown);
      track.removeEventListener("wheel", horizontalWheel);
      track.removeEventListener("touchstart", touchStart);
      track.removeEventListener("touchend", touchEnd);
      reduced.removeEventListener("change", measure);
    };
  }, [count]);

  return <section id="projects" ref={section} className={s.section} aria-labelledby="projects-title">
    <div className={s.stage}>
      <h2 id="projects-title">Build real-world projects.<br/>Engineer intelligent systems.</h2>
      <div ref={rail} className={s.rail} tabIndex={0} role="region" aria-label="Student project showcase">{children}</div>
      {pinned && <a className={s.skip} href="#after-projects">Skip project carousel</a>}
    </div>
    <span id="after-projects" tabIndex={-1} className={s.end} />
  </section>;
}
