"use client";

import { useState, useEffect } from "react";
import { useContact } from "./ContactContext";

type LinkItem = {
  label: string;
  href?: string;
  onClick?: () => void;
};

const defaultLinks: LinkItem[] = [
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Blogs", href: "/blogs" },
  { label: "Mockup Design", href: "/mockup-design" },
];

export default function Header({ links }: { links?: LinkItem[] }) {
  const { openContact } = useContact();
  const [menuOpen, setMenuOpen] = useState(false);
  const activeLinks = links ?? defaultLinks;

  const closeMenu = () => setMenuOpen(false);
  const toggleMenu = () => setMenuOpen((prev) => !prev);
  const handleContact = () => {
    closeMenu();
    openContact();
  };

  useEffect(() => {
    if (!menuOpen) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header className="header">
      <div className="logoBlock" style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "14px", fontWeight: 500, letterSpacing: "2px", color: "white" }}>
        SOMBATH.IO
      </div>

      <nav className="hidden md:flex items-center gap-6">
        {activeLinks.map((link) =>
          link.onClick ? (
            <button
              key={link.label}
              type="button"
              onClick={link.onClick}
              className="link-item"
            >
              <span>{link.label}</span>
              <svg width="4" height="4" viewBox="0 0 4 4" fill="none">
                <path d="M4 0H0L4 4V0Z" fill="white" />
              </svg>
            </button>
          ) : (
            <a
              key={link.href}
              href={link.href}
              className="link-item"
              {...(link.href?.startsWith("http")
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
            >
              <span>{link.label}</span>
              <svg width="4" height="4" viewBox="0 0 4 4" fill="none">
                <path d="M4 0H0L4 4V0Z" fill="white" />
              </svg>
            </a>
          )
        )}
      </nav>

      <button
        type="button"
        onClick={toggleMenu}
        aria-label="Toggle menu"
        aria-expanded={menuOpen}
        className="menu-toggle md:hidden relative z-10"
      >
        <span className={`menu-bar ${menuOpen ? "open" : ""}`} />
        <span className={`menu-bar ${menuOpen ? "open" : ""}`} />
        <span className={`menu-bar ${menuOpen ? "open" : ""}`} />
      </button>

      <button
        type="button"
        className={`nav-backdrop ${menuOpen ? "open" : ""}`}
        onClick={closeMenu}
        aria-label="Close menu"
      />

      <div className={`mobile-nav ${menuOpen ? "open" : ""}`}>
        <nav className="flex flex-col gap-4" onClick={closeMenu}>
          {activeLinks.map((link) =>
            link.onClick ? (
              <button
                key={link.label}
                type="button"
                onClick={() => {
                  closeMenu();
                  link.onClick?.();
                }}
                className="link-item self-start"
              >
                <span>{link.label}</span>
                <svg width="4" height="4" viewBox="0 0 4 4" fill="none">
                  <path d="M4 0H0L4 4V0Z" fill="white" />
                </svg>
              </button>
            ) : (
              <a
                key={link.href}
                href={link.href}
                className="link-item"
                {...(link.href?.startsWith("http")
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
              >
                <span>{link.label}</span>
                <svg width="4" height="4" viewBox="0 0 4 4" fill="none">
                  <path d="M4 0H0L4 4V0Z" fill="white" />
                </svg>
              </a>
            )
          )}
          {!links && (
            <button type="button" onClick={handleContact} className="link-item self-start">
              <span>Contact</span>
              <svg width="4" height="4" viewBox="0 0 4 4" fill="none">
                <path d="M4 0H0L4 4V0Z" fill="white" />
              </svg>
            </button>
          )}
        </nav>
      </div>
    </header>
  );
}
