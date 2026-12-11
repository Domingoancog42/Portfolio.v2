"use client";

import { Orbitron } from "next/font/google";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { profile } from "@/lib/portfolio";
import styles from "./portfolio-intro.module.css";

const orbitron = Orbitron({ subsets: ["latin"], weight: "700" });
const WARP_DURATION_MS = 10_000;
const STAR_COLORS = ["#eef5ff", "#eef5ff", "#96c9ff", "#acddff", "#cbb3ff"];

type IntroPhase = "title" | "warp" | "done";

function animateWarp(canvas: HTMLCanvasElement, start: number) {
  const context = canvas.getContext("2d");
  if (!context) return;

  const stars = Array.from({ length: 280 }, () => ({
    x: Math.random() - 0.5,
    y: Math.random() - 0.5,
    depth: Math.random(),
    color: STAR_COLORS[Math.floor(Math.random() * STAR_COLORS.length)],
  }));
  const nearPlane = 0.15;
  const farPlane = nearPlane + 1;
  const initialSpeed = 0.55;
  const topSpeed = 2.8;
  const finalSpeed = 0.4;
  const accelerationSeconds = 1.5;
  const slowdownSeconds = 1.5;
  let width = 0;
  let height = 0;
  let frame = 0;

  const resize = () => {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(width * pixelRatio);
    canvas.height = Math.round(height * pixelRatio);
    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    context.lineCap = "round";
  };

  const draw = (now: number) => {
    const elapsed = Math.max(0, now - start);
    if (elapsed >= WARP_DURATION_MS) return;

    const seconds = elapsed / 1000;
    const remainingSeconds = (WARP_DURATION_MS - elapsed) / 1000;
    const ramp = 1 - Math.exp(-seconds / accelerationSeconds);
    const slowdownProgress = Math.max(0, 1 - remainingSeconds / slowdownSeconds);
    const slowdown = slowdownProgress ** 2 * (3 - 2 * slowdownProgress);
    // Integrate the speed changes so the flight stays consistent at any frame rate.
    const accelerationLoss = (topSpeed - initialSpeed) * accelerationSeconds * ramp;
    const slowdownLoss =
      (topSpeed - finalSpeed) * slowdownSeconds * slowdownProgress ** 3 * (1 - slowdownProgress / 2);
    const distance = topSpeed * seconds - accelerationLoss - slowdownLoss;
    const trailLength = 0.035 + 0.34 * ramp * (1 - slowdown);
    const brightness = Math.min(1, 0.35 + seconds * 1.4, remainingSeconds / 0.625);
    const centerX = width / 2;
    const centerY = height / 2;
    context.clearRect(0, 0, width, height);

    for (const star of stars) {
      // Project each star toward the viewer, then wrap it back to the far plane.
      const position = star.depth - distance;
      const depth = nearPlane + position - Math.floor(position);
      const tailDepth = Math.min(farPlane, depth + trailLength);
      const x = star.x * width;
      const y = star.y * height;
      const headX = centerX + x / depth;
      const headY = centerY + y / depth;
      const tailX = centerX + x / tailDepth;
      const tailY = centerY + y / tailDepth;

      if (tailX < 0 || tailX > width || tailY < 0 || tailY > height) continue;

      const proximity = farPlane - depth;
      context.globalAlpha = brightness * Math.min(1, proximity * 8) * (0.3 + proximity * 0.65);
      context.strokeStyle = star.color;
      context.lineWidth = 0.65 + proximity * 1.5;
      context.beginPath();
      context.moveTo(tailX, tailY);
      context.lineTo(headX, headY);
      context.stroke();
    }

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

    if (motion.matches || window.location.hash) {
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
    const duration = phase === "title" ? 5000 : WARP_DURATION_MS;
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
              <span key={index} style={{ animationDelay: `${250 + index * 65}ms` }}>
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
