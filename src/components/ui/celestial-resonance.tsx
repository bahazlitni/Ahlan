"use client";

import { useEffect, useRef } from "react";

export interface CelestialResonanceProps {
  /** Number of moving points. */
  particleCount?: number;
  /** How fast particles accelerate around the magnet. */
  particleSpeed?: number;
  /** Maximum lifetime in frames for each particle. */
  particleLife?: number;
  /** Canvas glow radius. */
  canvasGlow?: number;
  /** Number of recent positions used for the temporary comet tail. */
  tailLength?: number;
  /** Maximum width of the temporary comet tail in CSS pixels. */
  tailWidth?: number;
  /** Tail opacity relative to the particle head. */
  tailOpacity?: number;
  /** X-coordinate of the magnetic attractor in CSS pixels. */
  magnetX?: number;
  /** Y-coordinate of the magnetic attractor in CSS pixels. */
  magnetY?: number;
  /** Extra canvas classes. */
  className?: string;
}

const PARTICLE_COLORS = [
  { r: 179, g: 220, b: 255 },
  { r: 142, g: 202, b: 255 },
  { r: 204, g: 232, b: 255 },
  { r: 218, g: 225, b: 210 },
  { r: 229, g: 223, b: 188 },
  { r: 255, g: 226, b: 153 },
  { r: 244, g: 211, b: 133 },
  { r: 255, g: 236, b: 184 },
  { r: 255, g: 252, b: 240 },
  { r: 240, g: 247, b: 255 },
] as const;

type ParticleColor = {
  r: number;
  g: number;
  b: number;
};

type Particle = {
  update: () => void;
  draw: () => void;
};

export function CelestialResonance({
  particleCount = 50,
  particleSpeed = 0.012,
  particleLife = 550,
  canvasGlow = 8,
  tailLength = 46,
  tailWidth = 1.1,
  tailOpacity = 0.78,
  magnetX,
  magnetY,
  className,
}: CelestialResonanceProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext("2d");
    if (!context) return;

    const resizeTarget = canvas.parentElement ?? canvas;
    const particles: Particle[] = [];
    let width = 1;
    let height = 1;
    let pixelRatio = 1;
    let animationId = 0;
    const maximumTailPoints = Math.max(0, Math.round(tailLength));

    const magnet = {
      x: magnetX ?? width / 2,
      y: magnetY ?? height + 400,
    };

    const randomColor = (): ParticleColor => {
      const color =
        PARTICLE_COLORS[Math.floor(Math.random() * PARTICLE_COLORS.length)];

      return { r: color.r, g: color.g, b: color.b };
    };

    const createParticle = (): Particle => {
      let x = Math.random() * width;
      let y = Math.random() * height;
      let velocityX = 0;
      let velocityY = 0;
      let age = Math.random() * particleLife;
      let life = particleLife * (0.55 + Math.random() * 0.45);
      let size = 0.55 + Math.random();
      let brightness = 0.45 + Math.random() * 0.45;
      let color = randomColor();
      let tail = [{ x, y }];

      const reset = () => {
        x = Math.random() * width;
        y = Math.random() * height;
        velocityX = 0;
        velocityY = 0;
        age = 0;
        life = particleLife * (0.55 + Math.random() * 0.45);
        size = 0.55 + Math.random();
        brightness = 0.45 + Math.random() * 0.45;
        color = randomColor();
        tail = [{ x, y }];
      };

      const update = () => {
        age += 1;

        if (age > life) {
          reset();
          return;
        }

        const distanceX = magnet.x - x;
        const distanceY = magnet.y - y;
        const angle = Math.atan2(distanceY, distanceX) + Math.PI / 2;

        velocityX += Math.cos(angle) * particleSpeed;
        velocityY += Math.sin(angle) * particleSpeed;
        velocityX *= 0.965;
        velocityY *= 0.965;
        x += velocityX;
        y += velocityY;

        if (
          x < -10 ||
          x > width + 10 ||
          y < -10 ||
          y > height + 10
        ) {
          reset();
          return;
        }

        if (maximumTailPoints > 0) {
          tail.push({ x, y });
          if (tail.length > maximumTailPoints + 1) tail.shift();
        }
      };

      const draw = () => {
        const lifeProgress = age / life;
        const fadeIn = Math.min(lifeProgress / 0.12, 1);
        const fadeOut = Math.min((1 - lifeProgress) / 0.2, 1);
        const opacity = Math.max(
          0,
          Math.min(fadeIn, fadeOut) * brightness,
        );
        context.shadowColor = `rgba(${color.r}, ${color.g}, ${color.b}, ${opacity})`;

        // Repaint only a short position history. Because the canvas is cleared
        // every frame, this creates a temporary comet tail, never a trace.
        if (tail.length > 1 && tailOpacity > 0 && tailWidth > 0) {
          context.shadowBlur = Math.min(canvasGlow * 0.35, 2.5);

          const oldestPoint = tail[0];
          const newestPoint = tail[tail.length - 1];
          const tailGradient = context.createLinearGradient(
            oldestPoint.x,
            oldestPoint.y,
            newestPoint.x,
            newestPoint.y,
          );
          const strongestTailOpacity = opacity * tailOpacity;

          tailGradient.addColorStop(
            0,
            `rgba(${color.r}, ${color.g}, ${color.b}, 0)`,
          );
          tailGradient.addColorStop(
            0.45,
            `rgba(${color.r}, ${color.g}, ${color.b}, ${strongestTailOpacity * 0.22})`,
          );
          tailGradient.addColorStop(
            1,
            `rgba(${color.r}, ${color.g}, ${color.b}, ${strongestTailOpacity})`,
          );

          context.beginPath();
          context.moveTo(oldestPoint.x, oldestPoint.y);
          for (let index = 1; index < tail.length; index += 1) {
            context.lineTo(tail[index].x, tail[index].y);
          }
          context.strokeStyle = tailGradient;
          context.lineWidth = tailWidth;
          context.stroke();
        }

        context.shadowBlur = canvasGlow;
        context.beginPath();
        context.fillStyle = `rgba(${color.r}, ${color.g}, ${color.b}, ${opacity})`;
        context.arc(x, y, size, 0, Math.PI * 2);
        context.fill();
      };

      return { update, draw };
    };

    const resizeCanvas = () => {
      const bounds = resizeTarget.getBoundingClientRect();
      width = Math.max(1, bounds.width);
      height = Math.max(1, bounds.height);
      pixelRatio = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      context.lineCap = "round";
      context.lineJoin = "round";

      magnet.x = magnetX ?? width / 2;
      magnet.y = magnetY ?? height + 400;
    };

    const animate = () => {
      // Clear the previous frame so no path can accumulate into a permanent trace.
      context.clearRect(0, 0, width, height);

      particles.forEach((particle) => {
        particle.update();
        particle.draw();
      });

      context.shadowBlur = 0;
      animationId = window.requestAnimationFrame(animate);
    };

    resizeCanvas();

    for (let index = 0; index < particleCount; index += 1) {
      particles.push(createParticle());
    }

    const resizeObserver = new ResizeObserver(resizeCanvas);
    resizeObserver.observe(resizeTarget);
    animationId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(animationId);
      resizeObserver.disconnect();
    };
  }, [
    particleCount,
    particleSpeed,
    particleLife,
    canvasGlow,
    tailLength,
    tailWidth,
    tailOpacity,
    magnetX,
    magnetY,
  ]);

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />;
}
