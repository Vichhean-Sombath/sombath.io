"use client";

import { useRef, useEffect, ReactNode, CSSProperties } from "react";

interface MotionTextProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  style?: CSSProperties;
  as?: "div" | "span" | "p" | "h1" | "h2" | "h3" | "h4" | "li";
}

export default function MotionText({
  children,
  className = "",
  delay = 0,
  style,
  as: Component = "div",
}: MotionTextProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              el.classList.add("visible");
            }, delay);
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [delay]);

  return (
    <Component ref={ref as any} className={`motion-piece ${className}`} style={style}>
      {children}
    </Component>
  );
}