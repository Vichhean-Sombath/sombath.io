"use client";

import MotionText from "./MotionText";
import CornerDecorations from "./CornerDecorations";
import StudentCard from "./StudentCard";
import { useContact } from "./ContactContext";

export default function HeroSection() {
  const { openContact } = useContact();

  return (
    <div
      id="hero-content"
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        zIndex: 10,
        padding: "0 clamp(24px, 6vw, 120px)",
      }}
    >
      <div
        className="hero-inner"
        style={{
          width: "100%",
          maxWidth: "1200px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "clamp(40px, 6vw, 100px)",
          flexWrap: "wrap",
          padding: "80px 0",
        }}
      >
        {/* Left: text */}
        <div
          className="text-center md:text-left"
          style={{
            flex: "1 1 380px",
            position: "relative",
          }}
        >
          <div
            className="logoTitle justify-center md:justify-start"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              marginBottom: "24px",
            }}
          >
            <svg width="28" height="20" viewBox="0 0 28 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M8 4V20L0 16V0L8 4ZM18 4V20L10 16V0L18 4ZM28 4V20L20 16V0L28 4Z" fill="white" />
            </svg>
            <MotionText as="h1" className="text-3xl md:text-5xl font-normal">
              <b>VICHHEAN SOMBATH</b>
            </MotionText>
          </div>

          <MotionText
            as="p"
            className="text-sm md:text-base text-text-secondary leading-relaxed mb-8"
            delay={150}
          >
            I build full-stack web applications and distributed systems that solve real-world problems from the first database query to the last pixel on screen.
          </MotionText>

          <MotionText delay={300}>
            <button type="button" onClick={openContact} className="btn-corners relative">
              <CornerDecorations />
              <span>GET IN TOUCH</span>
            </button>
          </MotionText>
        </div>

        {/* Right: 3D card */}
        <div style={{ flex: "0 0 auto", display: "flex", justifyContent: "center" }}>
          <StudentCard />
        </div>
      </div>
    </div>
  );
}
