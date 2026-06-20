"use client";

export default function VideoBackground() {
  return (
    <div className="video-bg" style={{ pointerEvents: "none" }}>
      <video
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        style={{ pointerEvents: "none" }}
      >
        <source src="/mbg.mp4" type="video/mp4" />
      </video>
    </div>
  );
}
