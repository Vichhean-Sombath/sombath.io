import {
  IconArrowUpRight,
  IconBuilding,
  IconCircleCheck,
  IconMail,
  IconMapPin,
  IconPhone,
} from "@tabler/icons-react"
import { site, socials } from "@/content/site"
import { PlatformIcon } from "./platform-icon"
import { Reveal } from "./reveal"

function MetaRow({
  icon: Icon,
  label,
  value,
  href,
}: {
  icon: React.ComponentType<{ className?: string }>
  label: string
  value: string
  href?: string
}) {
  return (
    <div className="bg-background p-3">
      <dt className="label-mono-xs flex items-center gap-1.5">
        <Icon aria-hidden="true" className="size-3" />
        {label}
      </dt>
      <dd className="mt-1.5 font-mono text-xs break-all text-foreground">
        {href ? (
          <a
            href={href}
            className="underline-offset-4 transition-colors hover:text-white hover:underline"
          >
            {value}
          </a>
        ) : (
          value
        )}
      </dd>
    </div>
  )
}

/** Section 01 — Personal Profile / Hero. */
export function Hero() {
  return (
    <section
      id="profile"
      aria-label="Profile"
      className="relative z-10 scroll-mt-16 pt-10 pb-4 md:pt-16 md:pb-7"
    >
      <div className="sheet-column">
        <div className="sheet-rect px-4 py-8 md:px-8 md:py-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8">
            {/* Portrait */}
            <Reveal className="lg:col-span-3">
              <div className="relative mx-auto size-40 max-w-full lg:mx-0">
                <div className="size-full overflow-hidden rounded-full border border-border bg-card">
                  <img
                    src="/avatar.jpg"
                    alt="Portrait of Vichhean Sombath"
                    className="size-full object-cover grayscale"
                  />
                </div>
                {site.verified ? (
                  <span className="absolute -right-2 -bottom-2 flex size-6 items-center justify-center border border-border bg-background text-foreground">
                    <IconCircleCheck aria-hidden="true" className="size-4" />
                  </span>
                ) : null}
              </div>
            </Reveal>

            {/* Identity */}
            <Reveal delay={100} className="lg:col-span-9">
              <h1 className="mt-3 font-heading text-4xl font-medium tracking-tight whitespace-nowrap md:text-6xl">
                {site.name}
              </h1>
              <p className="mt-4 font-mono text-base tracking-[0.18em] text-foreground uppercase md:text-xl">
                {site.nickname ? `${site.nickname} | ` : ""}
                {site.position}
              </p>
            </Reveal>

            <Reveal delay={100} className="col-span-full">
              <dl className="grid grid-cols-2 gap-px border border-grid bg-grid">
                <MetaRow
                  icon={IconBuilding}
                  label="Company"
                  value={site.company ?? "—"}
                />
                <MetaRow
                  icon={IconMapPin}
                  label="Location"
                  value={site.location ?? "—"}
                />
                <MetaRow
                  icon={IconMail}
                  label="Email"
                  value={site.email}
                  href={`mailto:${site.email}`}
                />
                {site.phone ? (
                  <MetaRow
                    icon={IconPhone}
                    label="Phone"
                    value={site.phone}
                    href={`tel:${site.phone}`}
                  />
                ) : null}
              </dl>

              <div className="mt-6 flex flex-wrap gap-2">
                {socials.map((social) => (
                  <a
                    key={social.platform}
                    href={social.href}
                    {...(social.href.startsWith("mailto:")
                      ? null
                      : { target: "_blank", rel: "noreferrer" })}
                    className="group flex h-8 items-center gap-2 rounded-[6px] border border-border px-2.5 font-mono text-[11px] tracking-[0.14em] text-muted-foreground uppercase transition-colors hover:border-foreground hover:text-foreground"
                  >
                    <PlatformIcon
                      platform={social.platform}
                      className="size-3.5"
                    />
                    {social.platform}
                    <IconArrowUpRight
                      aria-hidden="true"
                      className="size-3.5 text-dim transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </a>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
