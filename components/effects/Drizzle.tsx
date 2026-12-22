"use client";

import { useEffect, useRef } from "react";

type Drop = {
  x: number;
  y: number;
  length: number;
  speed: number;
  opacity: number;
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

    const makeDrop = (): Drop => ({
      x: Math.random() * width,
      y: Math.random() * height,
      length: 8 + Math.random() * 14,
      speed: 0.6 + Math.random() * 0.9,
      opacity: 0.06 + Math.random() * 0.1,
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
      ctx.strokeStyle = "rgba(194, 137, 122, 0.5)";
      ctx.lineWidth = 1;

      for (const drop of drops) {
        ctx.globalAlpha = drop.opacity;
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

  return (
    <canvas
      ref={canvasRef}
      className="drizzle-layer"
      aria-hidden="true"
    />
  );
}
