"use client";

import MotionText from "./MotionText";
import CornerDecorations from "./CornerDecorations";

export default function SpecSection() {
  const tags = ["WEB APPLICATION", "SYSTEMS", "ALGORITHMS", "OPEN SOURCE"];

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
          <span style={{ display: "inline-block", verticalAlign: "middle", margin: "0 6px" }}></span>
          web applications,
          <span style={{ display: "inline-block", verticalAlign: "middle", margin: "0 6px" }}></span>
          distributed systems, and
          <span style={{ display: "inline-block", verticalAlign: "middle", margin: "0 6px" }}></span>
          database designed
        </MotionText>

        <MotionText as="p" className="text-sm md:text-base text-text-secondary leading-relaxed mb-10" delay={200} style={{ maxWidth: "600px" }}>
          I&nbsp;am currently open to&nbsp;software engineering internships and&nbsp;part-time roles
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
