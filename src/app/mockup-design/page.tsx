"use client";

import Link from "next/link";
import MotionText from "@/components/MotionText";
import CornerDecorations from "@/components/CornerDecorations";

export default function MockupDesignPage() {
  return (
    <div
      className="section"
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "120px 24px",
      }}
    >
      <div className="container" style={{ textAlign: "center", maxWidth: "640px" }}>
        <MotionText as="h1" className="text-2xl md:text-5xl font-normal mb-6">
          Mockup Design
        </MotionText>

        <MotionText as="p" className="text-sm md:text-lg text-text-secondary leading-relaxed mb-12" delay={150}>
          A curated collection of UI/UX mockups, design experiments, and interface concepts will live here.
        </MotionText>

        <MotionText delay={300}>
          <div
            className="relative"
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "24px 48px",
              border: "1px solid rgba(255,255,255,0.2)",
              background: "rgba(255,255,255,0.05)",
            }}
          >
            <CornerDecorations />
            <span
              className="font-mono uppercase"
              style={{
                fontSize: "clamp(1.25rem, 4vw, 2rem)",
                letterSpacing: "0.15em",
                color: "#fff",
              }}
            >
              Coming soon
            </span>
          </div>
        </MotionText>

        <MotionText delay={450}>
          <Link
            href="/"
            className="btn-corners relative"
            style={{ marginTop: "48px", display: "inline-block" }}
          >
            <CornerDecorations />
            <span style={{ fontSize: "11px" }}>Back home</span>
          </Link>
        </MotionText>
      </div>
    </div>
  );
}
