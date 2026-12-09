import { useState } from "react"
import { IconChevronDown, IconChevronUp } from "@tabler/icons-react"
import { cn } from "@/lib/utils"

type ExpandableEntryProps = {
  /** Unique id for the collapsible region. */
  id: string
  title: string
  /** Mono caption under the title (company, qualification…). */
  subtitle?: string
  period: string
  logo: string | null
  logoBackground: string | null
  /** Optional badge rendered next to the title (e.g. "Current"). */
  badge?: React.ReactNode
  defaultOpen?: boolean
  /**
   * Panel body. Without children the entry renders as a plain row — no
   * toggle — because there is nothing to reveal.
   */
  children?: React.ReactNode
}

/**
 * One timeline entry (job or school). With a body it expands on click:
 * the + rotates into an x and the body animates open (grid 0fr → 1fr).
 * Without a body it is a static row: logo, title, subtitle, period.
 */
export function ExpandableEntry({
  id,
  title,
  subtitle,
  period,
  logo,
  logoBackground,
  badge,
  defaultOpen = false,
  children,
}: ExpandableEntryProps) {
  const [open, setOpen] = useState(defaultOpen)
  const contentId = `${id}-content`
  const expandable = Boolean(children)

  const toggle = () => {
    setOpen((value) => !value)
    // The section frame grows/shrinks: let the line network re-measure once
    // the height transition has settled.
    window.setTimeout(() => {
      window.dispatchEvent(new Event("resize"))
    }, 380)
  }

  const header = (
    <>
      <span className="flex min-w-0 items-center gap-3">
        {logo ? (
          <span
            className={cn(
              "flex size-10 shrink-0 items-center justify-center rounded-[10px] border border-border transition-[filter,opacity] duration-300",
              open ? "grayscale-0" : "opacity-90 grayscale"
            )}
            style={
              logoBackground ? { backgroundColor: logoBackground } : undefined
            }
          >
            <img
              src={logo}
              alt={`${title} logo`}
              className="size-7 object-contain"
            />
          </span>
        ) : null}
        <span className="flex min-w-0 flex-col gap-1">
          <span className="flex flex-wrap items-center gap-2">
            {title}
            {badge}
          </span>
          {subtitle ? (
            <span className="font-mono text-xs font-normal tracking-[0.14em] text-muted-foreground uppercase">
              {subtitle}
            </span>
          ) : null}
        </span>
      </span>
      <span className="ml-auto flex shrink-0 items-center gap-2.5">
        {period ? (
          <span className="font-mono text-xs font-normal text-dim">
            {period}
          </span>
        ) : null}
        {expandable ? (
          <span
            aria-hidden="true"
            className={cn(
              "flex shrink-0 flex-col items-center transition-colors duration-300",
              open
                ? "text-foreground"
                : "text-dim group-hover/entry:text-foreground"
            )}
          >
            <IconChevronUp
              className={cn(
                "size-3 transition-transform duration-300 motion-reduce:transition-none",
                open && "-translate-y-0.5"
              )}
            />
            <IconChevronDown
              className={cn(
                "-mt-1.5 size-3 transition-transform duration-300 motion-reduce:transition-none",
                open && "translate-y-0.5"
              )}
            />
          </span>
        ) : null}
      </span>
    </>
  )

  return (
    <div className="group/entry">
      <h3 className="font-heading text-lg font-medium tracking-tight">
        {expandable ? (
          <button
            type="button"
            onClick={toggle}
            aria-expanded={open}
            aria-controls={contentId}
            className="flex w-full cursor-pointer flex-wrap items-center justify-between gap-x-4 gap-y-3 text-left"
          >
            {header}
          </button>
        ) : (
          <div className="flex w-full flex-wrap items-center justify-between gap-x-4 gap-y-3">
            {header}
          </div>
        )}
      </h3>

      {expandable ? (
        <div
          id={contentId}
          inert={!open}
          className={cn(
            "grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none",
            open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
          )}
        >
          <div className="overflow-hidden">
            <div className="pt-4">{children}</div>
          </div>
        </div>
      ) : null}
    </div>
  )
}
