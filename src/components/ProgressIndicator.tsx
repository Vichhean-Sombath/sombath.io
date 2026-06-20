"use client";

import { useEffect, useRef } from "react";

export default function ProgressIndicator() {
  const fillRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fill = fillRef.current;
    if (!fill) return;

    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? scrollTop / docHeight : 0;
      fill.style.transform = `scaleY(${progress})`;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="progress-indicator">
      <div className="progress-dot active" />
      <div className="progress-line">
        <div
          ref={fillRef}
          className="progress-line-fill"
          style={{ height: "100%" }}
        />
      </div>
      <div className="progress-dot" />
    </div>
  );
}
