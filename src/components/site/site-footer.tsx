import { IconArrowUpRight, IconDownload, IconMail } from "@tabler/icons-react"
import { site, socials } from "@/content/site"
import { Button } from "@/components/ui/button"
import { PlatformIcon } from "./platform-icon"
import { Reveal } from "./reveal"

/** Section 08 — Contact (footer). */
export function SiteFooter() {
  const year = new Date().getFullYear()

  return (
    <footer id="contact" className="relative z-10 py-4 md:py-7">
      <div className="sheet-column">
        <Reveal className="sheet-rect grid grid-cols-1 gap-10 px-4 py-8 md:px-8 md:py-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="font-heading text-3xl font-medium tracking-tight md:text-5xl">
              Get in touch.
            </h2>

            <a
              href={`mailto:${site.email}`}
              className="group mt-6 flex w-fit items-center gap-2 border-b border-border pb-1.5 font-mono text-base text-foreground transition-colors hover:border-foreground md:text-xl"
            >
              {site.email}
              <IconArrowUpRight
                aria-hidden="true"
                className="size-4 text-dim transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>

            <p className="mt-6 max-w-md text-sm leading-relaxed text-muted-foreground">
              The fastest way to reach me is email. For everything else, the
              links alongside are current.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button render={<a href={`mailto:${site.email}`} />}>
                <IconMail data-icon="inline-start" />
                Email me
              </Button>
              <Button variant="outline" render={<a href={site.resume} />}>
                <IconDownload data-icon="inline-start" />
                Download resume
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-px self-start border border-grid bg-grid lg:col-span-5">
            {socials.map((social) => (
              <a
                key={social.platform}
                href={social.href}
                {...(social.href.startsWith("mailto:")
                  ? null
                  : { target: "_blank", rel: "noreferrer" })}
                className="group flex items-center gap-3 bg-background px-4 py-3 transition-colors hover:bg-muted"
              >
                <PlatformIcon
                  platform={social.platform}
                  className="text-muted-foreground transition-colors group-hover:text-foreground"
                />
                <span className="font-mono text-xs tracking-[0.14em] text-foreground uppercase">
                  {social.platform}
                </span>
                <IconArrowUpRight
                  aria-hidden="true"
                  className="ml-auto size-3.5 text-dim transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground"
                />
              </a>
            ))}
          </div>
        </Reveal>
      </div>

      <div className="py-4">
        <div className="sheet-column flex flex-wrap items-center justify-between gap-3 px-4 md:px-6">
          <p className="label-mono-xs">
            © {year} {site.name} — ALL RIGHTS RESERVED
          </p>
          <p className="label-mono-xs hidden md:block">
            TANSTACK START + SHADCN/UI
          </p>
          <a
            href="#profile"
            className="label-mono-xs transition-colors hover:text-foreground"
          >
            BACK TO TOP ↑
          </a>
        </div>
      </div>
    </footer>
  )
}
