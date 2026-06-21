export interface MockupItem {
  id: string;
  title: string;
  category: "personal" | "client";
  image: string;
  tags: string[];
  description?: string;
}

export const myProjects: MockupItem[] = [
  {
    id: "my-1",
    title: "My Project 1",
    category: "personal",
    image: "https://placehold.co/800x600/1a1a1a/ffffff?text=My+Project+1",
    tags: ["Mockup"],
    description: "Personal mockup project.",
  },
  {
    id: "my-2",
    title: "My Project 2",
    category: "personal",
    image: "https://placehold.co/800x600/1a1a1a/ffffff?text=My+Project+2",
    tags: ["Mockup"],
    description: "Personal mockup project.",
  },
];

export const clientProjects: MockupItem[] = [
  {
    id: "client-1",
    title: "Client Project",
    category: "client",
    image: "https://placehold.co/800x600/111111/D9D9D9?text=Client+Project",
    tags: ["Client"],
    description: "Client mockup project.",
  },
];
