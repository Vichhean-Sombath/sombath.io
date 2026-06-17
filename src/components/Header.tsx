"use client";

import { useState, useEffect } from "react";
import { useContact } from "./ContactContext";

const links = [
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Blogs", href: "/blogs" },
  { label: "Mockup Design", href: "/mockup-design" },
];

export default function Header() {
  const { openContact } = useContact();
  const [menuOpen, setMenuOpen] = useState(false);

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
      <div className="logoBlock">
        <svg viewBox="0 0 168 14" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ height: "14px", width: "auto", maxWidth: "100%" }}>
          <text x="0" y="12" fill="white" fontFamily="JetBrains Mono, monospace" fontSize="12" fontWeight="500" letterSpacing="2">VICHHEAN SOMBATH</text>
        </svg>
      </div>

      <nav className="hidden md:flex items-center gap-6">
        {links.map((link) => (
          <a key={link.href} href={link.href} className="link-item">
            <span>{link.label}</span>
            <svg width="4" height="4" viewBox="0 0 4 4" fill="none">
              <path d="M4 0H0L4 4V0Z" fill="white" />
            </svg>
          </a>
        ))}
        <button type="button" onClick={openContact} className="link-item">
          <span>Contact</span>
          <svg width="4" height="4" viewBox="0 0 4 4" fill="none">
            <path d="M4 0H0L4 4V0Z" fill="white" />
          </svg>
        </button>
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
          {links.map((link) => (
            <a key={link.href} href={link.href} className="link-item">
              <span>{link.label}</span>
              <svg width="4" height="4" viewBox="0 0 4 4" fill="none">
                <path d="M4 0H0L4 4V0Z" fill="white" />
              </svg>
            </a>
          ))}
          <button type="button" onClick={handleContact} className="link-item self-start">
            <span>Contact</span>
            <svg width="4" height="4" viewBox="0 0 4 4" fill="none">
              <path d="M4 0H0L4 4V0Z" fill="white" />
            </svg>
          </button>
        </nav>
      </div>
    </header>
  );
}
