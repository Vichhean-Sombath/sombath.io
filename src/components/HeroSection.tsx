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
            <img
              src="/logo.svg"
              alt=""
              style={{
                height: "clamp(44px, 8vw, 72px)",
                width: "auto",
                display: "block",
                marginTop: "2px",
              }}
            />
            <MotionText as="h1" className="text-3xl md:text-5xl font-normal whitespace-nowrap">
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
