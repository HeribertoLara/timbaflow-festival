"use client";

import { useEffect, useRef, useState } from "react";

export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setRevealed(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return { ref, revealed };
}

export function revealStyle(revealed: boolean, delay = 0): React.CSSProperties {
  return {
    "--reveal-opacity": revealed ? 1 : 0,
    "--reveal-y": revealed ? "0px" : "36px",
    "--reveal-delay": `${delay}s`,
  } as React.CSSProperties;
}
