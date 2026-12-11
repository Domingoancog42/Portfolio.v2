"use client";

import { Orbitron } from "next/font/google";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { profile } from "@/lib/portfolio";
import styles from "./portfolio-intro.module.css";

const orbitron = Orbitron({ subsets: ["latin"], weight: "700" });
const WARP_DURATION_MS = 10_000;
const STAR_TONES = ["#edf7ff", "#83e5f7", "#ffd4a6"];
const TRAIL_OPACITIES = [0.26, 0.5, 0.74, 0.98];
const TRAIL_WIDTHS = [0.95, 1.65];

type IntroPhase = "title" | "warp" | "done";

function animateWarp(canvas: HTMLCanvasElement, start: number) {
  const context = canvas.getContext("2d");
  if (!context) return;

  const stars = Array.from({ length: 1600 }, () => {
    const hue = Math.random();
    return {
      x: Math.random() - 0.5,
      y: Math.random() - 0.5,
      depth: Math.random(),
      size: 0.65 + Math.random() ** 2 * 1.05,
      brightness: 0.2 + Math.random() ** 1.6 * 0.8,
      tone: hue < 0.72 ? 0 : hue < 0.95 ? 1 : 2,
    };
  });
  const nearPlane = 0.15;
  const farPlane = nearPlane + 1;
  const idleSpeed = 0.06;
  const topSpeed = 3.6;
  const accelerationDelay = 0.75;
  const accelerationSeconds = 0.95;
  const slowdownSeconds = 1.5;
  let width = 0;
  let height = 0;
  let centerX = 0;
  let centerY = 0;
  let starScale = 1;
  let haze: CanvasGradient;
  let frame = 0;

  const resize = () => {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    centerX = width / 2;
    centerY = height * 0.6;
    const pixelRatio = Math.min(window.devicePixelRatio || 1, Math.sqrt(360_000 / Math.max(1, width * height)));
    starScale = Math.min(1.45, Math.max(0.7, Math.min(width, height) / 520));
    canvas.width = Math.round(width * pixelRatio);
    canvas.height = Math.round(height * pixelRatio);
    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    context.lineCap = "round";
    const radius = Math.max(1, Math.hypot(width, height) * 0.5);
    haze = context.createRadialGradient(centerX, centerY, 0, centerX, centerY, radius);
    haze.addColorStop(0, "#164c67");
    haze.addColorStop(0.3, "#0c2940");
    haze.addColorStop(0.72, "#04142170");
    haze.addColorStop(1, "#02040900");
  };

  const draw = (now: number) => {
    const elapsed = Math.max(0, now - start);
    if (elapsed >= WARP_DURATION_MS) return;

    const seconds = elapsed / 1000;
    const remainingSeconds = (WARP_DURATION_MS - elapsed) / 1000;
    const acceleratingTime = Math.max(0, seconds - accelerationDelay);
    const ramp = 1 - Math.exp(-acceleratingTime / accelerationSeconds);
    const slowdownProgress = Math.max(0, 1 - remainingSeconds / slowdownSeconds);
    const slowdown = slowdownProgress ** 2 * (3 - 2 * slowdownProgress);
    // Integrate the speed changes so the flight stays consistent at any frame rate.
    const brakeDistance = slowdownSeconds * slowdownProgress ** 3 * (1 - slowdownProgress / 2);
    const distance =
      idleSpeed * seconds +
      (topSpeed - idleSpeed) * (acceleratingTime - accelerationSeconds * ramp - brakeDistance);
    const stretch = ramp ** 1.65 * (1 - slowdown);
    const trailDepth = 0.002 + 0.88 * stretch;
    const brightness = Math.min(1, remainingSeconds / 0.32);

    context.clearRect(0, 0, width, height);
    context.fillStyle = haze;
    context.globalAlpha = stretch * 0.9;
    context.fillRect(0, 0, width, height);

    // Batch the trails by color, width and brightness to limit canvas draw calls.
    const layers = STAR_TONES.map(() => TRAIL_WIDTHS.map(() => TRAIL_OPACITIES.map(() => ({
      trail: new Path2D(),
      tip: new Path2D(),
      hasTrails: false,
    }))));

    for (const star of stars) {
      // Project each star toward the viewer, then wrap it back to the far plane.
      const position = star.depth - distance;
      const depth = nearPlane + position - Math.floor(position);
      const tailDepth = Math.min(farPlane, depth + trailDepth);
      const x = star.x * width;
      const y = star.y * height;
      const tailX = centerX + x / tailDepth;
      const tailY = centerY + y / tailDepth;
      if (tailX < 0 || tailX > width || tailY < 0 || tailY > height) continue;

      const headX = centerX + x / depth;
      const headY = centerY + y / depth;
      const dx = headX - tailX;
      const dy = headY - tailY;
      const proximity = farPlane - depth;
      const size = star.size * starScale;
      const light = star.brightness * Math.min(1, proximity * 8) * (0.5 + proximity * 0.5);

      if (dx * dx + dy * dy < 1.6) {
        context.globalAlpha = brightness * Math.min(1, light * 2.25);
        context.fillStyle = STAR_TONES[star.tone];
        context.beginPath();
        context.arc(headX, headY, (0.53 + proximity * 0.96) * size, 0, Math.PI * 2);
        context.fill();
        continue;
      }

      const widthIndex = star.size + proximity * 0.65 > 1.38 ? 1 : 0;
      const opacityIndex = Math.min(TRAIL_OPACITIES.length - 1, Math.floor(light * TRAIL_OPACITIES.length));
      const layer = layers[star.tone][widthIndex][opacityIndex];
      const tipStart = 0.42 + star.size * 0.13;
      layer.trail.moveTo(tailX, tailY);
      layer.trail.lineTo(headX, headY);
      layer.tip.moveTo(tailX + dx * tipStart, tailY + dy * tipStart);
      layer.tip.lineTo(headX, headY);
      layer.hasTrails = true;
    }

    layers.forEach((widths, tone) => {
      context.strokeStyle = STAR_TONES[tone];
      widths.forEach((opacities, widthIndex) => {
        const lineWidth = TRAIL_WIDTHS[widthIndex] * starScale;
        opacities.forEach(({ trail, tip, hasTrails }, opacityIndex) => {
          if (!hasTrails) return;

          const opacity = TRAIL_OPACITIES[opacityIndex] * brightness * (0.8 + stretch * 0.2);
          context.lineWidth = lineWidth * 1.65;
          context.globalAlpha = opacity * 0.48;
          context.stroke(trail);
          context.lineWidth = lineWidth;
          context.globalAlpha = opacity * 0.8;
          context.stroke(tip);
        });
      });
    });

    frame = window.requestAnimationFrame(draw);
  };

  resize();
  window.addEventListener("resize", resize);
  draw(start);
  return () => {
    window.cancelAnimationFrame(frame);
    window.removeEventListener("resize", resize);
  };
}

