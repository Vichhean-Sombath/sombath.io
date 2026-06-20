"use client";

import { useState, useCallback, useEffect } from "react";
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
  banner?: string;
  video?: string;
}

const myProjects: MyProject[] = [
  {
    id: "cines",
    name: "CineS",
    categories: ["Web App", "Entertain"],
    techstack: ["Node.js", "React", "Oracle"],
    description: "This project was built as a final exam project for a Database (Oracle) course.",
    href: "https://github.com/rezio23/CineS.git",
    live: "https://github.com/rezio23/CineS.git",
    image: "/cines.webp",
    banner: "/cinesMain.webp",
  },
  {
    id: "jakra",
    name: "JakraE-Learning",
    categories: ["First Website", "Education"],
    techstack: ["HTML", "CSS", "JavaScript", "jQuery"],
    description: "My first completed frontend Website with HTML5, CSS3, and Vanilla JavaScript. Jakra is designed to provide students with a seamless online education experience, featuring a sophisticated UI that honors the Khmer language and culture while maintaining modern web standards.",
    href: "https://github.com/rezio23/jakraelearning.git",
    live: "https://jakraelearning.vercel.app/",
    image: "/jakra.webp",
    banner: "/jakraMain.webp"
  },
  {
    id: "varman",
    name: "VarmanTourism",
    categories: ["First Project"],
    techstack: ["HTML", "CSS"],
    description: "My first complete frontend project and my first step into web development. It is a static tourism website built entirely with HTML and CSS, created to explore the fundamentals of building web pages and styling them from scratch.",
    href: "https://github.com/rezio23/JakraTourism.git",
    live: "https://jakrabybath.vercel.app/",
    image: "/varman.webp",
    banner: "/varmanMain.webp"
  },
];

export default function MyProjects() {
  const [activeProject, setActiveProject] = useState<MyProject | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  const openProject = useCallback((project: MyProject) => {
    setActiveProject(project);
    requestAnimationFrame(() => setIsVisible(true));
  }, []);

  const closeProject = useCallback(() => {
    setIsVisible(false);
    setTimeout(() => setActiveProject(null), 480);
  }, []);

  useEffect(() => {
    if (!isVisible) return;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeProject();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isVisible, closeProject]);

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
                  cursor: "pointer",
                }}
                onClick={() => openProject(project)}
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
                  <button
                    type="button"
                    className="btn-corners relative"
                    style={{ padding: "10px 20px", fontSize: "11px" }}
                  >
                    <CornerDecorations />
                    <span>View Project</span>
                  </button>
                </div>
              </div>
            </MotionText>
          ))}
        </div>
      </div>

      {/* Full-screen blurred backdrop */}
      <div
        className={"project-hover-backdrop " + (isVisible && activeProject ? "visible" : "")}
        onClick={closeProject}
      />

      {/* Project detail panel */}
      <div
        className={`project-hover-overlay ${isVisible && activeProject ? "visible" : ""}`}
        onClick={(e) => {
          if (e.currentTarget === e.target) closeProject();
        }}
      >
        {activeProject && (
          <button
            type="button"
            className="project-hover-close"
            onClick={closeProject}
            aria-label="Close project details"
          >
            ×
          </button>
        )}

        {activeProject && (
          <div className="project-hover-left" onClick={(e) => e.stopPropagation()}>
            <div
              className="project-hover-image"
              style={{ backgroundImage: `url(${activeProject.banner || activeProject.image})` }}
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
          <div className="project-hover-right" onClick={(e) => e.stopPropagation()}>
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

