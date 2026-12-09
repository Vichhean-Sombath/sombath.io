import { useState } from "react"
import {
  IconArrowUpRight,
  IconDownload,
  IconMenu2,
  IconX,
} from "@tabler/icons-react"
import { cn } from "cn"
import { site } from "@/content/site"
import { useActiveSection } from "@/hooks/use-active-section"
import { Button } from "@/components/ui/button"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer"

export const NAV_ITEMS = [
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
]

export function SiteHeader() {
  const active = useActiveSection(NAV_ITEMS.map((item) => item.id))
  const [menuOpen, setMenuOpen] = useState(false)
  const initials = site.name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase()

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-sm">
      <div className="sheet-column flex h-14 items-center justify-between gap-4 px-4 md:px-6">
        <a href="#profile" className="group flex items-center gap-3">
          <span
            aria-hidden="true"
            className="flex size-8 items-center justify-center border border-border font-heading text-sm font-medium transition-colors group-hover:border-foreground"
          >
            {initials}
          </span>
          <span className="label-mono-xs hidden transition-colors group-hover:text-foreground sm:block">
            {site.name}
          </span>
        </a>

        <nav
          aria-label="Sections"
          className="hidden items-center gap-0.5 md:flex"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              aria-current={active === item.id ? "true" : undefined}
              className={cn(
                "border-b border-transparent px-2 py-1 font-mono text-[11px] tracking-[0.14em] uppercase transition-colors",
                active === item.id
                  ? "border-border text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" render={<a href={site.resume} />}>
            <IconDownload data-icon="inline-start" />
            Resume
          </Button>

          <Drawer
            open={menuOpen}
            onOpenChange={setMenuOpen}
            swipeDirection="right"
          >
            <DrawerTrigger
              render={
                <Button
                  variant="outline"
                  size="icon-sm"
                  aria-label="Open navigation menu"
                  className="md:hidden"
                />
              }
            >
              <IconMenu2 />
            </DrawerTrigger>
            <DrawerContent className="border-border bg-popover [--drawer-content-width:18rem]">
              <DrawerHeader className="border-b border-grid">
                <DrawerTitle className="label-mono">Navigation</DrawerTitle>
                <DrawerClose
                  render={
                    <Button
                      variant="ghost"
                      size="icon-sm"
                      aria-label="Close menu"
                      className="absolute top-3 right-3"
                    />
                  }
                >
                  <IconX />
                </DrawerClose>
              </DrawerHeader>
              <nav aria-label="Sections" className="flex flex-col p-4">
                {NAV_ITEMS.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => setMenuOpen(false)}
                    className={cn(
                      "flex items-baseline border-b border-grid py-3 font-mono text-sm tracking-widest uppercase transition-colors last:border-b-0",
                      active === item.id
                        ? "text-foreground"
                        : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
              <div className="mt-auto flex items-center justify-between gap-2 border-t border-grid p-4">
                <a
                  href={`mailto:${site.email}`}
                  className="label-mono-xs transition-colors hover:text-foreground"
                >
                  {site.email}
                </a>
                <a
                  href={site.resume}
                  className="label-mono-xs flex items-center gap-1 transition-colors hover:text-foreground"
                >
                  Resume
                  <IconArrowUpRight aria-hidden="true" className="size-3" />
                </a>
              </div>
            </DrawerContent>
          </Drawer>
        </div>
      </div>
    </header>
  )
}
