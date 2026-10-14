"use client";

import { useRef, useLayoutEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import MotionText from "./MotionText";
import ProjectCard from "./ProjectCard";
import { selectedProjects as projects } from "@/data/home";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function ProjectsSection() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const wrapper = wrapperRef.current;
    const track = trackRef.current;
    if (!wrapper || !track) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.matchMedia({
        "(min-width: 921px)": function () {
          const scrollAmount = () => track.scrollWidth - wrapper.clientWidth;
          if (scrollAmount() <= 0) return;

          gsap.to(track, {
            x: () => -scrollAmount(),
            ease: "none",
            scrollTrigger: {
              trigger: wrapper,
              start: "top top",
              end: () => `+=${scrollAmount() * 1.5}`,
              pin: true,
              scrub: 0.6,
              invalidateOnRefresh: true,
            },
          });
        },
      });
    }, wrapper);

    return () => ctx.revert();
  }, []);

  return (
    <div id="projects" className="projects-horizontal-wrapper" ref={wrapperRef}>
      <div className="projects-header">
        <MotionText as="h2" className="text-xs font-mono text-text-secondary tracking-widest uppercase mb-12">
          Selected Projects
        </MotionText>
      </div>

      <div ref={trackRef} className="projects-horizontal-track">
        {projects.map((project) => (
          <div key={project.id} className="projects-horizontal-card">
            <ProjectCard {...project} />
          </div>
        ))}
      </div>

      <div className="scroll-hint" aria-hidden="true">
        <span>Scroll</span>
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
          <path d="M6 1v10M6 11L1 6M6 11l5-5" stroke="currentColor" strokeWidth="1" />
        </svg>
      </div>
    </div>
  );
}
