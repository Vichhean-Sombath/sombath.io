import { createFileRoute } from "@tanstack/react-router"
import { about, site } from "@/content/site"
import { getContributions } from "@/lib/contributions"
import { ContributionsSection } from "@/components/site/contributions-section"
import { EducationSection } from "@/components/site/education-section"
import { ExperienceSection } from "@/components/site/experience-section"
import { Hero } from "@/components/site/hero"
import { LinePulse } from "@/components/site/line-pulse"
import { ProjectsSection } from "@/components/site/projects-section"
import { SiteFooter } from "@/components/site/site-footer"
import { SiteHeader } from "@/components/site/site-header"

export const Route = createFileRoute("/")({
  loader: () => getContributions(site.githubUsername),
  head: () => ({
    meta: [
      {
        title: `${site.name} — ${site.position}`,
      },
      {
        name: "description",
        content: about.biography[0],
      },
    ],
  }),
  component: HomePage,
})

function HomePage() {
  const contributions = Route.useLoaderData()

  return (
    <div className="relative mx-auto w-full max-w-[2400px]">
      <LinePulse />
      <SiteHeader />
      <main>
        <Hero />
        <ExperienceSection />
        <EducationSection />
        <ProjectsSection />
        <ContributionsSection data={contributions} />
      </main>
      <SiteFooter />
    </div>
  )
}
