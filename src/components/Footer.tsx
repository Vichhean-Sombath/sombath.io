"use client";

export default function Footer() {
  return (
    <footer className="footer">
      <div style={{ display: "flex", alignItems: "flex-end", gap: "24px" }}>
        <div className="quote" style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <div
            style={{
              width: "40px",
              height: "40px",
              borderRadius: "50%",
              background: "rgba(255,255,255,0.1)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "14px",
              color: "white",
              fontWeight: 700,
            }}
          >
            S
          </div>
          <p className="small" style={{ fontSize: "12px", color: "rgba(255,255,255,0.5)", maxWidth: "200px", lineHeight: 1.5 }}>
            Vichhean&nbsp;Sombath&nbsp;<br></br>Built with TypeScript & Next.js
          </p>
        </div>

      </div>

      <div className="scrollDown">
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
          <rect x="5" y="3.5" width="10" height="15" rx="3.5" stroke="white" />
          <rect x="9.5" y="6" width="1" height="4" rx="0.5" fill="white" />
        </svg>
        <span>Scroll down</span>
      </div>
    </footer>
  );
}
