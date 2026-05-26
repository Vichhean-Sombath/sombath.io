"use client";

import { useRef, useLayoutEffect, useState, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import MotionText from "./MotionText";
import CornerDecorations from "./CornerDecorations";
import SpecSection from "./SpecSection";
import StudyJourney from "./StudyJourney";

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

const tags = ["FULL-STACK", "SYSTEMS", "ALGORITHMS", "AI/ML", "OPEN SOURCE"];

export default function AboutJourneySection() {
  const [isMobile, setIsMobile] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [formData, setFormData] = useState({ fullName: "", email: "", phone: "", subject: "", message: "" });
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const openModal = () => { setModalOpen(true); setStatus("idle"); };
  const closeModal = () => setModalOpen(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus("idle");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        setStatus("success");
        setFormData({ fullName: "", email: "", phone: "", subject: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    } finally {
      setSubmitting(false);
    }
  };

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

    const maxScroll = track.scrollWidth - window.innerWidth;
    if (maxScroll <= 0) return;

    const st = ScrollTrigger.create({
      trigger: wrapper,
      start: "top top",
      end: () => `+=${maxScroll}`,
      pin: true,
      scrub: 0.5,
      anticipatePin: 1,
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        gsap.set(track, { x: -self.progress * maxScroll });
      },
    });

    return () => { st.kill(); };
  }, [isMobile]);

  if (isMobile) {
    return (
      <>
        <SpecSection />
        <StudyJourney />
      </>
    );
  }

  return (
    <div ref={wrapperRef} className="about-journey-wrapper">
      <div ref={trackRef} className="about-journey-track">
        {/* About Panel */}
        <div className="about-panel">
          <div className="about-panel-inner">
            <ul className="about-tags">
              {tags.map((tag) => (
                <li key={tag} className="tag">{tag}</li>
              ))}
            </ul>

            <MotionText as="h2" className="about-heading">
              <b>I specialize in</b> backend architecture,
              <span className="about-icon-wrap">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
                  <rect x="3" y="3" width="18" height="18" rx="2" />
                  <line x1="3" y1="9" x2="21" y2="9" />
                  <line x1="9" y1="21" x2="9" y2="9" />
                </svg>
              </span>
              web applications,
              <span className="about-icon-wrap">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
                  <path d="M12 2L2 7l10 5 10-5-10-5z" />
                  <path d="M2 17l10 5 10-5" />
                  <path d="M2 12l10 5 10-5" />
                </svg>
              </span>
              distributed systems, and
              <span className="about-icon-wrap">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
                  <circle cx="12" cy="12" r="3" />
                  <path d="M12 2v4m0 12v4M2 12h4m12 0h4" />
                </svg>
              </span>
              machine learning
            </MotionText>

            <MotionText as="p" className="about-body" delay={200}>
              I am currently open to software engineering internships and full-time roles
              in product-driven companies. I am also available for selected open-source
              contributions and freelance projects.
            </MotionText>

            <ul className="about-actions">
              <MotionText as="li" delay={300}>
                <button type="button" onClick={openModal} className="btn-corners relative">
                  <CornerDecorations />
                  <span>GET IN TOUCH</span>
                </button>
              </MotionText>
              <MotionText as="li" delay={400}>
                <a href="https://github.com/sombath" target="_blank" rel="noopener noreferrer" className="btn-corners relative">
                  <CornerDecorations />
                  <span>GITHUB</span>
                </a>
              </MotionText>
              <MotionText as="li" delay={500}>
                <a href="#" target="_blank" rel="noopener noreferrer" className="btn-corners relative">
                  <CornerDecorations />
                  <span>LinkedIn</span>
                </a>
              </MotionText>
              <MotionText as="li" delay={600}>
                <a href="mailto:hello@sombath.io" className="btn-corners relative">
                  <CornerDecorations />
                  <span>Email</span>
                </a>
              </MotionText>
              <MotionText as="li" delay={700}>
                <a href="#" target="_blank" rel="noopener noreferrer" className="btn-corners relative">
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

            <div className="about-achievements">
              <span className="about-section-label">Recent Achievements</span>
              <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
                <MotionText delay={500}>
                  <a href="https://verify.gov.kh/verify/aFniUn9MuSXdD7FNjYrlz?key=1d2a32e096875d26e765371b89b868899945370a577e6a63e3f3f23db62e659c" target="_blank" rel="noopener noreferrer" className="btn-corners relative">
                    <CornerDecorations />
                    <span>BACII</span>
                  </a>
                </MotionText>
                <MotionText delay={600}>
                  <a href="/vichheansombath-outstanding.pdf" target="_blank" rel="noopener noreferrer" className="btn-corners relative">
                    <CornerDecorations />
                    <span>CSE Outstanding</span>
                  </a>
                </MotionText>
                <MotionText delay={700}>
                  <a href="/certificate2.pdf" target="_blank" rel="noopener noreferrer" className="btn-corners relative">
                    <CornerDecorations />
                    <span>Upcoming</span>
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
            {journeyItems.map((item, i) => (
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

      {/* Contact Modal */}
      <div className={`modal-backdrop ${modalOpen ? "open" : ""}`} onClick={closeModal}>
        <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
          <button type="button" className="modal-close" onClick={closeModal}>×</button>
          <h3 className="modal-title">Get in Touch</h3>
          <p className="modal-subtitle">Send a message directly to my Telegram.</p>
          <form onSubmit={handleSubmit} className="modal-form">
            <div className="modal-field">
              <label className="modal-label">Full Name</label>
              <input name="fullName" value={formData.fullName} onChange={handleChange} required className="modal-input" placeholder="John Doe" />
            </div>
            <div className="modal-field">
              <label className="modal-label">Email</label>
              <input name="email" type="email" value={formData.email} onChange={handleChange} required className="modal-input" placeholder="john@example.com" />
            </div>
            <div className="modal-field">
              <label className="modal-label">Phone</label>
              <input name="phone" type="tel" value={formData.phone} onChange={handleChange} className="modal-input" placeholder="+855 12 345 678" />
            </div>
            <div className="modal-field">
              <label className="modal-label">Subject</label>
              <input name="subject" value={formData.subject} onChange={handleChange} required className="modal-input" placeholder="Project inquiry" />
            </div>
            <div className="modal-field">
              <label className="modal-label">Message</label>
              <textarea name="message" value={formData.message} onChange={handleChange} required className="modal-textarea" placeholder="Tell me about your project..." />
            </div>
            <div className="modal-submit">
              <button type="submit" disabled={submitting} className="btn-corners relative" style={{ width: "100%" }}>
                <CornerDecorations />
                <span>{submitting ? "SENDING..." : "SEND MESSAGE"}</span>
              </button>
            </div>
            {status === "success" && <p className="modal-status success">Message sent successfully.</p>}
            {status === "error" && <p className="modal-status error">Failed to send. Please try again.</p>}
          </form>
        </div>
      </div>
    </div>
  );
}
