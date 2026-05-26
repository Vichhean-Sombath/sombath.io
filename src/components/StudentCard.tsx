"use client";

import { useRef, useState } from "react";
import Image from "next/image";

export default function StudentCard() {
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [glowX, setGlowX] = useState(50);
  const [glowY, setGlowY] = useState(50);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateXValue = ((y - centerY) / centerY) * -14;
    const rotateYValue = ((x - centerX) / centerX) * 14;
    setRotateX(rotateXValue);
    setRotateY(rotateYValue);
    setGlowX((x / rect.width) * 100);
    setGlowY((y / rect.height) * 100);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
    setGlowX(50);
    setGlowY(50);
  };

  return (
    <div
      className="student-card-wrap"
      style={{
        perspective: "1000px",
        display: "inline-block",
      }}
    >
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="student-card"
        style={{
          width: "360px",
          maxWidth: "100%",
          aspectRatio: "3 / 4",
          borderRadius: "18px",
          border: "1px solid rgba(255,255,255,0.06)",
          boxShadow:
            "0 32px 64px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.04)",
          transformStyle: "preserve-3d",
          transform: `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
          transition: "transform 0.15s ease-out",
          position: "relative",
          overflow: "hidden",
          cursor: "pointer",
        }}
      >
        {/* Full-bleed profile image */}
        <Image
          src="/pfp.jpg"
          alt="Profile"
          fill
          sizes="360px"
          style={{
            objectFit: "cover",
            objectPosition: "center top",
            display: "block",
          }}
          priority
        />

        {/* Sheen overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: `radial-gradient(circle at ${glowX}% ${glowY}%, rgba(255,255,255,0.10) 0%, transparent 55%)`,
            pointerEvents: "none",
            mixBlendMode: "overlay",
          }}
        />

        {/* Top highlight strip */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: "1px",
            background:
              "linear-gradient(90deg, transparent, rgba(255,255,255,0.12), transparent)",
            pointerEvents: "none",
          }}
        />
      </div>
    </div>
  );
}
