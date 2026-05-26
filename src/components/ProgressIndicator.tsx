"use client";

import { useScrollProgress } from "@/hooks/useScrollProgress";

export default function ProgressIndicator() {
  const progress = useScrollProgress();

  return (
    <div className="progress-indicator">
      <div className="progress-dot active" />
      <div className="progress-line">
        <div
          className="progress-line-fill"
          style={{ height: "100%", transform: `scaleY(${progress})` }}
        />
      </div>
      <div className="progress-dot" />
    </div>
  );
}
