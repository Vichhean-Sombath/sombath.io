"use client";

import { BlogPost } from "@/data/blogs";

interface BlogDetailModalProps {
  post: BlogPost | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function BlogDetailModal({ post, isOpen, onClose }: BlogDetailModalProps) {
  if (!post) return null;

  return (
    <>
      <div
        className={`mockup-detail-backdrop ${isOpen ? "open" : ""}`}
        onClick={onClose}
        aria-hidden={!isOpen}
      />
      <div
        className={`mockup-detail-overlay ${isOpen ? "open" : ""}`}
        onClick={(e) => {
          if (e.currentTarget === e.target) onClose();
        }}
        role="dialog"
        aria-modal="true"
        aria-hidden={!isOpen}
      >
        <button
          type="button"
          className="mockup-detail-close"
          onClick={onClose}
          aria-label="Close post"
        >
          ×
        </button>

        <div className="mockup-detail-left" onClick={(e) => e.stopPropagation()}>
          <div
            className="mockup-detail-left-image"
            style={{ backgroundImage: `url(${post.detailBannerImage || post.image})` }}
          />
          <div className="mockup-detail-left-overlay" />
          <div className="mockup-detail-left-content">
            <h2 className="mockup-detail-left-title">{post.title}</h2>
          </div>
        </div>

        <div className="mockup-detail-right" onClick={(e) => e.stopPropagation()}>
          <div className="mockup-detail-previews">
            {post.detailCareerImage && (
              <div className="mockup-detail-preview">
                <img src={post.detailCareerImage} alt="Career preview" loading="lazy" />
                <span className="mockup-detail-preview-label">Career</span>
              </div>
            )}
            {post.detailFullstackImage && (
              <div className="mockup-detail-preview">
                <img src={post.detailFullstackImage} alt="Full-stack preview" loading="lazy" />
                <span className="mockup-detail-preview-label">Full-Stack</span>
              </div>
            )}
          </div>
          <div className="mockup-detail-right-inner">
            <h3 className="mockup-detail-label">
              {post.category} · {post.date} · {post.readTime}
            </h3>
            {post.content.split("\n\n").map((paragraph, index) => (
              <p key={index} className="mockup-detail-description" style={{ marginBottom: "18px" }}>
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
