"use client";

import { useState, useRef, useCallback } from "react";
import MotionText from "./MotionText";
import CornerDecorations from "./CornerDecorations";

interface MyProject {
  id: string;
  name: string;
  categories: string[];
  techstack: string[];
  description: string;
  href: string;
  live?: string;
  image: string;
  video?: string;
}

const myProjects: MyProject[] = [
  {
    id: "riksa",
    name: "RIKSA",
    categories: ["Competition", "Mobile"],
    techstack: ["Flutter", "SpringBoot", "Firebase"],
    description: "ACLEDA Bank Plc. Mobile Development Competition entry. A GenZ-focused mobile app built with Flutter and SpringBoot.",
    href: "https://github.com/sombath/riksa",
    live: "#",
    image: "/projects/portfolio.svg",
  },
  {
    id: "cinema-slop",
    name: "Cinema Slop",
    categories: ["Internship", "Full-Stack"],
    techstack: ["ASP.NET MVC", "Tailwind CSS", "jQuery", "AJAX"],
    description: "Full-stack cinema ticket booking system developed during internship at ACLEDA University of Business.",
    href: "https://github.com/sombath/cinema-slop",
    live: "#",
    image: "/projects/algo-viz.svg",
  },
  {
    id: "the-ds",
    name: "The DS",
    categories: ["E-Commerce", "Full-Stack"],
    techstack: ["Laravel 11", "Tailwind CSS", "jQuery", "AJAX"],
    description: "E-commerce platform for The DS clothing store with AI chatbot, Bakong KHQR payments, and Telegram notifications.",
    href: "https://github.com/rezio23/TheDS-Store.git",
    live: "#",
    image: "/projects/chat.svg",
  },
  {
    id: "bacii-educator",
    name: "Bacii-Educator",
    categories: ["Education", "Frontend"],
    techstack: ["React", "Node.js", "Tailwind CSS", "GSAP"],
    description: "Interactive educational platform with smooth animations and modern UI for enhanced learning experiences.",
    href: "https://github.com/sombath/bacii-educator",
    live: "#",
    image: "/projects/ml-api.svg",
  },
  {
    id: "eshub",
    name: "ESHub",
    categories: ["Final Project", "AI"],
    techstack: ["Kotlin", "Jetpack Compose", "Firebase"],
    description: "An AI-powered Android study companion built as a final project for CS 218 - Mobile Development for Android. The app helps students learn English, Khmer, and Chinese grammar, generate practice quizzes, chat with multiple AI models, translate text, summarize documents, and manage personal study notes.",
    href: "https://github.com/rezio23/EsHub.git",
    live: "#",
    image: "/projects/portfolio.svg",
  },
  {
    id: "jakra",
    name: "JakraE-Learning",
    categories: ["First Website", "Education"],
    techstack: ["HTML", "CSS", "JavaScript", "jQuery"],
    description: "My first completed frontend Website with HTML5, CSS3, and Vanilla JavaScript. Jakra is designed to provide students with a seamless online education experience, featuring a sophisticated UI that honors the Khmer language and culture while maintaining modern web standards.",
    href: "https://github.com/rezio23/jakraelearning.git",
    live: "#",
    image: "/projects/algo-viz.svg",
  },
  {
    id: "varman",
    name: "VarmanTourism",
    categories: ["First Project"],
    techstack: ["HTML", "CSS"],
    description: "My first complete frontend project and my first step into web development. It is a static tourism website built entirely with HTML and CSS, created to explore the fundamentals of building web pages and styling them from scratch.",
    href: "https://github.com/rezio23/JakraTourism.git",
    live: "#",
    image: "/projects/chat.svg",
  },
];

