"use client";

import MotionText from "./MotionText";
import CornerDecorations from "./CornerDecorations";

const sideProjects = [
  {
    title: "Competitive Programming",
    description: "Solutions and&nbsp;templates for&nbsp;ICPC, Codeforces, and&nbsp;LeetCode contests. Focus on&nbsp;graph theory, dynamic programming, and&nbsp;number theory.",
    soon: false,
    href: "https://github.com/sombath/cp",
  },
  {
    title: "DevUtils CLI",
    description: "A&nbsp;collection of&nbsp;command-line utilities for&nbsp;developers: JSON formatter, regex tester, base64 encoder, and&nbsp;HTTP request builder.",
    soon: true,
  },
  {
    title: "System Design Notes",
    description: "Comprehensive notes on&nbsp;designing scalable systems: load balancers, databases, caching strategies, message queues, and&nbsp;microservices.",
    soon: false,
    href: "https://github.com/sombath/system-design",
  },
];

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
                  <svg width="28" height="20" viewBox="0 0 28 20" fill="none">
                    <path d="M8 4V20L0 16V0L8 4ZM18 4V20L10 16V0L18 4ZM28 4V20L20 16V0L28 4Z" fill="white" />
                  </svg>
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
