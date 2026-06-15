"use client";

import MotionText from "./MotionText";
import CornerDecorations from "./CornerDecorations";

const sideProjects = [
  {
    title: "The DS",
    description: "E-commerce platform for The DS clothing store with AI chatbot, Bakong KHQR payments, and Telegram notifications.",
    soon: false,
    href: "https://github.com/rezio23/TheDS-Store.git",
  },
  {
    title: "Bacii-Educator",
    description: "Interactive educational platform with smooth animations and modern UI for enhanced learning experiences.",
    soon: false,
    href: "https://github.com/sombath/bacii-educator",
  },
  {
    title: "ESHub",
    description: "An AI-powered Android study companion built as a final project for CS 218 - Mobile Development for Android. The app helps students learn English, Khmer, and Chinese grammar, generate practice quizzes, chat with multiple AI models, translate text, summarize documents, and manage personal study notes.",
    soon: false,
    href: "https://github.com/rezio23/EsHub.git",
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
