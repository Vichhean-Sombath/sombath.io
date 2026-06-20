"use client";

import { useRef, useLayoutEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import MotionText from "./MotionText";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const journeyItems = [
  { year: "2024", title: "High school graduation", description: "Completed BACCII 2024 — the starting line of everything that followed." },
  { year: "2025", title: "First steps in computer science", description: "Dived into the fundamentals — JavaScript, C#, Python, and SQL Server all at once." },
  { year: "Oct 2025", title: "Web front-end focus", description: "Narrowed in on front-end development — learning the craft of building what users see." },
  { year: "Feb 2026", title: "Software development internship", description: "Joined ACLEDA University of Business, building real-world projects with ASP.NET Core." },
  { year: "Apr 2026", title: "Team lead — full-stack", description: "Took on leadership of the full-stack web development team at the same internship." },
  { year: "May 2026", title: "Web back-end development", description: "Expanding into back-end with Node.js — now bridging both sides of the stack." },
];

const INTRO_WIDTH = 280;
const STEP_WIDTH = 200;
const STEP_GAP = 30;
const PADDING = 30;
const CONTENT_HEIGHT = 500;
const TRAILING_PAD = 500;
const START_X = 30;
const START_Y = 250;

function computeLayout(vw: number) {
  const totalWidth = PADDING + INTRO_WIDTH + 40 + journeyItems.length * (STEP_WIDTH + STEP_GAP) + TRAILING_PAD + PADDING;
  const maxScroll = Math.max(0, totalWidth - vw);
  const endX = totalWidth - PADDING;
  return { totalWidth, maxScroll, endX };
}

const getStepX = (index: number) => PADDING + INTRO_WIDTH + 40 + index * (STEP_WIDTH + STEP_GAP) + STEP_WIDTH / 2;
const getStepY = (index: number) => index % 2 === 0 ? 160 : 340;

function buildPath(endX: number) {
  let d = `M ${START_X},${START_Y}`;
  for (let i = 0; i < journeyItems.length; i++) {
    const x = getStepX(i);
    const y = getStepY(i);
    const prevX = i === 0 ? START_X : getStepX(i - 1);
    const prevY = i === 0 ? START_Y : getStepY(i - 1);
    const cpX = (prevX + x) / 2;
    d += ` C ${cpX},${prevY} ${cpX},${y} ${x},${y}`;
  }
  const lastX = getStepX(journeyItems.length - 1);
  const lastY = getStepY(journeyItems.length - 1);
  const cpX = (lastX + endX) / 2;
  d += ` C ${cpX},${lastY} ${cpX},${START_Y} ${endX},${START_Y}`;
  return d;
}

function findPathProgress(path: SVGPathElement, targetX: number, endX: number): number {
  const len = path.getTotalLength();
  if (targetX <= START_X) return 0;
  if (targetX >= endX) return 1;
  let lo = 0, hi = len;
  for (let i = 0; i < 30; i++) {
    const mid = (lo + hi) / 2;
    const pt = path.getPointAtLength(mid);
    if (pt.x < targetX) lo = mid; else hi = mid;
  }
  return ((lo + hi) / 2) / len;
}

export default function StudyJourney() {
  const trackRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const dotRefs = useRef<(HTMLDivElement | null)[]>([]);
  const popupRefs = useRef<(HTMLDivElement | null)[]>([]);

  useLayoutEffect(() => {
    const track = trackRef.current;
    const content = contentRef.current;
    const path = pathRef.current;
    if (!track || !content || !path) return;
    if (window.innerWidth <= 640) return;

    const { totalWidth, maxScroll, endX } = computeLayout(window.innerWidth);
    const pathLength = path.getTotalLength();

    gsap.set(path, { strokeDasharray: pathLength, strokeDashoffset: pathLength });

    const stepProgress = journeyItems.map((_, i) =>
      findPathProgress(path, getStepX(i), endX)
    );

    const st = ScrollTrigger.create({
      trigger: track,
      start: "top top",
      end: () => `+=${maxScroll * 1.5}`,
      pin: true,

      scrub: 1.2,
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        const p = self.progress;

        // 1. Move content horizontally
        gsap.set(content, { x: -p * maxScroll });

        // 2. Draw path linearly with scroll
        gsap.set(path, { strokeDashoffset: pathLength * (1 - p) });

        // 3. Toggle dots and popups based on exact path progress
        journeyItems.forEach((_, i) => {
          const reached = p >= stepProgress[i];
          const dot = dotRefs.current[i];
          const popup = popupRefs.current[i];
          if (dot) dot.classList.toggle("active", reached);
          if (popup) popup.classList.toggle("active", reached);
        });
      },
    });

    return () => {
      st.kill();
    };
  }, []);

  const vw = typeof window !== "undefined" ? window.innerWidth : 1920;
  const { totalWidth, endX } = computeLayout(vw);
  const pathD = buildPath(endX);

  return (
    <div ref={trackRef} className="study-journey-track">
      <div className="study-journey-sticky">
        <div
          ref={contentRef}
          className="study-journey-content"
          style={{ width: totalWidth, height: CONTENT_HEIGHT }}
        >
          <svg
            className="study-journey-svg"
            viewBox={`0 0 ${totalWidth} ${CONTENT_HEIGHT}`}
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id="wormGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="rgba(255,255,255,0.2)" />
                <stop offset="100%" stopColor="rgba(255,255,255,0.9)" />
              </linearGradient>
              <filter id="wormGlow" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="3" result="coloredBlur" />
                <feMerge>
                  <feMergeNode in="coloredBlur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            <path
              ref={pathRef}
              className="study-journey-path"
              d={pathD}
              fill="none"
              stroke="url(#wormGradient)"
              strokeWidth="2"
              strokeLinecap="round"
              filter="url(#wormGlow)"
            />
          </svg>

          <div
            className="study-journey-intro"
            style={{ position: "absolute", left: PADDING, top: "50%", transform: "translateY(-50%)" }}
          >
            <MotionText as="h2" className="text-xs font-mono text-text-secondary tracking-widest uppercase mb-8">
              Study Journey
            </MotionText>
            <MotionText as="p" className="text-2xl md:text-4xl font-normal leading-tight" style={{ maxWidth: "420px" }}>
              From first line of code to production systems
            </MotionText>
          </div>

          {journeyItems.map((item, i) => {
            const left = PADDING + INTRO_WIDTH + 40 + i * (STEP_WIDTH + STEP_GAP);
            const dotY = getStepY(i);
            const isAbove = i % 2 === 0;
            return (
              <div
                key={item.year}
                className="study-journey-step"
                style={{ position: "absolute", left, top: 0, width: STEP_WIDTH, height: "100%" }}
              >
                <div
                  ref={(el) => { dotRefs.current[i] = el; }}
                  className="study-journey-dot"
                  style={{ top: dotY }}
                />
                <div
                  ref={(el) => { popupRefs.current[i] = el; }}
                  className={`study-journey-popup ${isAbove ? "above" : "below"}`}
                >
                  <span className="study-journey-year">{item.year}</span>
                  <h3 className="study-journey-title">{item.title}</h3>
                  <p className="study-journey-desc">{item.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
