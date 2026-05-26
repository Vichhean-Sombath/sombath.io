"use client";

import MotionText from "./MotionText";
import CornerDecorations from "./CornerDecorations";

export default function SpecSection() {
  const tags = ["FULL-STACK", "SYSTEMS", "ALGORITHMS", "AI/ML", "BLOCKCHAIN", "OPEN SOURCE"];

  return (
    <div id="about" className="section">
      <div className="container">
        <ul style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "40px", listStyle: "none", padding: 0 }}>
          {tags.map((tag, i) => (
            <MotionText key={tag} as="li" className="tag" delay={i * 50}>{tag}</MotionText>
          ))}
        </ul>

        <MotionText as="h2" className="text-2xl md:text-4xl font-normal leading-tight mb-8" style={{ maxWidth: "800px" }}>
          <b>I specialize in</b> backend architecture,
          <span style={{ display: "inline-block", verticalAlign: "middle", margin: "0 6px" }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
              <rect x="3" y="3" width="18" height="18" rx="2" />
              <line x1="3" y1="9" x2="21" y2="9" />
              <line x1="9" y1="21" x2="9" y2="9" />
            </svg>
          </span>
          web applications,
          <span style={{ display: "inline-block", verticalAlign: "middle", margin: "0 6px" }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
              <path d="M12 2L2 7l10 5 10-5-10-5z" />
              <path d="M2 17l10 5 10-5" />
              <path d="M2 12l10 5 10-5" />
            </svg>
          </span>
          distributed systems, and
          <span style={{ display: "inline-block", verticalAlign: "middle", margin: "0 6px" }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
              <circle cx="12" cy="12" r="3" />
              <path d="M12 2v4m0 12v4M2 12h4m12 0h4" />
            </svg>
          </span>
          machine learning
        </MotionText>

        <MotionText as="p" className="text-sm md:text-base text-text-secondary leading-relaxed mb-10" delay={200} style={{ maxWidth: "600px" }}>
          I&nbsp;am currently open to&nbsp;software engineering internships and&nbsp;full-time roles
          in&nbsp;product-driven companies. I&nbsp;am also available for&nbsp;selected open-source
          contributions and&nbsp;freelance projects.
        </MotionText>

        <ul style={{ display: "flex", gap: "12px", flexWrap: "wrap", listStyle: "none", padding: 0 }}>
          <MotionText as="li" delay={300}>
            <a href="mailto:hello@sombath.io" className="btn-corners relative">
              <CornerDecorations />
              <span>GET IN TOUCH</span>
            </a>
          </MotionText>
          <MotionText as="li" delay={400}>
            <a href="https://github.com/sombath" target="_blank" rel="noopener noreferrer" className="btn-corners relative">
              <CornerDecorations />
              <span>GITHUB</span>
            </a>
          </MotionText>
        </ul>
      </div>
    </div>
  );
}
