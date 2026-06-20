import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "Sombath.io",
  description: "Computer Science student focused on full-stack development, systems engineering, algorithms, and machine learning. Available for internships and collaboration.",
  icons: {
    icon: "/logo.svg",
  },
  openGraph: {
    title: "Sombath.io",
    description: "Computer Science student focused on full-stack development, systems engineering, algorithms, and machine learning.",
    url: "https://sombath.io",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="boot-loading">
      <body>{children}</body>
    </html>
  )
}