"use client";

import { useRef, useLayoutEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import MotionText from "./MotionText";
import CornerDecorations from "./CornerDecorations";
import { useContact } from "./ContactContext";
import { about, journeyItems } from "@/data/home";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}


export default function AboutJourneySection() {
  const { openContact } = useContact();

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

    return () => { ctx.revert(); };
  }, []);

  return (
    <div ref={wrapperRef} className="about-journey-wrapper">
      <div ref={trackRef} className="about-journey-track">
        {/* About Panel */}
        <div id="about" className="about-panel">
          <div className="about-panel-inner">
            <ul className="about-tags">
              {about.tags.map((tag) => (
                <li key={tag} className="tag">{tag}</li>
              ))}
            </ul>

            <MotionText as="h2" className="about-heading">
              <b>I specialize in</b> {about.heading}
            </MotionText>

            <MotionText as="p" className="about-body" delay={200}>
              {about.body}
            </MotionText>

            <ul className="about-actions">
              <MotionText as="li" delay={300}>
                <button type="button" onClick={openContact} className="btn-corners relative">
                  <CornerDecorations />
                  <span>GET IN TOUCH</span>
                </button>
              </MotionText>
              {about.socialLinks.map((link, index) => (
                <MotionText key={link.label} as="li" delay={400 + index * 100}>
                  <a
                    href={link.href}
                    target={link.href.startsWith("http") ? "_blank" : undefined}
                    rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="btn-corners relative"
                  >
                    <CornerDecorations />
                    <span>{link.label}</span>
                  </a>
                </MotionText>
              ))}
            </ul>

            <div className="about-techstack">
              <span className="about-section-label">Tech Stack</span>
              <div className="about-tech-grid">
                {about.techStack.map((tech) => (
                  <span key={tech} className="about-tech-item">{tech}</span>
                ))}
              </div>
            </div>

            <div className="about-certifications">
              <span className="about-section-label">Certification</span>
              <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
                {about.certifications.map((cert, index) => (
                  <MotionText key={cert.label} delay={500 + index * 100}>
                    <a
                      href={cert.href}
                      target={cert.href.startsWith("http") ? "_blank" : undefined}
                      rel={cert.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="btn-corners relative"
                    >
                      <CornerDecorations />
                      <span>{cert.label}</span>
                    </a>
                  </MotionText>
                ))}
              </div>
            </div>

            <div className="about-experiences">
              <span className="about-section-label">Experiences</span>
              <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
                {about.experiences.map((exp, index) => (
                  <MotionText key={exp.label} delay={800 + index * 100}>
                    <a
                      href={exp.href}
                      target={exp.href.startsWith("http") ? "_blank" : undefined}
                      rel={exp.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="btn-corners relative"
                    >
                      <CornerDecorations />
                      <span>{exp.label}</span>
                    </a>
                  </MotionText>
                ))}
              </div>
            </div>


          </div>
        </div>


        {/* Study Journey Panel */}
        <div className="study-journey-panel">
          <div className="journey-header">
            <span className="journey-label">Study Journey</span>
            <h3 className="journey-title">From first line of code to production systems</h3>
          </div>

          <div className="journey-timeline">
            <div className="journey-line"></div>
            {journeyItems.map((item) => (
              <div key={item.year} className="journey-item">
                <div className="journey-year">{item.year}</div>
                <div className="journey-dot"></div>
                <div className="journey-card">
                  <h4 className="journey-card-title">{item.title}</h4>
                  <p className="journey-card-desc">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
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
