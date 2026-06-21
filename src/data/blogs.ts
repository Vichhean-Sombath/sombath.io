export interface BlogPost {
  id: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  excerpt: string;
  content: string;
  image: string;
  tags: string[];
}

export const blogHero = {
  label: "Blogs",
  title: "Notes on Building",
  description:
    "Thoughtful write-ups on full-stack development, system design, databases, and the craft of building software that lasts.",
  cta: { label: "Browse posts", href: "#posts" },
};

export const blogNavLinks = [
  { label: "All Posts", href: "#posts" },
  { label: "Back home", href: "/" },
];

export const blogPosts: BlogPost[] = [
  {
    id: "from-first-website-to-full-stack",
    title: "From My First Website to Full-Stack Intern",
    category: "Journey",
    date: "2025-01-15",
    readTime: "5 min read",
    excerpt:
      "How a static tourism page built with only HTML and CSS led to an internship where I now lead a team shipping real features.",
    content:
      "I started web development with nothing but HTML and CSS, building a static tourism page called VarmanTourism. At the time, I did not know what a backend was, let alone a database. That single project taught me that I could turn ideas into something people could see and use.\n\nA year later, I was writing JavaScript, then React, then Node.js and Express. Each project stacked on the last. JakraE-Learning taught me about UI and accessibility. CineS forced me to understand Oracle and relational schemas. The DS store pushed me into Laravel, payments, and real client deadlines.\n\nIn February 2026 I joined ACLEDA University of Business as a full-stack web development intern. By April I was leading the team. The biggest lesson has been that code is only part of the job: communication, planning, and ownership matter just as much.",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1200&auto=format&fit=crop",
    tags: ["Career", "Full-stack", "Internship"],
  },
];
