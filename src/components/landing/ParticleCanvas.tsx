"use client";

import { useEffect, useRef } from "react";

type ParticleCanvasProps = {
  pointerSize?: number;
  pointerColor?: string;
};

type RGB = readonly [number, number, number];

export function ParticleCanvas({
  pointerSize = 3.2,
  pointerColor = "#BC9452",
}: ParticleCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext("2d");
    if (!context) return;
    const particleContext = context;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const colors: RGB[] = [
      [188, 148, 82],
      [188, 148, 82],
      [188, 148, 82],
      [165, 132, 78],
      [72, 104, 130],
      [125, 130, 139],
    ];
    const tau = Math.PI * 2;
    const particles: Particle[] = [];
    let frame = 0;
    let width = 1;
    let height = 1;
    let scale = 1;
    let tick = 0;
    let disposed = false;
    let visible = true;

    const source = {
      x: 0,
      y: 0,
      rad: Math.random() * tau,
      controlled: false,
    };

    class Particle {
      dist: number;
      rad: number;
      baseSpeed: number;
      variedSpeed: number;
      size: number;
      color: RGB;

      constructor() {
        this.dist = Math.sqrt(Math.random()) * scale * 0.52;
        this.rad = Math.random() * tau;
        this.baseSpeed = 0.001 + 0.001 * Math.random();
        this.variedSpeed = 0.0005 + 0.0005 * Math.random();
        this.size = 2.4 + 1.4 * Math.random();
        this.color = colors[Math.floor(Math.random() * colors.length)];
      }

      draw() {
        const speedMultiplier = reducedMotion.matches ? 0.18 : 1;
        const angularSpeed =
          (this.baseSpeed +
            this.variedSpeed * Math.sin(this.rad * 7 + tick / 100)) *
          speedMultiplier;
        this.rad += angularSpeed;

        const x = this.dist * Math.cos(this.rad);
        const y = this.dist * Math.sin(this.rad);
        const distanceSquared = (x - source.x) ** 2 + (y - source.y) ** 2;
        const sizeProportion = Math.sqrt(scale) / Math.sqrt(Math.max(distanceSquared, 1));
        const alpha = Math.min(0.82, 0.18 + sizeProportion * 0.4);
        const [red, green, blue] = this.color;

        particleContext.fillStyle = `rgba(${red}, ${green}, ${blue}, ${alpha})`;
        particleContext.beginPath();
        particleContext.arc(x, y, Math.min(this.size * sizeProportion, 4.5), 0, tau);
        particleContext.fill();
      }
    }

    const resize = () => {
      const bounds = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.6);
      width = Math.max(1, bounds.width);
      height = Math.max(1, bounds.height);
      scale = Math.min(width, height);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      context.fillStyle = "#07152F";
      context.fillRect(0, 0, width, height);
    };

    const render = () => {
      if (disposed) return;
      frame = requestAnimationFrame(render);
      if (!visible) return;

      tick += 1;
      context.setTransform(
        canvas.width / width,
        0,
        0,
        canvas.height / height,
        0,
        0,
      );
      context.globalCompositeOperation = "source-over";
      context.fillStyle = "rgba(7, 21, 47, 0.17)";
      context.fillRect(0, 0, width, height);
      context.globalCompositeOperation = "lighter";

      const targetCount = width < 700 ? 105 : 190;
      if (particles.length < targetCount) particles.push(new Particle());

      if (!source.controlled) {
        const speed = reducedMotion.matches ? -0.001 : -0.01;
        source.rad += speed + Math.sin(source.rad * 6 + tick / 100) * 0.005;
        const distance = 128 + Math.sin(source.rad * 5 + tick / 100) * 48;
        source.x = distance * Math.cos(source.rad);
        source.y = distance * Math.sin(source.rad);
      }

      context.save();
      context.translate(width / 2, height / 2);
      context.fillStyle = pointerColor;
      context.beginPath();
      context.arc(source.x, source.y, pointerSize, 0, tau);
      context.fill();
      particles.forEach((particle) => particle.draw());
      context.restore();
    };

    const onPointerMove = (event: PointerEvent) => {
      const bounds = canvas.getBoundingClientRect();
      const inside =
        event.clientX >= bounds.left &&
        event.clientX <= bounds.right &&
        event.clientY >= bounds.top &&
        event.clientY <= bounds.bottom;

      if (!inside) {
        if (source.controlled) {
          source.rad = Math.atan2(source.y, source.x);
          source.controlled = false;
        }
        return;
      }

      source.x = event.clientX - bounds.left - width / 2;
      source.y = event.clientY - bounds.top - height / 2;
      source.controlled = true;
    };

    const resizeObserver = new ResizeObserver(resize);
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });

    resize();
    resizeObserver.observe(canvas);
    visibilityObserver.observe(canvas);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    frame = requestAnimationFrame(render);

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, [pointerColor, pointerSize]);

  return <canvas ref={canvasRef} className="block h-full w-full" aria-hidden="true" />;
}
