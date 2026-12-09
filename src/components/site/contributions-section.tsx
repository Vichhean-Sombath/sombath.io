import { IconArrowUpRight } from "@tabler/icons-react"
import { cn } from "cn"
import { site } from "@/content/site"
import type { ContributionsData } from "@/lib/contributions"
import {
  Empty,
  EmptyDescription,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"
import { Crosshair } from "./crosshair"
import { Reveal } from "./reveal"
import { SectionPanel } from "./section-panel"

/** Intensity scale — muted grey at 5/20/40/60/80% (monochromatic heatmap). */
const LEVEL_FILL = [
  "fill-muted-foreground/5",
  "fill-muted-foreground/20",
  "fill-muted-foreground/40",
  "fill-muted-foreground/60",
  "fill-muted-foreground/80",
]

const LEVEL_BG = [
  "bg-muted-foreground/5",
  "bg-muted-foreground/20",
  "bg-muted-foreground/40",
  "bg-muted-foreground/60",
  "bg-muted-foreground/80",
]

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
]

function formatIsoDate(iso: string) {
  const date = new Date(`${iso}T00:00:00Z`)
  return `${date.getUTCDate()} ${MONTHS[date.getUTCMonth()]} ${date.getUTCFullYear()}`
}

function Legend() {
  return (
    <span className="flex items-center gap-1.5" aria-hidden="true">
      <span className="label-mono-xs">Less</span>
      {LEVEL_BG.map((level) => (
        <span key={level} className={cn("size-2.5", level)} />
      ))}
      <span className="label-mono-xs">More</span>
    </span>
  )
}

function Heatmap({ data }: { data: ContributionsData }) {
  const cell = 12
  const gap = 3
  const top = 22 // month-label row
  const pad = 8
  const columnWidth = cell + gap
  const width = pad * 2 + data.weeks.length * columnWidth
  const height = top + 7 * columnWidth - gap + pad

  // Month labels above the first week of each month.
  const labels: { x: number; text: string }[] = []
  let lastMonth = -1
  data.weeks.forEach((week, weekIndex) => {
    const first = week.days.find((day) => day !== null)
    if (!first) return
    const month = new Date(`${first.date}T00:00:00Z`).getUTCMonth()
    if (month !== lastMonth) {
      labels.push({ x: pad + weekIndex * columnWidth, text: MONTHS[month] })
      lastMonth = month
    }
  })

  return (
    <div className="mt-6 no-scrollbar scroll-fade-x overflow-x-auto">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        width={width}
        height={height}
        role="img"
        aria-label="GitHub contribution heatmap"
        className="block"
      >
        {labels.map((label) => (
          <text
            key={`${label.text}-${label.x}`}
            x={label.x}
            y={12}
            fontSize={10}
            className="fill-dim font-mono"
          >
            {label.text}
          </text>
        ))}
        {data.weeks.map((week, weekIndex) =>
          week.days.map((day, dayIndex) =>
            day ? (
              <rect
                key={day.date}
                x={pad + weekIndex * columnWidth}
                y={top + dayIndex * columnWidth}
                width={cell}
                height={cell}
                className={LEVEL_FILL[day.level]}
              >
                <title>{`${day.count} contribution${day.count === 1 ? "" : "s"} — ${day.date}`}</title>
              </rect>
            ) : null
          )
        )}
      </svg>
    </div>
  )
}

/**
 * Section 04 — GitHub Contributions. Live data from the user's public
 * calendar, fetched server-side by the route loader. Shows an explicit
 * placeholder if the source is unreachable — never fabricated statistics.
 */
export function ContributionsSection({
  data,
}: {
  data: ContributionsData | null
}) {
  return (
    <SectionPanel id="contributions" title="Contributions">
      <Reveal>
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-grid pb-4">
          <p className="font-mono text-sm text-foreground">
            {data ? `${data.total} contributions` : "— contributions"}
          </p>
          <p className="label-mono-xs">
            {data
              ? `${formatIsoDate(data.range.start)} — ${formatIsoDate(data.range.end)} / SOURCE: GITHUB`
              : "RANGE — / SOURCE: GITHUB"}
          </p>
        </div>

        {data ? (
          <Heatmap data={data} />
        ) : (
          <div className="mt-6 border border-grid bg-background/40 p-6 md:p-10">
            <Empty className="gap-3 border-none p-0">
              <EmptyMedia variant="icon">
                <Crosshair className="size-5 text-muted-foreground" />
              </EmptyMedia>
              <EmptyTitle className="font-heading text-base">
                Contribution data unavailable
              </EmptyTitle>
              <EmptyDescription className="max-w-md">
                Live data is fetched from GitHub when the page renders. It could
                not be reached just now — reload to retry.
              </EmptyDescription>
            </Empty>
          </div>
        )}

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <Legend />
          {site.githubUsername ? (
            <a
              href={`https://github.com/${site.githubUsername}`}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center gap-1 font-mono text-[11px] tracking-[0.14em] text-muted-foreground uppercase transition-colors hover:text-foreground"
            >
              GitHub profile
              <IconArrowUpRight
                aria-hidden="true"
                className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          ) : (
            <p className="label-mono-xs">GITHUB PROFILE — PENDING USERNAME</p>
          )}
        </div>
      </Reveal>
    </SectionPanel>
  )
}
