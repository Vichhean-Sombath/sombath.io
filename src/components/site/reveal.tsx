import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"

/**
 * Scroll-based reveal. Content is visible by default (SSR/no-JS safe);
 * hiding only starts client-side and is fully skipped when the user
 * prefers reduced motion.
 */
export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode
  className?: string
  delay?: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [enabled, setEnabled] = useState(false)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(true)
      return
    }
    setEnabled(true)
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setShown(true)
            observer.disconnect()
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px" }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
      className={cn(
        "transition-[opacity,translate] duration-500 ease-out",
        enabled && !shown && "translate-y-3 opacity-0",
        shown && "translate-y-0 opacity-100",
        className
      )}
    >
      {children}
    </div>
  )
}
