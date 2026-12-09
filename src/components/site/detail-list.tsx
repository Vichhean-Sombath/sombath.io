import { cn } from "@/lib/utils"

/**
 * Bulleted detail list used inside the expandable timeline entries
 * (experience achievements, education highlights). Dots instead of dashes.
 */
export function DetailList({
  items,
  className,
}: {
  items: string[]
  className?: string
}) {
  return (
    <ul className={cn("flex max-w-2xl flex-col gap-2", className)}>
      {items.map((item) => (
        <li
          key={item}
          className="flex gap-3 text-sm leading-relaxed text-muted-foreground"
        >
          <span
            aria-hidden="true"
            className="mt-2 size-1 shrink-0 rounded-full bg-dim"
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}
