"use client";

import { useContact } from "./ContactContext";

export default function Header() {
  const { openContact } = useContact();

  return (
    <header className="header">
      <div className="logoBlock">
        <svg width="94" height="14" viewBox="0 0 94 14" fill="none" xmlns="http://www.w3.org/2000/svg">
          <text x="0" y="12" fill="white" fontFamily="JetBrains Mono, monospace" fontSize="12" fontWeight="500" letterSpacing="2">SOMBATH</text>
        </svg>
      </div>
      <nav className="flex items-center gap-6">
        <a href="#projects" className="link-item">
          <span>Projects</span>
          <svg width="4" height="4" viewBox="0 0 4 4" fill="none">
            <path d="M4 0H0L4 4V0Z" fill="white" />
          </svg>
        </a>
        <a href="#about" className="link-item">
          <span>About</span>
          <svg width="4" height="4" viewBox="0 0 4 4" fill="none">
            <path d="M4 0H0L4 4V0Z" fill="white" />
          </svg>
        </a>
        <button type="button" onClick={openContact} className="link-item">
          <span>Contact</span>
          <svg width="4" height="4" viewBox="0 0 4 4" fill="none">
            <path d="M4 0H0L4 4V0Z" fill="white" />
          </svg>
        </button>
      </nav>
    </header>
  );
}
