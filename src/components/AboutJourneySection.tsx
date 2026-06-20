"use client";

import { useRef, useLayoutEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import MotionText from "./MotionText";
import CornerDecorations from "./CornerDecorations";
import { useContact } from "./ContactContext";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const journeyItems = [
  { year: "Oct 2024", title: "High School Graduated", description: "Crossed the finish line with BACCII 2024 - the moment that opened every door that followed." },
  { year: "Dec 2024", title: "University - Computer Science", description: "Stepped into ACLEDA University of Business pursuing a Computer Science & Engineering major from zero - and wrote my very first lines of code in Python, JavaScript, C#, and SQL Server."},
  { year: "Jan 2025", title: "University - English", description: "Enrolled at the Department of English, Institute of Foreign Languages, Royal University of Phnom Penh - sharpening communication alongside technical skills." },
  { year: "Oct 2025", title: "Front-end Development", description: "Shifted focus to Web Front-end development, building responsive and interactive UIs with Bootstrap and React." },
  { year: "Feb 2026", title: "Internship & Team Lead", description: "Joined ACLEDA University of Business as a Full-stack Web Development intern with ASP.NET Core MVC - then stepped up as Team Lead in April, owning both the code and the people." },
  { year: "May 2026", title: "Back-end Development", description: "Diving deeper into the server side with Node.js and Express - now building and owning the full picture from database to browser." },
  { year: "Present", title: "Full-stack Engineer", description: "Expanding beyond the stack - exploring Web Security, System Design & Architecture, and AI Prompt Engineering to build systems that are not just functional, but thoughtful and resilient." },
];

const tags = ["WEB APPLICATION", "SYSTEMS", "MOCKUP DESIGN"];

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
          const maxScroll = track.scrollWidth - window.innerWidth;
          if (maxScroll <= 0) return;

          ScrollTrigger.create({
            trigger: wrapper,
            start: "top top",
            end: () => `+=${maxScroll * 1.5}`,
            pin: true,
            scrub: 0.1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              gsap.set(track, { x: -self.progress * maxScroll });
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
              {tags.map((tag) => (
                <li key={tag} className="tag">{tag}</li>
              ))}
            </ul>

            <MotionText as="h2" className="about-heading">
              <b>I specialize in</b> backend architecture,
              web applications,
              distributed systems, and
              database designed
            </MotionText>

            <MotionText as="p" className="about-body" delay={200}>
              I am currently open to software engineering internships and part-time roles
              in product-driven companies. I am also available for selected open-source
              contributions and freelance projects.
            </MotionText>

            <ul className="about-actions">
              <MotionText as="li" delay={300}>
                <button type="button" onClick={openContact} className="btn-corners relative">
                  <CornerDecorations />
                  <span>GET IN TOUCH</span>
                </button>
              </MotionText>
              <MotionText as="li" delay={400}>
                <a href="https://github.com/rezio23" target="_blank" rel="noopener noreferrer" className="btn-corners relative">
                  <CornerDecorations />
                  <span>GITHUB</span>
                </a>
              </MotionText>
              <MotionText as="li" delay={500}>
                <a href="https://www.linkedin.com/in/v-sombath-23ps/" target="_blank" rel="noopener noreferrer" className="btn-corners relative">
                  <CornerDecorations />
                  <span>LinkedIn</span>
                </a>
              </MotionText>
              <MotionText as="li" delay={500}>
                <a href="https://www.instagram.com/rezio_23/" target="_blank" rel="noopener noreferrer" className="btn-corners relative">
                  <CornerDecorations />
                  <span>Instagram</span>
                </a>
              </MotionText>
              <MotionText as="li" delay={600}>
                <a href="vichheansombath@gmail.com" className="btn-corners relative">
                  <CornerDecorations />
                  <span>Email</span>
                </a>
              </MotionText>
              <MotionText as="li" delay={700}>
                <a href="https://x.com/rezio_23" target="_blank" rel="noopener noreferrer" className="btn-corners relative">
                  <CornerDecorations />
                  <span>X</span>
                </a>
              </MotionText>
            </ul>

            <div className="about-techstack">
              <span className="about-section-label">Tech Stack</span>
              <div className="about-tech-grid">
                {["TypeScript", "React", "Node", "ASP .NET", "Laravel", "Next.js", "PostgreSQL", "Oracle", "Docker", "Java", "Flutter"].map((tech) => (
                  <span key={tech} className="about-tech-item">{tech}</span>
                ))}
              </div>
            </div>

            <div className="about-certifications">
              <span className="about-section-label">Certification</span>
              <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
                <MotionText delay={500}>
                  <a href="https://verify.gov.kh/verify/aFniUn9MuSXdD7FNjYrlz?key=1d2a32e096875d26e765371b89b868899945370a577e6a63e3f3f23db62e659c" target="_blank" rel="noopener noreferrer" className="btn-corners relative">
                    <CornerDecorations />
                    <span>BACII24</span>
                  </a>
                </MotionText>
                <MotionText delay={600}>
                  <a href="/outstanding.pdf" target="_blank" rel="noopener noreferrer" className="btn-corners relative">
                    <CornerDecorations />
                    <span>B9Y1 Outstanding</span>
                  </a>
                </MotionText>
                <MotionText delay={600}>
                  <a href="#" target="_blank" rel="noopener noreferrer" className="btn-corners relative">
                    <CornerDecorations />
                    <span>Web Frontend</span>
                  </a>
                </MotionText>
                <MotionText delay={600}>
                  <a href="#" target="_blank" rel="noopener noreferrer" className="btn-corners relative">
                    <CornerDecorations />
                    <span>Web Backend</span>
                  </a>
                </MotionText>
              </div>
            </div>

            <div className="about-experiences">
              <span className="about-section-label">Experiences</span>
              <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
                <MotionText delay={800}>
                  <a href="/experience1.pdf" target="_blank" rel="noopener noreferrer" className="btn-corners relative">
                    <CornerDecorations />
                    <span>12th RSA Clerical Officer Exam</span>
                  </a>
                </MotionText>
                <MotionText delay={900}>
                  <a href="/songkran.pdf" target="_blank" rel="noopener noreferrer" className="btn-corners relative">
                    <CornerDecorations />
                    <span>AUB KNY</span>
                  </a>
                </MotionText>
                <MotionText delay={1000}>
                  <a href="/wise.pdf" target="_blank" rel="noopener noreferrer" className="btn-corners relative">
                    <CornerDecorations />
                    <span>WISE</span>
                  </a>
                </MotionText>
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
