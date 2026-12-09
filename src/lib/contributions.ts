/**
 * GitHub contributions data source.
 *
 * Fetches the public contribution calendar straight from GitHub
 * (https://github.com/users/{username}/contributions) and parses the
 * server-rendered calendar: one <td data-date data-level> per day (grid
 * position encoded in id="contribution-day-component-{row}-{col}") with the
 * per-day counts in <tool-tip> elements and the yearly total in the heading.
 * No API token required. Results are cached in memory for an hour so SSR
 * stays fast.
 */

export type ContributionLevel = 0 | 1 | 2 | 3 | 4

export type ContributionDay = {
  date: string // ISO date
  count: number
  level: ContributionLevel
}

export type ContributionWeek = {
  days: (ContributionDay | null)[] // index 0 = Sunday
}

export type ContributionsData = {
  total: number
  range: { start: string; end: string } // ISO dates
  weeks: ContributionWeek[]
}

const CACHE_TTL_MS = 60 * 60 * 1000
let cache: { username: string; at: number; data: ContributionsData } | null =
  null

const FETCH_HEADERS = {
  "User-Agent": "portfolio-site (+https://github.com/Vichhean-Sombath)",
  Accept: "text/html",
} as const

function parseDayCount(text: string): number {
  if (/No contributions/i.test(text)) return 0
  return Number(
    (/([\d,]+)\s+contribution/i.exec(text)?.[1] ?? "0").replace(/,/g, "")
  )
}

async function fetchContributions(
  username: string
): Promise<ContributionsData | null> {
  const response = await fetch(
    `https://github.com/users/${encodeURIComponent(username)}/contributions`,
    { headers: FETCH_HEADERS }
  )
  if (!response.ok) return null
  const html = await response.text()

  // Day cells — grid position comes from the element id.
  const cells = new Map<
    string,
    { row: number; col: number; date: string; level: ContributionLevel }
  >()
  for (const match of html.matchAll(
    /<td[^>]*ContributionCalendar-day[^>]*>/g
  )) {
    const tag = match[0]
    const date = /data-date="([^"]+)"/.exec(tag)?.[1]
    const id = /id="contribution-day-component-(\d+)-(\d+)"/.exec(tag)
    const level = Number(/data-level="(\d)"/.exec(tag)?.[1] ?? "0")
    if (!date || !id) continue
    cells.set(`${id[1]}-${id[2]}`, {
      row: Number(id[1]),
      col: Number(id[2]),
      date,
      level: Math.min(Math.max(level, 0), 4) as ContributionLevel,
    })
  }
  if (cells.size === 0) return null

  // Per-day counts live in the <tool-tip for="contribution-day-component-R-C"> text.
  const counts = new Map<string, number>()
  for (const match of html.matchAll(
    /<tool-tip[^>]*for="contribution-day-component-(\d+)-(\d+)"[^>]*>([\s\S]*?)<\/tool-tip>/g
  )) {
    counts.set(`${match[1]}-${match[2]}`, parseDayCount(match[3]))
  }

  const weeks: ContributionWeek[] = []
  let totalFromDays = 0
  let firstDate: string | null = null
  let lastDate: string | null = null
  for (const [key, cell] of cells) {
    const count = counts.get(key) ?? 0
    const week = (weeks[cell.col] ??= {
      days: Array<ContributionDay | null>(7).fill(null),
    })
    week.days[cell.row] = { date: cell.date, count, level: cell.level }
    totalFromDays += count
    if (!firstDate || cell.date < firstDate) firstDate = cell.date
    if (!lastDate || cell.date > lastDate) lastDate = cell.date
  }

  const heading = /([\d,]+)\s+contributions in the last year/i.exec(html)
  const total = heading ? Number(heading[1].replace(/,/g, "")) : totalFromDays

  return {
    total,
    range: { start: firstDate ?? "", end: lastDate ?? "" },
    weeks,
  }
}

export async function getContributions(
  username: string | null
): Promise<ContributionsData | null> {
  if (!username) return null
  if (
    cache &&
    cache.username === username &&
    Date.now() - cache.at < CACHE_TTL_MS
  ) {
    return cache.data
  }
  try {
    const data = await fetchContributions(username)
    if (data) cache = { username, at: Date.now(), data }
    return data
  } catch {
    return null // unreachable source → the section shows its placeholder state
  }
}