export default function MyProjects() {
  const [activeProject, setActiveProject] = useState<MyProject | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const enterTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const leaveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleEnter = useCallback((project: MyProject) => {
    if (leaveTimer.current) {
      clearTimeout(leaveTimer.current);
      leaveTimer.current = null;
    }
    enterTimer.current = setTimeout(() => {
      setActiveProject(project);
      requestAnimationFrame(() => setIsVisible(true));
    }, 120);
  }, []);

  const handleLeave = useCallback(() => {
    if (enterTimer.current) {
      clearTimeout(enterTimer.current);
      enterTimer.current = null;
    }
    leaveTimer.current = setTimeout(() => {
      setIsVisible(false);
      setTimeout(() => setActiveProject(null), 480);
    }, 150);
  }, []);

  return (
    <div id="my-projects" className="section">
      <div className="container">
        <MotionText as="h2" className="text-xs font-mono text-text-secondary tracking-widest uppercase mb-12">
          My Projects
        </MotionText>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
            gridAutoRows: "1fr",
            gap: "24px",
            alignItems: "stretch",
          }}
        >
          {myProjects.map((project, index) => (
            <MotionText key={project.id + index} delay={index * 100}>
              <div
                className="relative myproject-card"
                style={{
                  height: "100%",
                  minHeight: "320px",
                  border: "1px solid rgba(255,255,255,0.08)",
                  padding: "28px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  transition: "border-color 0.3s ease, background 0.3s ease",
                }}
                onMouseEnter={() => handleEnter(project)}
                onMouseLeave={handleLeave}
              >
                <CornerDecorations />

                <h3 className="text-lg font-normal mb-3" style={{ letterSpacing: "-0.2px" }}>
                  {project.name}
                </h3>

                <ul
                  style={{
                    display: "flex",
                    gap: "8px",
                    flexWrap: "wrap",
                    marginBottom: "12px",
                    listStyle: "none",
                    padding: 0,
                  }}
                >
                  {project.categories.map((cat) => (
                    <li key={cat} className="category-tag">
                      {cat}
                    </li>
                  ))}
                </ul>

                <p
                  className="text-sm text-text-secondary leading-relaxed"
                  style={{
                    marginBottom: "auto",
                    display: "-webkit-box",
                    WebkitLineClamp: 4,
                    WebkitBoxOrient: "vertical",
                    overflow: "hidden",
                  }}
                >
                  {project.description}
                </p>

                <ul
                  style={{
                    display: "flex",
                    gap: "8px",
                    flexWrap: "wrap",
                    marginTop: "16px",
                    marginBottom: "0",
                    listStyle: "none",
                    padding: 0,
                  }}
                >
                  {project.techstack.map((tech) => (
                    <li key={tech} className="tag">
                      {tech}
                    </li>
                  ))}
                </ul>

                <div style={{ display: "flex", gap: "10px", marginTop: "20px", flexWrap: "wrap" }}>
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-corners relative"
                    style={{ padding: "10px 20px", fontSize: "11px" }}
                  >
                    <CornerDecorations />
                    <span>See project</span>
                  </a>
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-corners relative"
                      style={{ padding: "10px 20px", fontSize: "11px" }}
                    >
                      <CornerDecorations />
                      <span>Live</span>
                    </a>
                  )}
                </div>
              </div>
            </MotionText>
          ))}
        </div>
      </div>

      {/* Full-screen blurred backdrop */}
      <div className={"project-hover-backdrop " + (isVisible && activeProject ? "visible" : "")} />

      {/* Hover Overlay */}
      <div
        className={`project-hover-overlay ${isVisible && activeProject ? "visible" : ""}`}
        onMouseEnter={() => {
          if (leaveTimer.current) {
            clearTimeout(leaveTimer.current);
            leaveTimer.current = null;
          }
        }}
        onMouseLeave={handleLeave}
      >
        {activeProject && (
          <div className="project-hover-left">
            <div
              className="project-hover-image"
              style={{ backgroundImage: `url(${activeProject.image})` }}
            />
            <div className="project-hover-image-overlay" />
            <div className="project-hover-left-content">
              <h2 className="project-hover-title">{activeProject.name}</h2>
              <ul className="project-hover-tags">
                {activeProject.categories.map((cat) => (
                  <li key={cat} className="category-tag">{cat}</li>
                ))}
                {activeProject.techstack.map((tech) => (
                  <li key={tech} className="tag">{tech}</li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {activeProject && (
          <div className="project-hover-right">
            <div className="project-hover-video-wrapper">
              {activeProject.video ? (
                <video
                  className="project-hover-video-top"
                  src={activeProject.video}
                  poster={activeProject.image}
                  muted
                  loop
                  playsInline
                  autoPlay
                />
              ) : (
                <div
                  className="project-hover-poster-fallback"
                  style={{ backgroundImage: `url(${activeProject.image})` }}
                />
              )}
            </div>
            <div className="project-hover-right-inner">
              <h3 className="project-hover-label">About</h3>
              <p className="project-hover-description">{activeProject.description}</p>

              <h3 className="project-hover-label" style={{ marginTop: "32px" }}>
                Tech Stack
              </h3>
              <div className="project-hover-tech-list">
                {activeProject.techstack.map((tech) => (
                  <span key={tech} className="project-hover-tech-item">{tech}</span>
                ))}
              </div>

              <div className="project-hover-actions">
                <a
                  href={activeProject.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-corners relative"
                >
                  <CornerDecorations />
                  <span>See project</span>
                </a>
                {activeProject.live && (
                  <a
                    href={activeProject.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-corners relative"
                  >
                    <CornerDecorations />
                    <span>Live</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

