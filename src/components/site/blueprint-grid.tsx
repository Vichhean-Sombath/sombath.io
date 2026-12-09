import { cn } from "@/lib/utils"

/**
 * Continuous architectural grid: vertical guides at every column boundary —
 * 4 columns on mobile, 8 on tablet, 12 on desktop (design brief §2).
 * Rendered once, behind all content, inside the page shell.
 */
export function BlueprintGrid({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 z-0 grid grid-cols-4 md:grid-cols-8 lg:grid-cols-12",
        className
      )}
    >
      {Array.from({ length: 12 }, (_, i) => (
        <div
          key={i}
          className={cn(
            "border-l border-grid",
            i === 0 && "border-l-0",
            i >= 8 ? "hidden lg:block" : i >= 4 ? "hidden md:block" : null
          )}
        />
      ))}
    </div>
  )
}
