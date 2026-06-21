"use client";

import { MockupItem } from "@/app/mockup-design/data";

interface MockupDetailModalProps {
  item: MockupItem | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function MockupDetailModal({ item, isOpen, onClose }: MockupDetailModalProps) {
  return (
    <div
      className={`mockup-detail-backdrop ${isOpen ? "open" : ""}`}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-hidden={!isOpen}
    >
      <div className="mockup-detail-panel" onClick={(e) => e.stopPropagation()}>
        {item && (
          <>
            <button
              type="button"
              className="mockup-detail-close"
              onClick={onClose}
              aria-label="Close detail"
            >
              ×
            </button>

            <div className="mockup-detail-image">
              <img src={item.image} alt={item.title} />
            </div>

            <div className="mockup-detail-content">
              <span className="mockup-detail-label">Mockup detail</span>
              <h2 className="mockup-detail-title">{item.title}</h2>
              <ul className="mockup-detail-tags">
                {item.tags.map((tag) => (
                  <li key={tag} className="category-tag">{tag}</li>
                ))}
              </ul>
              {item.description && (
                <p className="mockup-detail-description">{item.description}</p>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
