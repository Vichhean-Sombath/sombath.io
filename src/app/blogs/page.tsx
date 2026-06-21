import type { Metadata } from "next";
import BlogsContent from "./BlogsContent";

export const metadata: Metadata = {
  title: "Blogs | Sombath",
  description:
    "Thoughtful write-ups on full-stack development, system design, databases, and the craft of building software that lasts.",
};

export default function BlogsPage() {
  return <BlogsContent />;
}
