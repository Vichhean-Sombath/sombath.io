"use client";

import MotionText from "./MotionText";
import CornerDecorations from "./CornerDecorations";

interface ProjectCardProps {
  tags: string[];
  title: string;
  description: string;
  image: string;
  href: string;
  live?: string;
}

export default function ProjectCard({ tags, title, description, image, href, live }: ProjectCardProps) {
  return (
    <div className="case">
      <a href={href} target="_blank" rel="noopener noreferrer" className="imageMask glitch-container">
        <div
          className="c-glitch"
          style={{ aspectRatio: "16 / 9", width: "100%", position: "relative" }}
        >
          <img
            src={image}
            alt={`${title} project preview`}
            draggable={false}
            style={{ position: "absolute", inset: 0, zIndex: 1, width: "100%", height: "100%", objectFit: "cover" }}
          />
          <div className="glitch-img" style={{ backgroundImage: `url(${image})` }} />
          <div className="glitch-img" style={{ backgroundImage: `url(${image})` }} />
          <div className="glitch-img" style={{ backgroundImage: `url(${image})` }} />
          <div className="glitch-img" style={{ backgroundImage: `url(${image})` }} />
          <div className="glitch-img" style={{ backgroundImage: `url(${image})` }} />
        </div>
        <CornerDecorations />
      </a>
      <div className="caseInfo" style={{ padding: "24px 0" }}>
        <ul className="tags" style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "16px", listStyle: "none", padding: 0 }}>
          {tags.map((tag) => (
            <MotionText key={tag} as="li" className="tag">{tag}</MotionText>
          ))}
        </ul>
        <MotionText as="h3" className="text-xl font-normal mb-3" delay={100}>{title}</MotionText>
        <MotionText as="p" className="text-sm text-text-secondary mb-6 leading-relaxed" delay={200} style={{ whiteSpace: "pre-line" }}>
          {description}
        </MotionText>
        <MotionText delay={300}>
          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
            <a href={href} target="_blank" rel="noopener noreferrer" className="btn-corners relative">
              <CornerDecorations />
              <span>VIEW PROJECT</span>
            </a>
            {live && (
              <a href={live} target="_blank" rel="noopener noreferrer" className="btn-corners relative">
                <CornerDecorations />
                <span>LIVE</span>
              </a>
            )}
          </div>
        </MotionText>
      </div>
    </div>
  );
}
