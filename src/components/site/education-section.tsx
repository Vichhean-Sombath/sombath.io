import { education } from "@/content/education"
import { BadgeRow } from "./badge-row"
import { DetailList } from "./detail-list"
import { ExpandableEntry } from "./expandable-entry"
import { Reveal } from "./reveal"
import { SectionPanel } from "./section-panel"

/** Section 07 — Education (timeline; each row is title + degree line). */
export function EducationSection() {
  return (
    <SectionPanel id="education" title="Education">
      <div className="relative before:absolute before:top-2 before:bottom-2 before:left-[5px] before:w-px before:bg-border">
        {education.map((entry, entryIndex) => (
          <Reveal
            key={entry.institution}
            delay={entryIndex * 80}
            className="relative pb-12 pl-8 last:pb-0"
          >
            <span
              aria-hidden="true"
              className="absolute top-1.5 left-0 size-[11px] rounded-full border border-border bg-background"
            />
            <ExpandableEntry
              id={`education-${entryIndex}`}
              title={entry.institution}
              subtitle={[entry.field, entry.qualification]
                .filter(Boolean)
                .join(" | ")}
              period={entry.period}
              logo={entry.logo}
              logoBackground={entry.logoBackground}
            >
              <DetailList items={entry.details} />
              {entry.stack.length > 0 || entry.skills.length > 0 ? (
                <div className="mt-4 flex flex-col gap-2.5">
                  <BadgeRow label="Stack" items={entry.stack} />
                  <BadgeRow label="Skills" items={entry.skills} />
                </div>
              ) : null}
            </ExpandableEntry>
          </Reveal>
        ))}
      </div>
    </SectionPanel>
  )
}
