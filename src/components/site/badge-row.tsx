import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

/**
 * Labelled badge line: the label keeps its column, badges wrap beside it.
 * A plain `flex flex-wrap` would leave the label alone on its own line as
 * soon as the badges overflow.
 */
export function BadgeRow({
  label,
  items,
  className,
}: {
  label: string
  items: string[]
  className?: string
}) {
  if (items.length === 0) return null
  return (
    <div className={cn("flex items-start gap-3", className)}>
      <span className="label-mono-xs w-12 shrink-0 pt-[0.3rem] text-dim">
        {label}
      </span>
      <div className="flex min-w-0 flex-1 flex-wrap gap-1.5">
        {items.map((item) => (
          <Badge key={item} variant="tech">
            {item}
          </Badge>
        ))}
      </div>
    </div>
  )
}
