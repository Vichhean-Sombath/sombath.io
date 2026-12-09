import { cn } from "@/lib/utils"

type SectionPanelProps = {
  id: string
  /** Visible heading */
  title: string
  children: React.ReactNode
  className?: string
}

/**
 * Section wrapper: heading + content inside a bordered rectangle, centered
 * in the sheet column. The rectangle is the section boundary — there is no
 * background grid (user direction, 2026-12-07).
 */
export function SectionPanel({
  id,
  title,
  children,
  className,
}: SectionPanelProps) {
  const headingClass =
    "font-heading text-2xl font-medium tracking-tight text-balance md:text-3xl"

  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={cn("relative z-10 scroll-mt-16 py-4 md:py-7", className)}
    >
      <div className="sheet-column">
        <div className="sheet-rect px-4 py-8 md:px-8 md:py-12">
          <h2 id={`${id}-heading`} className={headingClass}>
            {title}
          </h2>
          <div className="mt-8 md:mt-12">{children}</div>
        </div>
      </div>
    </section>
  )
}
