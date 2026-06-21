"use client";

import Image from "next/image";
import MotionText from "@/components/MotionText";
import CornerDecorations from "@/components/CornerDecorations";
import { myProjects, clientProjects } from "./data";

export default function MockupHero() {
  const totalProjects = myProjects.length + clientProjects.length;

  return (
    <section className="mockup-hero">
      <div className="mockup-hero-grid">
        <div className="mockup-hero-text">
          <MotionText as="p" className="mockup-hero-label">
            Mockup Design · {totalProjects} projects
          </MotionText>

          <MotionText as="h1" className="mockup-hero-title" delay={100}>
            Jersey Design
          </MotionText>

          <MotionText as="p" className="mockup-hero-desc" delay={200}>
            Designed for gamers and athletes, this jersey blends modern esports fashion with the timeless beauty of Khmer traditional design. Featuring contemporary cuts, dynamic graphics, and culturally inspired patterns, it symbolizes the connection between the future of gaming and Cambodia's proud heritage.
          </MotionText>

          <MotionText delay={300}>
            <a
              href="#personal-design"
              className="btn-corners relative mockup-hero-cta"
            >
              <CornerDecorations />
              <span>Browse work</span>
            </a>
          </MotionText>
        </div>

        <MotionText delay={200}>
          <figure className="mockup-hero-display">
            <Image
              src="/design/mainPosterMockup.webp"
              alt="2025 Jersey Collection — The Full Lineup"
              fill
              sizes="(max-width: 900px) 92vw, 55vw"
              priority
              style={{ objectFit: "cover" }}
            />
            <CornerDecorations />
            <figcaption className="mockup-hero-display-label">
              <span className="mockup-hero-display-tag">2025 Jersey Collection</span>
              <span className="mockup-hero-display-title">The Full Lineup</span>
            </figcaption>
          </figure>
        </MotionText>
      </div>
    </section>
  );
}
