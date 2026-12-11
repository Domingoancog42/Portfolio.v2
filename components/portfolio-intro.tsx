"use client";

import { Orbitron } from "next/font/google";
import { useEffect, useState } from "react";
import { profile } from "@/lib/portfolio";
import styles from "./portfolio-intro.module.css";

const orbitron = Orbitron({ subsets: ["latin"], weight: "700" });

export default function PortfolioIntro() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (!visible) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const dismiss = () => setVisible(false);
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

    // Release the page even if the CSS animation is interrupted.
    const timeout = window.setTimeout(dismiss, 5000);
    window.addEventListener("keydown", handleKeyDown);
    motion.addEventListener("change", handleMotionChange);
    return () => {
      window.clearTimeout(timeout);
      window.removeEventListener("keydown", handleKeyDown);
      motion.removeEventListener("change", handleMotionChange);
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      className={`${styles.stage} ${orbitron.className}`}
      aria-hidden="true"
      onAnimationEnd={(event) => {
        if (event.target === event.currentTarget && !event.pseudoElement) {
          setVisible(false);
        }
      }}
    >
      <div className={styles.words}>
        <span className={styles.name}>
          {Array.from(profile.name, (letter, index) => (
            <span key={index} style={{ animationDelay: `${250 + index * 65}ms` }}>
              {letter === " " ? "\u00a0" : letter}
            </span>
          ))}
        </span>
        <span className={styles.title}>Portfolio</span>
      </div>
    </div>
  );
}
