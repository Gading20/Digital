"use client";

import { useEffect, useRef } from "react";

export default function ReadingProgress() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const bar = ref.current;
    const article = document.querySelector<HTMLElement>(".prose");
    if (!bar || !article) return;

    let raf = 0;
    const update = () => {
      raf = 0;
      const total = article.offsetHeight - window.innerHeight;
      const top = article.getBoundingClientRect().top;
      const progress = total <= 0 ? 0 : Math.min(1, Math.max(0, -top / total));
      bar.style.transform = `scaleX(${progress})`;
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    addEventListener("scroll", schedule, { passive: true });
    addEventListener("resize", schedule);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      removeEventListener("scroll", schedule);
      removeEventListener("resize", schedule);
    };
  }, []);

  return <div ref={ref} className="reading-progress" aria-hidden="true" />;
}
