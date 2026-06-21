"use client";

import { MockupItem } from "@/app/mockup-design/data";

interface MockupDetailModalProps {
  item: MockupItem | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function MockupDetailModal({ item, isOpen, onClose }: MockupDetailModalProps) {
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
        {item && (
          <button
            type="button"
            className="mockup-detail-close"
            onClick={onClose}
            aria-label="Close detail"
          >
            ×
          </button>
        )}

        {item && (
          <>
            <div className="mockup-detail-left" onClick={(e) => e.stopPropagation()}>
              <div
                className="mockup-detail-left-image"
                style={{ backgroundImage: `url(${item.frontImage || item.image})` }}
              />
              <div className="mockup-detail-left-overlay" />
              <div className="mockup-detail-left-content">
                <h2 className="mockup-detail-left-title">{item.title}</h2>
                <ul className="mockup-detail-left-tags">
                  {item.tags.map((tag) => (
                    <li key={tag} className="category-tag">{tag}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mockup-detail-right" onClick={(e) => e.stopPropagation()}>
              <div className="mockup-detail-previews">
                <div className="mockup-detail-preview">
                  <img src={item.frontImage || item.image} alt={`${item.title} front`} />
                  <span className="mockup-detail-preview-label">Front</span>
                </div>
                <div className="mockup-detail-preview">
                  <img src={item.backImage || item.image} alt={`${item.title} back`} />
                  <span className="mockup-detail-preview-label">Back</span>
                </div>
              </div>
              <div className="mockup-detail-right-inner">
                <h3 className="mockup-detail-label">About</h3>
                <p className="mockup-detail-description">{item.description || "No description available."}</p>

                <h3 className="mockup-detail-label" style={{ marginTop: "32px" }}>Tags</h3>
                <div className="mockup-detail-tag-list">
                  {item.tags.map((tag) => (
                    <span key={tag} className="mockup-detail-tag-item">{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </>
  );
}
