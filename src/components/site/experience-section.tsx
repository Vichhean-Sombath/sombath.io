import { cn } from "cn"
import { experience } from "@/content/experience"
import { Badge } from "@/components/ui/badge"
import { BadgeRow } from "./badge-row"
import { DetailList } from "./detail-list"
import { ExpandableEntry } from "./expandable-entry"
import { Reveal } from "./reveal"
import { SectionPanel } from "./section-panel"

/** Section 05 — Professional Experience (technical timeline). */
export function ExperienceSection() {
  return (
    <SectionPanel id="experience" title="Experience">
      <div className="relative before:absolute before:top-2 before:bottom-2 before:left-[5px] before:w-px before:bg-border">
        {experience.map((job, jobIndex) => (
          <Reveal
            key={`${job.position}-${jobIndex}`}
            delay={jobIndex * 80}
            className="relative pb-12 pl-8 last:pb-0"
          >
            <span
              aria-hidden="true"
              className={cn(
                "absolute top-1.5 left-0 size-[11px] rounded-full border",
                job.current
                  ? "border-foreground bg-foreground"
                  : "border-border bg-background"
              )}
            />
            <ExpandableEntry
              id={`experience-${jobIndex}`}
              title={job.position}
              subtitle={job.company}
              period={job.period}
              logo={job.logo}
              logoBackground={job.logoBackground}
              badge={
                job.current ? (
                  <Badge variant="outline" className="h-auto py-1">
                    <span className="label-mono-xs">Current</span>
                  </Badge>
                ) : undefined
              }
            >
              <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
                {job.summary}
              </p>
              <DetailList items={job.achievements} className="mt-3" />
              <BadgeRow label="Stack" items={job.tech} className="mt-4" />
            </ExpandableEntry>
          </Reveal>
        ))}
      </div>
    </SectionPanel>
  )
}
