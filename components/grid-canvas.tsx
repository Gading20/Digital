"use client";

import { useEffect, useRef } from "react";

export default function GridCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let frame = 0;
    const resize = () => {
      canvas.width = innerWidth * devicePixelRatio;
      canvas.height = innerHeight * devicePixelRatio;
      canvas.style.width = `${innerWidth}px`;
      canvas.style.height = `${innerHeight}px`;
    };
    resize();
    const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
    const onResize = () => {
      resize();
      if (reduceMotion.matches) start();
    };
    addEventListener("resize", onResize);
    const dots = Array.from({ length: 75 }, () => ({
      x: Math.random(),
      y: Math.random(),
      speed: Math.random() * 0.00025 + 0.00004,
    }));
    const draw = (time: number) => {
      const { width: w, height: h } = canvas;
      ctx.clearRect(0, 0, w, h);
      ctx.strokeStyle = "rgba(199,243,107,.07)";
      ctx.lineWidth = devicePixelRatio;
      for (let y = -h; y < h * 2; y += 100 * devicePixelRatio) {
        ctx.beginPath();
        ctx.moveTo(0, y + (reduceMotion.matches ? 0 : Math.sin(time / 3000) * 8));
        ctx.lineTo(w, y + w * 0.34);
        ctx.stroke();
      }
      dots.forEach((dot) => {
        if (!reduceMotion.matches) {
          dot.y -= dot.speed;
          if (dot.y < 0) dot.y = 1;
        }
        ctx.fillStyle = "rgba(199,243,107,.45)";
        ctx.beginPath();
        ctx.arc(dot.x * w, dot.y * h, 1.2 * devicePixelRatio, 0, Math.PI * 2);
        ctx.fill();
      });
      if (!reduceMotion.matches) frame = requestAnimationFrame(draw);
    };
    const start = () => {
      cancelAnimationFrame(frame);
      draw(0);
    };
    start();
    reduceMotion.addEventListener("change", start);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("resize", onResize);
      reduceMotion.removeEventListener("change", start);
    };
  }, []);

  return <canvas ref={ref} className="webgl" aria-hidden="true" />;
}
