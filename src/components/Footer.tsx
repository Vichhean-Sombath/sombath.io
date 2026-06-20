"use client";

export default function Footer() {
  return (
    <footer className="footer">
      <div style={{ display: "flex", alignItems: "flex-end", gap: "24px" }}>
        <div className="quote" style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <img src="/logo.svg" alt="" style={{ width: "40px", height: "40px", display: "block" }} />
          <p className="small" style={{ fontSize: "12px", color: "rgba(255,255,255,0.5)", maxWidth: "200px", lineHeight: 1.5 }}>
            © 2026<br />Sombath.io
          </p>
        </div>

      </div>

      <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "11px", color: "rgba(255,255,255,0.5)", letterSpacing: "1px" }}>
        Built with TypeScript & Next.js
      </div>
    </footer>
  );
}
