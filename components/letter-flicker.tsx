"use client";

import { Fragment, useEffect, useRef, useState, type CSSProperties } from "react";

export function FlickerLetters({ text, accentWord }: { text: string; accentWord?: string }) {
  let index = 0;

  return text.split(" ").map((word, wordIndex) => (
    <Fragment key={wordIndex}>
      {wordIndex > 0 && " "}
      <span className={word === accentWord ? "whitespace-nowrap flicker-gradient" : "whitespace-nowrap"}>
        {Array.from(word).map((letter, letterIndex) => (
          <span
            key={letterIndex}
            className="flicker-letter"
            style={{
              "--flicker-delay": `${(index++ * 73) % 280}ms`,
              ...(word === accentWord && {
                backgroundSize: `${word.length * 100}% 100%`,
                backgroundPositionX: `${(letterIndex / Math.max(1, word.length - 1)) * 100}%`,
              }),
            } as CSSProperties}
          >
            {letter}
          </span>
        ))}
      </span>
    </Fragment>
  ));
}

export function FlickerHeading({ id, text, accentWord }: { id: string; text: string; accentWord?: string }) {
  const heading = useRef<HTMLHeadingElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const element = heading.current;
    if (!element) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio >= 0.25) setActive(true);
      else if (!entry.isIntersecting) setActive(false);
    }, { threshold: [0, 0.25] });

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <h2 ref={heading} id={id} className={active ? "heading-flicker-active" : undefined}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true"><FlickerLetters text={text} accentWord={accentWord} /></span>
    </h2>
  );
}
