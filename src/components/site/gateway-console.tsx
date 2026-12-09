const NAV = ["Overview", "Keys", "Providers", "Routes", "Logs"]

const STATS = [
  { label: "Spend", value: "$122.10" },
  { label: "Requests", value: "12.4k" },
  { label: "p95", value: "842ms" },
]

const KEYS = [
  {
    name: "prod-web",
    route: "gpt-mini → claude-haiku",
    amount: "$62.10",
    width: "62%",
  },
  {
    name: "prod-mobile",
    route: "gemini-flash → llama",
    amount: "$41.80",
    width: "41%",
  },
  {
    name: "staging",
    route: "gpt-mini",
    amount: "$18.20",
    width: "18%",
  },
]

/**
 * Static preview of the AI Gateway operator console, drawn in the site's
 * blueprint style. Purely presentational — numbers are sample data.
 */
export function GatewayConsole() {
  return (
    <div
      role="img"
      aria-label="Preview of the AI Gateway console: navigation, spend, requests and keys"
      className="overflow-hidden border border-grid bg-background"
    >
      {/* Chrome */}
      <div className="flex items-center justify-between gap-3 border-b border-grid px-3 py-2.5">
        <span aria-hidden="true" className="flex items-center gap-1">
          <span className="size-[5px] rounded-full bg-dim" />
          <span className="size-[5px] rounded-full bg-dim/70" />
          <span className="size-[5px] rounded-full bg-dim/40" />
        </span>
        <p className="label-mono-xs text-muted-foreground">
          AI GATEWAY / CONSOLE
        </p>
        <p className="label-mono-xs text-dim">LIVE</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[150px_1fr]">
        {/* Sidebar */}
        <nav
          aria-hidden="true"
          className="hidden flex-col gap-1 border-r border-grid p-3 md:flex"
        >
          {NAV.map((item, index) => (
            <span
              key={item}
              className={
                index === 0
                  ? "flex items-center gap-2 bg-muted px-2 py-1.5 font-mono text-[10px] tracking-[0.14em] text-foreground uppercase"
                  : "flex items-center gap-2 px-2 py-1.5 font-mono text-[10px] tracking-[0.14em] text-dim uppercase"
              }
            >
              <span
                aria-hidden="true"
                className={
                  index === 0
                    ? "size-1 rounded-full bg-foreground"
                    : "size-1 rounded-full bg-border"
                }
              />
              {item}
            </span>
          ))}
        </nav>

        <div>
          {/* Stats */}
          <div className="grid grid-cols-3 gap-px border-b border-grid bg-grid">
            {STATS.map((stat) => (
              <div key={stat.label} className="bg-background px-3 py-2.5">
                <p className="label-mono-xs text-dim">{stat.label}</p>
                <p className="mt-1 font-mono text-sm text-foreground">
                  {stat.value}
                </p>
              </div>
            ))}
          </div>

          {/* Keys table */}
          <div className="hidden items-center justify-between border-b border-grid px-3 py-2 sm:flex">
            <p className="label-mono-xs text-dim">Key</p>
            <p className="label-mono-xs text-dim">Spend this month</p>
          </div>
          <ul>
            {KEYS.map((key) => (
              <li
                key={key.name}
                className="flex flex-col gap-2 border-b border-grid px-3 py-2.5 last:border-b-0 sm:flex-row sm:items-center sm:gap-4"
              >
                <span className="font-mono text-xs text-foreground">
                  {key.name}
                </span>
                <span className="font-mono text-[10px] tracking-[0.08em] text-dim sm:ml-0">
                  {key.route}
                </span>
                <span className="flex flex-1 items-center gap-2 sm:justify-end">
                  <span className="h-px w-24 bg-border">
                    <span
                      className="block h-px bg-foreground/60"
                      style={{ width: key.width }}
                    />
                  </span>
                  <span className="w-14 text-right font-mono text-[11px] text-muted-foreground">
                    {key.amount}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
