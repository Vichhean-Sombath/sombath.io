import { cn } from "@/lib/utils"

export type PreviewVariant = "mobile" | "web" | "document"

function Bar({ width, className }: { width: string; className?: string }) {
  return (
    <span
      className={cn(
        "block h-1.5 rounded-[1px] bg-muted-foreground/25",
        className
      )}
      style={{ width }}
    />
  )
}

function MobilePreview() {
  return (
    <div className="flex h-full items-center justify-center p-4">
      <div className="flex h-full w-[92px] flex-col rounded-[10px] border border-border bg-card p-2">
        <span className="mx-auto h-1 w-6 rounded-full bg-border" />
        <span className="mt-2 block h-2 w-3/4 rounded-[1px] bg-foreground/35" />
        <span className="mt-2 flex flex-col gap-1.5">
          <Bar width="88%" />
          <Bar width="64%" />
          <Bar width="76%" />
        </span>
        <span className="mt-auto flex flex-col gap-1.5">
          <span className="h-1.5 w-full rounded-full bg-border">
            <span className="block h-1.5 w-2/3 rounded-full bg-foreground/50" />
          </span>
          <Bar width="46%" />
        </span>
      </div>
    </div>
  )
}

function WebPreview() {
  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-1 border-b border-grid px-2 py-1.5">
        <span className="size-[5px] rounded-full bg-dim/70" />
        <span className="size-[5px] rounded-full bg-dim/50" />
        <span className="size-[5px] rounded-full bg-dim/30" />
        <span className="ml-2 h-2 flex-1 rounded-[1px] bg-border" />
      </div>
      <div className="flex flex-1">
        <div className="flex w-12 flex-col gap-1.5 border-r border-grid p-2">
          <Bar width="100%" className="bg-foreground/30" />
          <Bar width="80%" />
          <Bar width="90%" />
          <Bar width="70%" />
        </div>
        <div className="grid flex-1 grid-cols-2 gap-1.5 p-2">
          <span className="rounded-[1px] border border-grid bg-muted/50" />
          <span className="rounded-[1px] border border-grid bg-muted/50" />
          <span className="rounded-[1px] border border-grid bg-muted/50" />
          <span className="rounded-[1px] border border-grid bg-muted/50" />
        </div>
      </div>
    </div>
  )
}

function DocumentPreview() {
  return (
    <div className="flex h-full items-center justify-center p-4">
      <div className="relative flex h-full w-[124px] flex-col gap-1.5 border border-border bg-card p-2.5">
        <Bar width="72%" className="bg-foreground/30" />
        <Bar width="94%" />
        <Bar width="86%" />
        <Bar width="90%" />
        <div className="absolute inset-x-0 top-1/2 h-4 border-y border-foreground/40 bg-foreground/[0.06]" />
        <span className="absolute right-1.5 bottom-1.5 font-mono text-[7px] tracking-[0.16em] text-dim">
          OCR
        </span>
      </div>
    </div>
  )
}

/** Monochrome UI preview used as a thumbnail on each project card. */
export function ProjectPreview({
  variant,
  className,
}: {
  variant: PreviewVariant
  className?: string
}) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "h-full w-full overflow-hidden border border-grid bg-muted/30",
        className
      )}
    >
      {variant === "mobile" ? (
        <MobilePreview />
      ) : variant === "document" ? (
        <DocumentPreview />
      ) : (
        <WebPreview />
      )}
    </div>
  )
}
