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
    image: "https://s3.envato.com/files/299342389/01-prev.__large_preview.png",
    href: "https://github.com/sombath/portfolio",
    live: "#",
  },
  {
    id: "algo-viz",
    tags: ["ASP .NET MVC", "Tailwind", "Jquery", "AJAX"],
    title: "Cinema Slop",
    description: "A Full-stack web development project for Software Development internship at ACLEDA University of Business.",
    image: "https://cdn.dribbble.com/userupload/16314060/file/original-5145dc0a3df723c0cb40707ff2f07d8e.png?resize=1504x1128&vertical=center",
    href: "https://github.com/sombath/algo-viz",
    live: "#",
  },
  {
    id: "ml-api",
    tags: ["Laravel", "jQuery", "AJAX", "Tailwind"],
    title: "The DS",
    description: "A full-featured e-commerce web application for The DS, a premium multi-brand clothing store based in Phnom Penh, Cambodia. Built with Laravel 11, it offers a complete shopping experience with an AI-powered customer support chatbot, Bakong KHQR payment integration, Telegram order notifications, a custom admin dashboard, and a promotions engine.",
    image: "/theds.webp",
    href: "https://github.com/rezio23/TheDS-Store.git",
    live: "#",
  },
  {
    id: "chat-app",
    tags: ["React", "Node", "Tailwind", "GSAP"],
    title: "Bacii-Educator",
    description: "High-performance chat server written in\u00a0Go with\u00a0WebSocket support, Redis pub/sub, and\u00a0horizontal scaling capabilities.",
    image: "https://elements-resized.envatousercontent.com/elements-cover-images/10042c6b-bec5-4596-a687-53f05463eba5?w=433&cf_fit=scale-down&q=85&format=auto&s=ea7756d743f40fe6a60cf504d5f6742fcaf073f435f0f647c4f061d105bd7d85",
    href: "https://github.com/sombath/chat-backend",
    live: "#",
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
      <div className="container" style={{ maxWidth: "100%", padding: "20px 0 20px 80px" }}>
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

