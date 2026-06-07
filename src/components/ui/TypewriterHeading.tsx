"use client";

import { useEffect, useRef, useState } from "react";

type TypewriterHeadingProps = {
  as?: "h1" | "h2";
  text: string;
  className?: string;
};

export function TypewriterHeading({
  as: Tag = "h2",
  text,
  className = "",
}: TypewriterHeadingProps) {
  const ref = useRef<HTMLHeadingElement>(null);
  const [visible, setVisible] = useState(false);
  const [typed, setTyped] = useState("");

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!visible || typed.length >= text.length) return;

    const timeout = window.setTimeout(() => {
      setTyped(text.slice(0, typed.length + 1));
    }, 42);

    return () => window.clearTimeout(timeout);
  }, [text, typed, visible]);

  return (
    <Tag ref={ref} className={className} aria-label={text}>
      <span aria-hidden="true">{typed}</span>
      <span
        aria-hidden="true"
        className={`ml-1 inline-block w-[0.08em] bg-accent align-[-0.05em] ${
          typed.length === text.length ? "opacity-0" : "animate-pulse"
        }`}
      >
        &nbsp;
      </span>
    </Tag>
  );
}
