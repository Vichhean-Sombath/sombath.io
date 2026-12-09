/**
 * Professional experience. The current role follows the design brief; the
 * ACLEDA entry is copied from the live site's journey
 * (https://www.rezio.tech/, harvested 2026-12-07).
 */

export type Experience = {
  position: string
  company: string
  logo: string | null
  logoBackground: string | null
  period: string
  current?: boolean
  summary: string
  achievements: string[]
  tech: string[]
}

export const experience: Experience[] = [
  {
    position: "Platform Engineer",
    company: "Cubis | On Site",
    logo: "/logos/cubis.png",
    logoBackground: "#0078F0",
    period: "Dec 2026 - Present",
    current: true,
    summary:
      "Developing the operator console for an internal AI gateway: the single place teams create keys, connect model providers, route traffic and watch what it costs.",
    achievements: [
      "Designed the console's end-to-end flow workspace, API keys, provider connections, routing rules and per-key budgets before writing the UI.",
      "Developing the interface on TanStack Start and shadcn over a Rust/Bun gateway: key issuance, route ordering with fallback, and live usage, spend and latency views.",
    ],
    tech: [
      "Rust",
      "Bun",
      "Python",
      "TanStack",
      "PostgreSQL",
      "Docker",
      "Shadcn",
      "Knip",
    ],
  },
  {
    position: "Full-Stack Software Development / Team Lead",
    company: "ACLEDA University of Business | Hybrid",
    logo: "/logos/aub.png",
    logoBackground: "#002850",
    period: "Feb 2026 - Nov 2026",
    summary:
      "Full-stack web development intern who built applications with ASP.NET Core MVC and stepped up as Team Lead in April, overseeing both the codebase and the team.",
    achievements: [
      "Led end-to-end web application development using ASP.NET Core MVC, from architecture to deployment.",
      "Implemented business logic and designed database architecture for dynamic web applications, using structured controllers, models, and Razor views.",
    ],
    tech: ["ASP .Net Core MVC", "jQuery", "SQL Server"],
  },
]
