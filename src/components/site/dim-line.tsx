import { cn } from "@/lib/utils"

/**
 * Dimension line — thin rule with end ticks and an optional measurement
 * label, used as a technical annotation around the hero.
 */
export function DimLine({
  label,
  className,
}: {
  label?: string
  className?: string
}) {
  return (
    <div
      aria-hidden="true"
      className={cn("flex items-center gap-2", className)}
    >
      <div className="dim-rule w-full" />
      {label ? <span className="label-mono-xs shrink-0">{label}</span> : null}
    </div>
  )
}
