"use client";

import MotionText from "./MotionText";

const skills = [
  { name: "TypeScript", width: 120 },
  { name: "React", width: 80 },
  { name: "Node", width: 40 },
  { name: "ASP .NET", width: 70 },
  { name: "Laravel", width: 80 },
  { name: "Next.js", width: 90 },
  { name: "PostgreSQL", width: 110 },
  { name: "Oracle", width: 110 },
  { name: "Docker", width: 80 },
  { name: "Java", width: 80 },
  { name: "Flutter", width: 80 },
];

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
