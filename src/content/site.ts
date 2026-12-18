/**
 * Single source of truth for personal data.
 *
 * Identity, socials and about copy sourced from the live site
 * (https://www.rezio.tech/ — "Sombath.io", harvested 2026-12-07).
 */

export type Social = {
  platform: string
  label: string
  href: string
}

export const site = {
  name: "Vichhean Sombath",
  nickname: "Rezio" as string | null, // shown under the name if set
  verified: false, // TODO: set true to show the verified indicator in the hero
  position: "AI/Software Engineer",
  company: "Cubis" as string | null,
  location: "Phnom Penh" as string | null,
  email: "vichheansombath@gmail.com",
  phone: "+855 12 863 355" as string | null, // null hides the row
  resume: "/resume.pdf", // TODO: replace public/resume.pdf with your actual file
  githubUsername: "Vichhean-Sombath",
  heroNote: "ENGINEERING / PORTFOLIO",
  aboutNote: "SELF INFORMATION",
}

export const socials: Social[] = [
  {
    platform: "GitHub",
    label: "github.com/Vichhean-Sombath",
    href: "https://github.com/Vichhean-Sombath",
  },
  {
    platform: "LinkedIn",
    label: "linkedin.com/in/vichheansombath",
    href: "https://www.linkedin.com/in/vichheansombath",
  },
  {
    platform: "Gmail",
    label: "vichheansombath@gmail.com",
    href: "mailto:vichheansombath@gmail.com",
  },
  {
    platform: "Facebook",
    label: "facebook.com/your-username", // TODO: your Facebook profile URL
    href: "https://www.facebook.com/your-username",
  },
]

export const about = {
  biography: [
    "I build full-stack web applications and distributed systems that solve real-world problems from the first database query to the last pixel on screen.",
    "I specialize in backend architecture, web applications, distributed systems, and database design. I am currently open to software engineering internships and part-time roles in product-driven companies, and I am also available for selected open-source contributions and freelance projects.",
  ],
  background:
    "After passing BacII in 2024, I moved to Phnom Penh and chose Computer Science & Engineering at ACLEDA University of Business while studying English at the Institute of Foreign Languages. I started from zero — my first project was a static tourism site built with nothing but HTML and CSS, and it taught me that I could turn ideas into products people can see and use. From there I moved through JavaScript, React, Node.js and Express, on to an internship where I now lead a team shipping real features.",
  interests: [
    "Backend architecture",
    "Web applications",
    "Distributed systems",
    "Database design",
  ],
  learning: ["Web Security", "System Design", "AI Prompt Engineering"],
  philosophy:
    "Coding is only one part of being a developer communication, planning, collaboration, and ownership are what turn a programmer into an effective software engineer.",
}
