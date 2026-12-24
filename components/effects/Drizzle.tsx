"use client";

import { useEffect, useRef } from "react";

type Drop = {
  x: number;
  y: number;
  length: number;
  speed: number;
  opacity: number;
  hue: "rose" | "gold" | "cream";
};

export function Drizzle({ density = 55 }: { density?: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let drops: Drop[] = [];
    let animationFrame: number;

    const hues: Drop["hue"][] = ["rose", "rose", "gold", "cream"];
    const strokes: Record<Drop["hue"], string> = {
      rose: "rgba(255, 150, 190, 0.9)",
      gold: "rgba(240, 207, 155, 0.9)",
      cream: "rgba(255, 244, 236, 0.85)",
    };

    const makeDrop = (): Drop => ({
      x: Math.random() * width,
      y: Math.random() * height,
      length: 8 + Math.random() * 16,
      speed: 0.5 + Math.random() * 0.9,
      opacity: 0.1 + Math.random() * 0.16,
      hue: hues[Math.floor(Math.random() * hues.length)],
    });

    const resize = () => {
      const parent = canvas.parentElement;
      width = parent?.clientWidth ?? window.innerWidth;
      height = parent?.clientHeight ?? window.innerHeight;
      canvas.width = width;
      canvas.height = height;
      drops = Array.from({ length: density }, makeDrop);
    };

    const tick = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.lineWidth = 1;
      ctx.lineCap = "round";

      for (const drop of drops) {
        ctx.globalAlpha = drop.opacity;
        ctx.strokeStyle = strokes[drop.hue];
        ctx.beginPath();
        ctx.moveTo(drop.x, drop.y);
        ctx.lineTo(drop.x, drop.y + drop.length);
        ctx.stroke();

        drop.y += drop.speed;
        if (drop.y > height) {
          drop.y = -drop.length;
          drop.x = Math.random() * width;
        }
      }

      animationFrame = requestAnimationFrame(tick);
    };

    resize();
    tick();

    window.addEventListener("resize", resize);
    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animationFrame);
    };
  }, [density]);

  return <canvas ref={canvasRef} className="drizzle-layer" aria-hidden="true" />;
}
