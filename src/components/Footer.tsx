"use client";

export default function Footer() {
  return (
    <footer className="footer flex-col sm:flex-row items-start sm:items-end gap-4 sm:gap-0">
      <div className="flex items-center gap-3">
        <img src="/logo.svg" alt="" className="block" style={{ width: "40px", height: "40px" }} />
        <p className="small" style={{ fontSize: "12px", color: "rgba(255,255,255,0.5)", lineHeight: 1.5 }}>
          © 2026<br />Sombath.io
        </p>
      </div>

      <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "11px", color: "rgba(255,255,255,0.5)", letterSpacing: "1px" }}>
        Built with TypeScript & Next.js
      </div>
    </footer>
  );
}
