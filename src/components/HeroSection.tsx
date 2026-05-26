"use client";

import MotionText from "./MotionText";
import CornerDecorations from "./CornerDecorations";

export default function HeroSection() {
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
      }}
    >
      <div
        className="hero-inner"
        style={{
          textAlign: "center",
          maxWidth: "700px",
          position: "relative",
          padding: "60px 40px",
        }}
      >
        <div
          className="logoTitle"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "12px",
            marginBottom: "24px",
          }}
        >
          <svg width="28" height="20" viewBox="0 0 28 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M8 4V20L0 16V0L8 4ZM18 4V20L10 16V0L18 4ZM28 4V20L20 16V0L28 4Z" fill="white" />
          </svg>
          <MotionText as="h1" className="text-3xl md:text-5xl font-normal">
            <b>Code</b> <span style={{ color: "rgba(255,255,255,0.4)" }}>x</span> <b>Systems</b>
          </MotionText>
        </div>

        <MotionText
          as="p"
          className="text-sm md:text-base text-text-secondary leading-relaxed mb-8"
          delay={150}
        >
          I build full-stack applications, distributed systems, and machine learning solutions for real-world problems
        </MotionText>

        <MotionText delay={300}>
          <a href="mailto:hello@sombath.io" className="btn-corners relative">
            <CornerDecorations />
            <span>GET IN TOUCH</span>
          </a>
        </MotionText>
      </div>
    </div>
  );
}