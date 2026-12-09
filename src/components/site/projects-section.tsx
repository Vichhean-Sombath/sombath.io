import { IconArrowUpRight } from "@tabler/icons-react"
import { projects } from "@/content/projects"
import { Badge } from "@/components/ui/badge"
import { Reveal } from "./reveal"
import { SectionPanel } from "./section-panel"
import { GatewayConsole } from "./gateway-console"
import { ProjectPreview } from "./project-preview"

function ExtLink({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="group flex items-center gap-1 font-mono text-[11px] tracking-[0.14em] text-muted-foreground uppercase transition-colors hover:text-foreground"
    >
      {label}
      <IconArrowUpRight
        aria-hidden="true"
        className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      />
    </a>
  )
}

/** Section 06 — Projects: one featured console (with its UX flow) + a row. */
export function ProjectsSection() {
  const featured = projects.find((project) => (project.flow?.length ?? 0) > 0)
  const rest = projects.filter((project) => project !== featured)

  return (
    <SectionPanel id="projects" title="Projects">
      {featured ? (
        <Reveal className="border border-grid bg-background">
          <div className="p-5 md:p-6">
            <div className="flex items-baseline justify-between gap-2">
              <p className="label-mono text-muted-foreground">
                {featured.number} / {featured.category}
              </p>
              <p className="label-mono-xs">{featured.year}</p>
            </div>

            <h3 className="mt-4 font-heading text-xl font-medium tracking-tight md:text-2xl">
              {featured.title}
            </h3>

            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">
              {featured.description}
            </p>

            <div className="mt-6 md:mt-8">
              <GatewayConsole />
            </div>

            <p className="label-mono mt-6 text-dim">User experience flow</p>
            <div className="mt-3 grid grid-cols-1 gap-px border border-grid bg-grid sm:grid-cols-2 lg:grid-cols-4">
              {(featured.flow ?? []).map((step, stepIndex) => (
                <div key={step} className="bg-background p-4">
                  <p className="label-mono-xs text-dim">
                    {String(stepIndex + 1).padStart(2, "0")}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {step}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {featured.tech.map((tech) => (
                <Badge key={tech} variant="tech">
                  {tech}
                </Badge>
              ))}
            </div>
          </div>
        </Reveal>
      ) : null}

      <div className="mt-6 grid grid-cols-1 border-t border-l border-grid md:mt-8 md:grid-cols-3">
        {rest.map((project, projectIndex) => (
          <Reveal
            key={project.number}
            delay={projectIndex * 80}
            className="flex h-full flex-col border-r border-b border-grid bg-background p-5 md:p-6"
          >
            <div className="mb-5 aspect-[16/9] w-full">
              <ProjectPreview variant={project.preview ?? "web"} />
            </div>

            <div className="flex items-baseline justify-between gap-3">
              <h3 className="font-heading text-xl font-medium tracking-tight">
                {project.title}
              </h3>
              <p className="label-mono-xs shrink-0">{project.year}</p>
            </div>

            <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
              {project.description}
            </p>

            <div className="mt-4 flex flex-wrap gap-1.5 pb-5">
              {project.tech.map((tech) => (
                <Badge key={tech} variant="tech">
                  {tech}
                </Badge>
              ))}
            </div>

            <div className="mt-auto flex flex-wrap gap-4 border-t border-grid pt-4">
              {project.repo ? (
                <ExtLink href={project.repo} label="Repository" />
              ) : null}
              {project.demo ? (
                <ExtLink href={project.demo} label="Live demo" />
              ) : null}
              {!project.demo ? (
                <span
                  className="flex items-center font-mono text-[11px] tracking-[0.14em] text-dim uppercase"
                  aria-hidden="true"
                >
                  DEMO — N/A
                </span>
              ) : null}
            </div>
          </Reveal>
        ))}
      </div>
    </SectionPanel>
  )
}