export default function PortfolioIntro() {
  const [phase, setPhase] = useState<IntroPhase>("title");
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const active = phase !== "done";

  useEffect(() => {
    if (!active) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const dismiss = () => setPhase("done");
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" || event.key === "Tab") dismiss();
    };
    const handleMotionChange = () => {
      if (motion.matches) dismiss();
    };

    const navigation = performance.getEntriesByType("navigation")[0] as
      | PerformanceNavigationTiming
      | undefined;
    const opensSection = window.location.hash && navigation?.type !== "reload";

    if (motion.matches || opensSection) {
      dismiss();
      return;
    }

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("hashchange", dismiss);
    motion.addEventListener("change", handleMotionChange);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("hashchange", dismiss);
      motion.removeEventListener("change", handleMotionChange);
    };
  }, [active]);

  useLayoutEffect(() => {
    if (phase === "done") return;

    // Finish the title even if its CSS animation is interrupted.
    const nextPhase = phase === "title" ? "warp" : "done";
    const duration = phase === "title" ? 7000 : WARP_DURATION_MS;
    const start = performance.now();
    const timeout = window.setTimeout(() => {
      setPhase((current) => (current === phase ? nextPhase : current));
    }, duration);
    const stopWarp =
      phase === "warp" && canvasRef.current
        ? animateWarp(canvasRef.current, start)
        : undefined;

    return () => {
      window.clearTimeout(timeout);
      stopWarp?.();
    };
  }, [phase]);

  if (!active) return null;

  return (
    <div
      className={`${styles.stage} ${orbitron.className}`}
      data-phase={phase}
      aria-hidden="true"
    >
      {phase === "title" ? (
        <div
          className={styles.words}
          onAnimationEnd={(event) => {
            if (event.target === event.currentTarget && !event.pseudoElement) {
              setPhase((current) => (current === "title" ? "warp" : current));
            }
          }}
        >
          <span className={styles.name}>
            {Array.from(profile.name, (letter, index) => (
              <span key={index} style={{ animationDelay: `${250 + index * 75}ms` }}>
                {letter === " " ? "\u00a0" : letter}
              </span>
            ))}
          </span>
          <span className={styles.title}>Portfolio</span>
        </div>
      ) : (
        <canvas ref={canvasRef} className={styles.warp} />
      )}
    </div>
  );
}
