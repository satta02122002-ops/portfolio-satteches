"use client";

import { useEffect, useRef } from "react";

const CELL = 40;

/**
 * Decorative canvas behind the hero: small amber "shipments" glide along the
 * floor grid. Pauses off-screen and in background tabs; not drawn at all for
 * reduced-motion visitors (the static CSS grid stays).
 */
export function GridBackdrop() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    type P = { x: number; y: number; dx: number; dy: number; speed: number; life: number; max: number };
    let w = 0;
    let h = 0;
    let dots: P[] = [];
    let raf = 0;
    let visible = true;
    let last = 0;

    const spawn = (): P => {
      const horizontal = Math.random() < 0.6;
      const dir = Math.random() < 0.5 ? -1 : 1;
      const cols = Math.max(1, Math.floor(w / CELL));
      const rows = Math.max(1, Math.floor(h / CELL));
      return {
        x: horizontal ? Math.random() * w : Math.floor(Math.random() * cols) * CELL,
        y: horizontal ? Math.floor(Math.random() * rows) * CELL : Math.random() * h,
        dx: horizontal ? dir : 0,
        dy: horizontal ? 0 : dir,
        speed: 14 + Math.random() * 22,
        life: 0,
        max: 4 + Math.random() * 5,
      };
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const r = canvas.getBoundingClientRect();
      w = r.width;
      h = r.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = w < 640 ? 10 : 22;
      dots = Array.from({ length: count }, spawn);
    };

    const frame = (t: number) => {
      const dt = Math.min(0.05, (t - (last || t)) / 1000);
      last = t;
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        d.life += dt;
        d.x += d.dx * d.speed * dt;
        d.y += d.dy * d.speed * dt;
        const k = d.life / d.max;
        const alpha = Math.sin(Math.min(1, k) * Math.PI) * 0.75;
        if (k >= 1 || d.x < -20 || d.x > w + 20 || d.y < -20 || d.y > h + 20) {
          dots[i] = spawn();
          continue;
        }
        const tail = 34;
        const g = ctx.createLinearGradient(d.x - d.dx * tail, d.y - d.dy * tail, d.x, d.y);
        g.addColorStop(0, "rgba(255,154,60,0)");
        g.addColorStop(1, `rgba(255,154,60,${alpha * 0.55})`);
        ctx.strokeStyle = g;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(d.x - d.dx * tail, d.y - d.dy * tail);
        ctx.lineTo(d.x, d.y);
        ctx.stroke();
        ctx.fillStyle = `rgba(255,170,90,${alpha})`;
        ctx.beginPath();
        ctx.arc(d.x, d.y, 1.6, 0, Math.PI * 2);
        ctx.fill();
      }
      if (visible && !document.hidden) raf = requestAnimationFrame(frame);
    };

    const start = () => {
      cancelAnimationFrame(raf);
      last = 0;
      if (visible && !document.hidden) raf = requestAnimationFrame(frame);
    };

    resize();
    start();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      start();
    });
    io.observe(canvas);
    document.addEventListener("visibilitychange", start);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", start);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" />;
}
