import type { Metadata } from "next";
import Link from "next/link";
import MotionText from "@/components/MotionText";
import CornerDecorations from "@/components/CornerDecorations";

interface PageProps {
  searchParams: { project?: string | string[] };
}

function getProjectName(searchParams: PageProps["searchParams"]) {
  const raw = searchParams.project;
  if (typeof raw === "string" && raw.trim()) return raw.trim();
  return "This project";
}

export function generateMetadata({ searchParams }: PageProps): Metadata {
  const name = getProjectName(searchParams);
  return {
    title: `${name} — In Progress | Sombath`,
    description: `${name} is currently under construction.`,
  };
}

export default function OnProgressPage({ searchParams }: PageProps) {
  const projectName = getProjectName(searchParams);

  return (
    <div
      className="section"
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "120px 24px",
      }}
    >
      <div className="container" style={{ textAlign: "center", maxWidth: "720px" }}>
        <MotionText as="h1" className="text-2xl md:text-5xl font-normal mb-6">
          {projectName}
        </MotionText>

        <MotionText
          as="p"
          className="text-sm md:text-lg text-text-secondary leading-relaxed mb-8"
          delay={150}
        >
          {projectName} is currently on progress. This page will be updated with the full case
          study, live demo, and project details once it is ready.
        </MotionText>

        <MotionText delay={300}>
          <div
            className="relative"
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "24px 48px",
              border: "1px solid rgba(255,255,255,0.2)",
              background: "rgba(255,255,255,0.05)",
            }}
          >
            <CornerDecorations />
            <span
              className="font-mono uppercase"
              style={{
                fontSize: "clamp(1.25rem, 4vw, 2rem)",
                letterSpacing: "0.15em",
                color: "#fff",
              }}
            >
              On Progress
            </span>
          </div>
        </MotionText>

        <MotionText delay={450}>
          <Link
            href="/"
            className="btn-corners relative"
            style={{ marginTop: "48px", display: "inline-block" }}
          >
            <CornerDecorations />
            <span style={{ fontSize: "11px" }}>Back home</span>
          </Link>
        </MotionText>
      </div>
    </div>
  );
}
