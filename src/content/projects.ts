/**
 * Featured projects — copied from the live site's "Selected Projects"
 * (https://www.rezio.tech/, harvested 2026-12-07). Years are aligned to the
 * site's study-journey timeline; adjust any that are off.
 */

export type Project = {
  number: string
  category: string
  year: string
  title: string
  description: string
  tech: string[]
  repo: string | null
  demo: string | null
  /** When present the project renders as a wide featured card with its UX flow. */
  flow?: string[]
  /** Which mock UI thumbnail the card shows. */
  preview?: "mobile" | "web" | "document"
}

export const projects: Project[] = [
  {
    number: "P.02",
    category: "MOBILE APPLICATION",
    year: "2026",
    title: "RIKSA",
    description:
      "Riksa is a bilingual (Khmer and English) learning platform that helps Cambodian Grade 12 students prepare for the Bac II exam, with STEM roadmaps, interactive lessons, and practice exercises.",
    tech: ["Spring Boot", "Flutter", "PostgreSQL", "AI"],
    repo: null,
    demo: null,
    preview: "mobile",
  },
  {
    number: "P.03",
    category: "WEB APPLICATION",
    year: "2026",
    title: "StemC!oud",
    description:
      "StemC!oud is a Khmer-first study companion for Cambodian Grade 12 students preparing for the Bac II exam. It brings together subject-based lessons, practice questions, study resources, and a guided tutor experience to help students learn at their own pace. The project currently includes Mathematics and Biology learning content, with demo experiences for mock exams and progress tracking; some features, including live tutoring and saved progress, are not yet connected.",
    tech: ["Next.js", "TypeScript", "AI"],
    repo: null,
    demo: "https://stemcloud.me",
    preview: "web",
  },
  {
    number: "P.04",
    category: "MOBILE APPLICATION",
    year: "2026",
    title: "Jakhok",
    description:
      "Jakhok is a Khmer-first document scanner and OCR platform that converts photos, scanned PDFs, and document files into editable text. Its cross-platform Flutter app connects to a FastAPI service powered by a fine-tuned PaddleOCR-VL LoRA model, offering intelligent text-region detection, Khmer and English recognition, mathematical expression support, local document history, and multiple export formats. The project also includes a web studio for streaming OCR and comparing the fine-tuned model with the base model; AI chat is currently a demo experience.",
    tech: ["Flutter", "FastAPI", "AI"],
    repo: null,
    demo: null,
    preview: "document",
  },
]
