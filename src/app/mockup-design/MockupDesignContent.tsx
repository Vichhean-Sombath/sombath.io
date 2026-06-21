"use client";

import { useState, useCallback, useEffect } from "react";
import Link from "next/link";
import Loader from "@/components/Loader";
import CustomCursor from "@/components/CustomCursor";
import NoiseOverlay from "@/components/NoiseOverlay";
import VideoBackground from "@/components/VideoBackground";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FrameScreen from "@/components/FrameScreen";
import ProgressIndicator from "@/components/ProgressIndicator";
import MotionText from "@/components/MotionText";
import CornerDecorations from "@/components/CornerDecorations";
import MockupDetailModal from "@/components/MockupDetailModal";
import { ContactProvider } from "@/components/ContactContext";
import ContactModal from "@/components/ContactModal";
import { useContact } from "@/components/ContactContext";
import { MockupItem, myProjects, clientProjects } from "./data";

function MockupHeader() {
  const links = [
    { label: "Personal Project", href: "#personal-design" },
    { label: "Client Project", href: "#client-design" },
    { label: "Contact for Design", href: "https://t.me/vichhean_som_bath" },
  ];
  return <Header links={links} />;
}

function ContactModalConsumer() {
  const { isOpen, closeContact } = useContact();
  return <ContactModal isOpen={isOpen} onClose={closeContact} />;
}

function GalleryCard({
  item,
  index,
  onViewDetail,
}: {
  item: MockupItem;
  index: number;
  onViewDetail: (item: MockupItem) => void;
}) {
  return (
    <MotionText delay={index * 80}>
      <div className="mockup-card">
        <div className="mockup-card-image">
          <img src={item.image} alt={item.title} loading="lazy" />
          <CornerDecorations />
        </div>
        <div style={{ paddingTop: "8px" }}>
          <ul
            style={{
              display: "flex",
              gap: "8px",
              flexWrap: "wrap",
              marginBottom: "12px",
              listStyle: "none",
              padding: 0,
            }}
          >
            {item.tags.map((tag) => (
              <li key={tag} className="category-tag">
                {tag}
              </li>
            ))}
          </ul>
          <h3 className="text-base font-normal mb-2" style={{ letterSpacing: "-0.2px" }}>
            {item.title}
          </h3>
          {item.description && (
            <p
              className="text-sm text-text-secondary leading-relaxed"
              style={{
                display: "-webkit-box",
                WebkitLineClamp: 2,
                WebkitBoxOrient: "vertical",
                overflow: "hidden",
              }}
            >
              {item.description}
            </p>
          )}
          <div style={{ marginTop: "16px" }}>
            <button
              type="button"
              className="btn-corners relative"
              style={{ padding: "10px 20px", fontSize: "11px" }}
              onClick={() => onViewDetail(item)}
            >
              <CornerDecorations />
              <span>View detail</span>
            </button>
          </div>
        </div>
      </div>
    </MotionText>
  );
}

function GallerySection({
  label,
  title,
  items,
  onViewDetail,
}: {
  label: string;
  title: string;
  items: MockupItem[];
  onViewDetail: (item: MockupItem) => void;
}) {
  return (
    <section id={label.toLowerCase().replace(/\s+/g, "-")} className="section" style={{ paddingTop: "80px", paddingBottom: "80px" }}>
      <div className="container">
        <MotionText as="h2" className="text-xs font-mono text-text-secondary tracking-widest uppercase mb-4">
          {label}
        </MotionText>
        <MotionText as="h3" className="text-xl md:text-3xl font-normal mb-8" delay={100}>
          {title}
        </MotionText>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item, index) => (
            <GalleryCard key={item.id} item={item} index={index} onViewDetail={onViewDetail} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default function MockupDesignContent() {
  const [selectedItem, setSelectedItem] = useState<MockupItem | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  const openModal = useCallback((item: MockupItem) => {
    setSelectedItem(item);
    requestAnimationFrame(() => setIsVisible(true));
  }, []);

  const closeModal = useCallback(() => {
    setIsVisible(false);
    setTimeout(() => setSelectedItem(null), 300);
  }, []);

  useEffect(() => {
    if (!isVisible) return;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isVisible, closeModal]);

  return (
    <ContactProvider>
      <Loader />
      <CustomCursor />
      <NoiseOverlay />
      <VideoBackground />
      <MockupHeader />
      <ProgressIndicator />

      <FrameScreen>
        <main>
          {/* Page intro */}
          <section className="section" style={{ paddingBottom: "40px" }}>
            <div className="container">
              <MotionText as="h1" className="text-2xl md:text-5xl font-normal mb-6">
                Mockup Design
              </MotionText>
              <MotionText
                as="p"
                className="text-sm md:text-lg text-text-secondary leading-relaxed mb-8 max-w-2xl"
                delay={150}
              >
                Selected mockup work — personal projects and client work.
              </MotionText>
            </div>
          </section>

          {/* Personal Design */}
          <GallerySection
            label="Personal Design"
            title="Personal mockups"
            items={myProjects}
            onViewDetail={openModal}
          />

          {/* Client Design */}
          <GallerySection
            label="Client Design"
            title="Client work"
            items={clientProjects}
            onViewDetail={openModal}
          />

          {/* Back home */}
          <section className="section" style={{ paddingTop: "40px", paddingBottom: "120px", textAlign: "center" }}>
            <div className="container">
              <MotionText delay={200}>
                <Link href="/" className="btn-corners relative" style={{ display: "inline-block" }}>
                  <CornerDecorations />
                  <span style={{ fontSize: "11px" }}>Back home</span>
                </Link>
              </MotionText>
            </div>
          </section>
        </main>
      </FrameScreen>

      <Footer />
      <ContactModalConsumer />
      <MockupDetailModal item={selectedItem} isOpen={isVisible} onClose={closeModal} />
    </ContactProvider>
  );
}
