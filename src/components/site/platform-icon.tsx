import {
  IconBrandFacebook,
  IconBrandGithub,
  IconBrandLinkedin,
  IconMail,
} from "@tabler/icons-react"
import { cn } from "cn"

const PLATFORM_ICONS = {
  GitHub: IconBrandGithub,
  LinkedIn: IconBrandLinkedin,
  Facebook: IconBrandFacebook,
  Gmail: IconMail,
  Email: IconMail,
} as const

/** Brand icon for a social platform (falls back to a mail glyph). */
export function PlatformIcon({
  platform,
  className,
}: {
  platform: string
  className?: string
}) {
  const Icon =
    platform in PLATFORM_ICONS
      ? PLATFORM_ICONS[platform as keyof typeof PLATFORM_ICONS]
      : IconMail
  return <Icon aria-hidden="true" className={cn("size-4", className)} />
}
