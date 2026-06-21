export interface BlogPost {
  id: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  excerpt: string;
  content: string;
  image: string;
  detailBannerImage?: string;
  detailFullstackImage?: string;
  detailCareerImage?: string;
  tags: string[];
}

export const blogHero = {
  label: "Blogs",
  title: "Anything that came to mind",
  description:
    "This blog is where I share whatever comes to mind from coding and technology to general knowledge and life advice.",
  cta: { label: "Browse posts", href: "#posts" },
};

export const blogNavLinks = [
  { label: "All Posts", href: "#posts" },
  { label: "Back home", href: "/" },
];

export const blogPosts: BlogPost[] = [
  {
    id: "from-first-website-to-full-stack",
    title: "From Being Lost to Full-Stack Development",
    category: "Journey, Web Development",
    date: "2026-06-21",
    readTime: "5 min read",
    excerpt:
      "How a static tourism page built with only HTML and CSS led to an internship where I now lead a team shipping real features.",
    content: `After passing BacII in 2024, I found myself at a crossroads. I knew I wanted to build a meaningful career, but I was unsure which path to take, which university to attend, or even what major would be right for me. Growing up, I dreamed of becoming an architect, but concerns about career opportunities and the cost of studying the field made me reconsider. After moving to Phnom Penh on November 5, I enrolled in several universities, including the Institute of Technology of Cambodia (ITC), the Royal University of Phnom Penh, and ACLEDA University of Business, each with different academic options. By the end of November, I chose to pursue Computer Science and Engineering at ACLEDA University of Business while also studying English at the Institute of Foreign Languages (IFL).

At the beginning of my journey in computer science, I felt lost. The field was vast, and I did not know which specialization to focus on. Instead of choosing one path immediately, I explored everything my university offered, from basic web development, SQL Server, C#, Python, and Java to software engineering fundamentals.

My real turning point came when I started web development. I began with nothing but HTML and CSS, building a simple static tourism website called VarmanTourism. At the time, I had no idea what a backend was, let alone a database. Yet that project taught me something important: I could turn ideas into products that people could see and use.

From there, my learning accelerated. I moved on to JavaScript, React, Node.js, and Express, with each project teaching me new skills and expanding my understanding of software development. Jakra E-Learning introduced me to user interface design and accessibility principles. CineS challenged me to work with Oracle databases and relational schemas. The DS Store project pushed me into Laravel development, payment integration, and the realities of working under client deadlines.

In October 2025, during the early stages of my second year, I committed to the web development path and began focusing on the MERN stack alongside ASP.NET Core MVC. A few months later, on February 9, 2026, I earned an internship in Software Development at ACLEDA University of Business, where I worked as a Full-Stack Web Developer using ASP.NET Core MVC. The experience transformed the way I viewed software engineering. Then, in April 2026, I was entrusted with the role of team leader on my project.

Looking back, the most valuable lesson I have learned is that coding is only one part of being a developer. Technical skills are important, but communication, planning, collaboration, and ownership are what turn a programmer into an effective software engineer. What began as uncertainty after high school eventually became a journey of continuous learning, growth, and leadership. I am still learning every day, but now I know that being lost at the beginning was simply the first step toward finding my direction.`,
    image:
      "/blog/journey.webp",
    detailBannerImage: "/blog/journey.webp",
    detailFullstackImage: "/blog/mernPoster.webp",
    detailCareerImage: "/blog/divBanner.webp",
    tags: ["Career", "Full-stack", "Internship"],
  },
];
