export interface MockupItem {
  id: string;
  title: string;
  category: "personal" | "client";
  image: string;
  frontImage?: string;
  backImage?: string;
  tags: string[];
  description?: string;
}

export const myProjects: MockupItem[] = [
  {
    id: "xaicopink",
    title: "XAICO Pink Jersey",
    category: "personal",
    image: "/design/XaicoPinkPoster.webp",
    frontImage: "/design/XaicoPINKFront.webp",
    backImage: "/design/XaicoPINKBack.webp",
    tags: ["Mockup"],
    description: "The 2024 Valentine Jersey commemorates XAICO's 2nd Anniversary, celebrating one of the most remarkable years in XAICO's Mobile Legends: Bang Bang (MLBB) journey. Designed to honor the team's achievements, dedication, and growth, this jersey symbolizes the passion and success that defined a memorable chapter in XAICO's history.",
  },
  {
    id: "xaicored",
    title: "XAICO Red Jersey",
    category: "personal",
    image: "/design/XaicoBLCREDPoster.webp",
    frontImage: "/design/XaicoBLCRED.front.webp",
    backImage: "/design/XaicoBLCRED.back.webp",
    tags: ["Mockup"],
    description: "Personal mockup project.",
  },
  {
    id: "xaicoviolet",
    title: "XAICO Violet Jersey",
    category: "personal",
    image: "/design/XaicoVioletPoster.webp",
    frontImage: "/design/XaicoViolet.front.webp",
    backImage: "/design/XaicoViolet.back.webp",
    tags: ["Mockup"],
    description: "Personal mockup project.",
  },
];

export const clientProjects: MockupItem[] = [
  {
    id: "xman",
    title: "XMAN Gaming Jersey",
    category: "client",
    image: "/design/XmanPoster.webp",
    frontImage: "/design/XMAN.front.webp",
    backImage: "/design/XMAN.back.webp",
    tags: ["Client"],
    description: "Client mockup project.",
  },
];
