import { cn } from "cn"
import { about } from "@/content/site"
import { Reveal } from "./reveal"
import { SectionPanel } from "./section-panel"

function Block({
  label,
  children,
  className,
}: {
  label: string
  children: React.ReactNode
  className?: string
}) {
  return (
    <div className={cn("bg-background p-5 md:p-6", className)}>
      <p className="label-mono text-muted-foreground">{label}</p>
      <div className="mt-4 text-sm leading-relaxed text-muted-foreground">
        {children}
      </div>
    </div>
  )
}

function ListBlock({ label, items }: { label: string; items: string[] }) {
  return (
    <Block label={label}>
      <ul className="flex flex-col gap-2">
        {items.map((item) => (
          <li key={item} className="flex gap-2">
            <span aria-hidden="true" className="text-dim">
              —
            </span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </Block>
  )
}

/** Section 02 — Self Information (About). */
export function AboutSection() {
  return (
    <SectionPanel id="about" title="About">
      <Reveal className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4 lg:border-r lg:border-grid lg:pr-10">
          <p className="label-mono text-muted-foreground">Biography</p>
          {about.biography.map((paragraph) => (
            <p
              key={paragraph.slice(0, 24)}
              className="mt-4 text-sm leading-relaxed text-muted-foreground"
            >
              {paragraph}
            </p>
          ))}
        </div>
        <div className="grid grid-cols-1 gap-px border border-grid bg-grid sm:grid-cols-2 lg:col-span-8">
          <Block label="Background">{about.background}</Block>
          <ListBlock label="Engineering interests" items={about.interests} />
          <ListBlock label="Currently learning" items={about.learning} />
          <Block label="Philosophy">{about.philosophy}</Block>
        </div>
      </Reveal>
    </SectionPanel>
  )
}
