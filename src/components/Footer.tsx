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
            I&nbsp;turn complex problems into&nbsp;elegant solutions
          </p>
        </div>

        <div className="fin" style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <div className="fin-card">
            <div className="fin-text">
              <span className="fin-title">COMMITS</span>
              <span className="changePrice">
                <span className="fin-price">1,247</span>
                <span className="fin-change up">
                  <svg width="8" height="12" viewBox="0 0 8 12" fill="none">
                    <path d="M6 8H2L4 5.5L6 8Z" fill="#65A049" />
                  </svg>
                  12%
                </span>
              </span>
            </div>
          </div>
          <span className="divider" />
          <div className="fin-card">
            <div className="fin-text">
              <span className="fin-title">STARS</span>
              <span className="changePrice">
                <span className="fin-price">342</span>
                <span className="fin-change up">
                  <svg width="8" height="12" viewBox="0 0 8 12" fill="none">
                    <path d="M6 8H2L4 5.5L6 8Z" fill="#65A049" />
                  </svg>
                  8%
                </span>
              </span>
            </div>
          </div>
          <span className="divider" />
          <div className="fin-card">
            <div className="fin-text">
              <span className="fin-title">PRS</span>
              <span className="changePrice">
                <span className="fin-price">56</span>
                <span className="fin-change down">
                  <svg width="8" height="12" viewBox="0 0 8 12" fill="none">
                    <path d="M6 5.5H2L4 8L6 5.5Z" fill="currentColor" />
                  </svg>
                  3%
                </span>
              </span>
            </div>
          </div>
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
