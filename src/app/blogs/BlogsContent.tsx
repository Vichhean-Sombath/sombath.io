"use client";

import { useState, useCallback, useEffect, useMemo } from "react";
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
import BlogDetailModal from "@/components/BlogDetailModal";
import { ContactProvider } from "@/components/ContactContext";
import ContactModal from "@/components/ContactModal";
import { useContact } from "@/components/ContactContext";
import { BlogPost, blogPosts, blogNavLinks } from "@/data/blogs";
import BlogsHero from "./BlogsHero";

function BlogsHeader() {
  return <Header links={blogNavLinks} />;
}

function ContactModalConsumer() {
  const { isOpen, closeContact } = useContact();
  return <ContactModal isOpen={isOpen} onClose={closeContact} />;
}

function BlogCard({
  post,
  index,
  onRead,
}: {
  post: BlogPost;
  index: number;
  onRead: (post: BlogPost) => void;
}) {
  return (
    <MotionText delay={index * 80}>
      <article className="mockup-card">
        <div className="mockup-card-image">
          <img src={post.image} alt={post.title} loading="lazy" />
          <CornerDecorations />
        </div>
        <div style={{ paddingTop: "8px" }}>
          <div className="flex flex-wrap items-center gap-2 mb-3">
            {post.category.split(",").map((c) => (
              <span key={c.trim()} className="category-tag">{c.trim()}</span>
            ))}
            <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "11px", color: "rgba(255,255,255,0.4)" }}>
              {post.date} · {post.readTime}
            </span>
          </div>

          <h3 className="text-base font-normal mb-2" style={{ letterSpacing: "-0.2px" }}>
            {post.title}
          </h3>
          <p
            className="text-sm text-text-secondary leading-relaxed"
            style={{
              display: "-webkit-box",
              WebkitLineClamp: 3,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
            }}
          >
            {post.excerpt}
          </p>

          <div style={{ marginTop: "16px" }}>
            <button
              type="button"
              className="btn-corners relative"
              style={{ padding: "10px 20px", fontSize: "11px" }}
              onClick={() => onRead(post)}
            >
              <CornerDecorations />
              <span>Read post</span>
            </button>
          </div>
        </div>
      </article>
    </MotionText>
  );
}

const allCategories = Array.from(
  new Set(blogPosts.flatMap((post) => post.category.split(",").map((c) => c.trim())))
);
const categories = ["All", ...allCategories];

export default function BlogsContent() {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredPosts = useMemo(() => {
    if (selectedCategory === "All") return blogPosts;
    return blogPosts.filter((post) =>
      post.category.split(",").map((c) => c.trim()).includes(selectedCategory)
    );
  }, [selectedCategory]);

  const openModal = useCallback((post: BlogPost) => {
    setSelectedPost(post);
    requestAnimationFrame(() => setIsVisible(true));
  }, []);

  const closeModal = useCallback(() => {
    setIsVisible(false);
    setTimeout(() => setSelectedPost(null), 300);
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
      <BlogsHeader />
      <ProgressIndicator />

      <FrameScreen>
        <main>
          <BlogsHero />

          <section id="posts" className="section" style={{ paddingTop: "80px", paddingBottom: "80px" }}>
            <div className="container">
              <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-8">
                <div>
                  <MotionText as="h2" className="text-xs font-mono text-text-secondary tracking-widest uppercase mb-4">
                    All Posts
                  </MotionText>
                  <MotionText as="h3" className="text-xl md:text-3xl font-normal" delay={100}>
                    {selectedCategory === "All" ? "Every article" : `${selectedCategory} posts`}
                  </MotionText>
                </div>

                <MotionText delay={200}>
                  <div className="flex flex-wrap items-center gap-2">
                    {categories.map((category) => (
                      <button
                        key={category}
                        type="button"
                        onClick={() => setSelectedCategory(category)}
                        className={`category-tag transition-colors ${
                          selectedCategory === category
                            ? "bg-white/12 border-white/30 text-white"
                            : ""
                        }`}
                      >
                        {category}
                      </button>
                    ))}
                  </div>
                </MotionText>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredPosts.map((post, index) => (
                  <BlogCard key={post.id} post={post} index={index} onRead={openModal} />
                ))}
              </div>
            </div>
          </section>
        </main>
      </FrameScreen>

      <Footer />
      <ContactModalConsumer />
      <BlogDetailModal post={selectedPost} isOpen={isVisible} onClose={closeModal} />
    </ContactProvider>
  );
}
