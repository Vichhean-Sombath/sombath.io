"use client";

import Link from "next/link";
import MotionText from "@/components/MotionText";
import CornerDecorations from "@/components/CornerDecorations";
import { blogHero } from "@/data/blogs";

export default function BlogsHero() {
  return (
    <section className="mockup-hero">
      <div className="mockup-hero-grid">
        <div className="mockup-hero-text">
          <MotionText as="p" className="mockup-hero-label">
            {blogHero.label}
          </MotionText>

          <MotionText as="h1" className="mockup-hero-title" delay={100}>
            {blogHero.title}
          </MotionText>

          <MotionText as="p" className="mockup-hero-desc" delay={200}>
            {blogHero.description}
          </MotionText>

          <MotionText delay={300}>
            <Link
              href={blogHero.cta.href}
              className="btn-corners relative mockup-hero-cta"
            >
              <CornerDecorations />
              <span>{blogHero.cta.label}</span>
            </Link>
          </MotionText>
        </div>

        <MotionText delay={400}>
          <div className="mockup-hero-display">
            <img
              src="https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=1200&auto=format&fit=crop"
              alt="Desk with laptop and notebook"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="mockup-hero-display-label">
              <span className="mockup-hero-display-tag">Featured</span>
              <span className="mockup-hero-display-title">Latest thoughts on code and craft</span>
            </div>
          </div>
        </MotionText>
      </div>
    </section>
  );
}
