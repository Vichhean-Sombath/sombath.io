"use client";

import MotionText from "./MotionText";
import { skills } from "@/data/home";

export default function SkillsLogos() {
  return (
    <div className="section" style={{ padding: "60px 0" }}>
      <div className="container">
        <MotionText as="h2" className="text-xs font-mono text-text-secondary tracking-widest uppercase mb-12">
          Tech Stack
        </MotionText>

        <div style={{ display: "flex", flexWrap: "wrap", gap: "40px", alignItems: "center", opacity: 0.4 }}>
          {skills.map((skill, i) => (
            <MotionText key={skill.name} as="div" delay={i * 60}>
              <span
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "14px",
                  letterSpacing: "2px",
                  color: "white",
                  fontWeight: 500,
                }}
              >
                {skill.name}
              </span>
            </MotionText>
          ))}
        </div>
      </div>
    </div>
  );
}
