"use client";

import { useState, useEffect } from "react";

export default function Loader() {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setVisible(false);
            document.documentElement.classList.remove("boot-loading");
          }, 400);
          return 100;
        }
        return prev + Math.random() * 15 + 5;
      });
    }, 200);

    return () => clearInterval(interval);
  }, []);

  if (!visible) return null;

  return (
    <div className="loader">
      <div className="loaderContent" id="loadingContent">
        <img src="/logo.svg" alt="" width="64" height="64" style={{ display: "block" }} aria-hidden="true" />
        <div className="loadline">
          <div className="loading-bar" style={{ width: `${Math.min(progress, 100)}%` }} />
        </div>
        <span className="loadpercent">{Math.min(Math.round(progress), 100)}%</span>
      </div>
    </div>
  );
}
