"use client";

import Image from "next/image";
import MotionText from "@/components/MotionText";
import CornerDecorations from "@/components/CornerDecorations";
import { mockupHero, myProjects, clientProjects } from "@/data/mockup";

export default function MockupHero() {
  const totalProjects = myProjects.length + clientProjects.length;

  return (
    <section className="mockup-hero">
      <div className="mockup-hero-grid">
        <div className="mockup-hero-text">
          <MotionText as="p" className="mockup-hero-label">
            {mockupHero.labelTemplate.replace("{count}", String(totalProjects))}
          </MotionText>

          <MotionText as="h1" className="mockup-hero-title" delay={100}>
            {mockupHero.title}
          </MotionText>

          <MotionText as="p" className="mockup-hero-desc" delay={200}>
            {mockupHero.description}
          </MotionText>

          <MotionText delay={300}>
            <a
              href={mockupHero.cta.href}
              className="btn-corners relative mockup-hero-cta"
            >
              <CornerDecorations />
              <span>{mockupHero.cta.label}</span>
            </a>
          </MotionText>
        </div>

        <MotionText delay={200}>
          <figure className="mockup-hero-display">
            <Image
              src={mockupHero.display.image}
              alt={mockupHero.display.alt}
              fill
              sizes="(max-width: 900px) 92vw, 55vw"
              priority
              style={{ objectFit: "cover" }}
            />
            <CornerDecorations />
            <figcaption className="mockup-hero-display-label">
              <span className="mockup-hero-display-tag">{mockupHero.display.tag}</span>
              <span className="mockup-hero-display-title">{mockupHero.display.title}</span>
            </figcaption>
          </figure>
        </MotionText>
      </div>
    </section>
  );
}
