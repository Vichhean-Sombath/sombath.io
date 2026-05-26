"use client";

import { useRef, useLayoutEffect, useState, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import MotionText from "./MotionText";
import ProjectCard from "./ProjectCard";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const projects = [
  {
    id: "portfolio",
    tags: ["SpringBoot", "Flutter"],
    title: "RIKSA",
    description: "ACLEDA Bank Plc.'s Mobile Development Competition. Building GenZ's Mobile app with Flutter and SpringBoot.",
    image: "/projects/portfolio.svg",
    href: "https://github.com/sombath/portfolio",
  },
  {
    id: "algo-viz",
    tags: ["ASP .NET MVC", "Tailwind", "Jquery", "AJAX"],
    title: "Cinema Slop",
    description: "A Full-stack web development project for Software Development internship at ACLEDA University of Business.",
    image: "/projects/algo-viz.svg",
    href: "https://github.com/sombath/algo-viz",
  },
  {
    id: "ml-api",
    tags: ["Laravel", "jQuery", "AJAX", "Tailwind"],
    title: "The DS",
    description: "A full-featured e-commerce web application for The DS, a premium multi-brand clothing store based in Phnom Penh, Cambodia. Built with Laravel 11, it offers a complete shopping experience with an AI-powered customer support chatbot, Bakong KHQR payment integration, Telegram order notifications, a custom admin dashboard, and a promotions engine.",
    image: "/projects/ml-api.svg",
    href: "https://github.com/sombath/ml-api",
  },
  {
    id: "chat-app",
    tags: ["Go", "WebSocket", "Redis"],
    title: "Real-time Chat Backend",
    description: "High-performance chat server written in&nbsp;Go with&nbsp;WebSocket support, Redis pub/sub, and&nbsp;horizontal scaling capabilities.",
    image: "/projects/chat.svg",
    href: "https://github.com/sombath/chat-backend",
  },
];

export default function ProjectsSection() {
  const [isMobile, setIsMobile] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth <= 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  useLayoutEffect(() => {
    if (isMobile) return;
    const wrapper = wrapperRef.current;
    const track = trackRef.current;
    if (!wrapper || !track) return;

    const getScrollAmount = () => {
      const val = track.scrollWidth - wrapper.clientWidth;
      return val > 0 ? val : 0;
    };

    const getEndDistance = () => {
      const scroll = getScrollAmount();
      const min = window.innerHeight * 2;
      return Math.max(scroll, min);
    };

    if (getScrollAmount() <= 0) return;

    const st = ScrollTrigger.create({
      trigger: wrapper,
      start: "top top",
      end: () => `+=${getEndDistance()}`,
      pin: true,
      scrub: true,
      anticipatePin: 1,
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        const scrollAmount = getScrollAmount();
        if (scrollAmount <= 0) {
          gsap.set(track, { x: 0 });
          return;
        }
        const endDistance = getEndDistance();
        const horizontalProgress = Math.min(self.progress * endDistance / scrollAmount, 1);
        gsap.set(track, { x: -horizontalProgress * scrollAmount });
      },
    });

    return () => { st.kill(); };
  }, [isMobile]);

  if (isMobile) {
    return (
      <div id="projects" className="section">
        <div className="container">
          <MotionText as="h2" className="text-xs font-mono text-text-secondary tracking-widest uppercase mb-12">
            Selected Projects
          </MotionText>

          <div style={{ display: "grid", gap: "60px" }}>
            {projects.map((project) => (
              <ProjectCard key={project.id} {...project} />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div id="projects" className="projects-horizontal-wrapper" ref={wrapperRef}>
      <div className="container" style={{ paddingTop: "120px", paddingBottom: "40px" }}>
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
    </div>
  );
}
