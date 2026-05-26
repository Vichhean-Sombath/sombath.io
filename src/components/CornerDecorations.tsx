"use client";

export default function CornerDecorations() {
  const Corner = ({ className }: { className: string }) => (
    <svg
      width="5"
      height="5"
      viewBox="0 0 5 5"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`corner-decoration ${className}`}
    >
      <path d="M3 2H5V3H3V5H2V3H0V2H2V0H3V2Z" fill="#D9D9D9" />
    </svg>
  );

  return (
    <>
      <Corner className="corner-tl" />
      <Corner className="corner-tr" />
      <Corner className="corner-bl" />
      <Corner className="corner-br" />
    </>
  );
}
