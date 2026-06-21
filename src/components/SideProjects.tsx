"use client";

import MotionText from "./MotionText";
import CornerDecorations from "./CornerDecorations";
import { sideProjects } from "@/data/home";

export default function SideProjects() {
  return (
    <div className="section">
      <div className="container">
        <MotionText as="h2" className="text-xs font-mono text-text-secondary tracking-widest uppercase mb-12">
          Side Projects &amp; Notes
        </MotionText>

        <ul style={{ display: "grid", gap: "40px", listStyle: "none", padding: 0 }}>
          {sideProjects.map((project, i) => (
            <MotionText key={project.title} as="li" delay={i * 100}>
              <div style={{ display: "flex", alignItems: "flex-start", gap: "16px" }}>
                <div style={{ flexShrink: 0, marginTop: "2px" }}>
                  <img src="/logo.svg" alt="" width="28" height="28" style={{ display: "block" }} />
                </div>
                <div>
                  <h4 className="text-base font-normal mb-2">
                    {project.title}
                    {project.soon && <span className="soon">soon</span>}
                  </h4>
                  <p className="text-sm text-text-secondary leading-relaxed mb-4">{project.description}</p>
                  {project.href && !project.soon && (
                    <a href={project.href} target="_blank" rel="noopener noreferrer" className="btn-corners relative">
                      <CornerDecorations />
                      <span style={{ fontSize: "10px" }}>View project</span>
                    </a>
                  )}
                </div>
              </div>
            </MotionText>
          ))}
        </ul>
      </div>
    </div>
  );
}
