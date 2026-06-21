"use client";

import { useRef } from "react";
import Image from "next/image";
import { hero } from "@/data/home";

export default function StudentCard() {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -14;
    const rotateY = ((x - centerX) / centerX) * 14;

    card.style.setProperty("--rotateX", `${rotateX}deg`);
    card.style.setProperty("--rotateY", `${rotateY}deg`);
    card.style.setProperty("--glowX", `${(x / rect.width) * 100}%`);
    card.style.setProperty("--glowY", `${(y / rect.height) * 100}%`);
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    if (!card) return;
    card.style.setProperty("--rotateX", "0deg");
    card.style.setProperty("--rotateY", "0deg");
    card.style.setProperty("--glowX", "50%");
    card.style.setProperty("--glowY", "50%");
  };

  return (
    <div className="student-card-wrap">
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="student-card"
      >
        <Image
          src={hero.profileImage}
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

        <div className="student-card-sheen" />
        <div className="student-card-highlight" />
      </div>
    </div>
  );
}
