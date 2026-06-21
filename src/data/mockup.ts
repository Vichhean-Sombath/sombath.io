export interface MockupItem {
  id: string;
  title: string;
  category: "personal" | "client";
  image: string;
  frontImage?: string;
  backImage?: string;
  description?: string;
}

export const mockupHero = {
  labelTemplate: "Mockup Design · {count} projects",
  title: "Jersey Design",
  description:
    "Designed for gamers and athletes, this jersey blends modern esports fashion with the timeless beauty of Khmer traditional design. Featuring contemporary cuts, dynamic graphics, and culturally inspired patterns, it symbolizes the connection between the future of gaming and Cambodia's proud heritage.",
  cta: { label: "Browse work", href: "#personal-design" },
  display: {
    image: "/design/mainPosterMockup.webp",
    alt: "2025 Jersey Collection — The Full Lineup",
    tag: "2025 Jersey Collection",
    title: "The Full Lineup",
  },
};

export const mockupNavLinks = [
  { label: "Personal Project", href: "#personal-design" },
  { label: "Client Project", href: "#client-design" },
  { label: "Contact for Design", href: "https://t.me/vichhean_som_bath" },
  { label: "Back home", href: "/" },
];

export const myProjects: MockupItem[] = [
  {
    id: "xaicopink",
    title: "XAICO Pink Jersey",
    category: "personal",
    image: "/design/XaicoPinkPoster.webp",
    frontImage: "/design/XaicoPINKFront.webp",
    backImage: "/design/XaicoPINKBack.webp",
    description:
      "The 2024 Valentine Jersey commemorates XAICO's 2nd Anniversary, celebrating one of the most remarkable years in XAICO's Mobile Legends: Bang Bang (MLBB) journey. Designed to honor the team's achievements, dedication, and growth, this jersey symbolizes the passion and success that defined a memorable chapter in XAICO's history.",
  },
  {
    id: "xaicored",
    title: "XAICO Red Jersey",
    category: "personal",
    image: "/design/XaicoBLCREDPoster.webp",
    frontImage: "/design/XaicoBLCRED.front.webp",
    backImage: "/design/XaicoBLCRED.back.webp",
    description:
      "The XAICO 3rd Anniversary Jersey serves as a tribute to three incredible years of growth, friendship, and competition. It also marks the end of the XAICO Quantum chapter in MLBB—a journey filled with challenges, victories, and memories that will forever remain a part of XAICO's legacy.",
  },
  {
    id: "xaicoviolet",
    title: "XAICO Violet Jersey",
    category: "personal",
    image: "/design/XaicoVioletPoster.webp",
    frontImage: "/design/XaicoViolet.front.webp",
    backImage: "/design/XaicoViolet.back.webp",
    description:
      "The XAICO 3rd Anniversary Jersey serves as a tribute to three incredible years of growth, friendship, and competition. It also marks the end of the XAICO Quantum chapter in MLBB—a journey filled with challenges, victories, and memories that will forever remain a part of XAICO's legacy.",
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
    description:
      "The official gaming jersey of XMAN Esports, designed to represent the team's identity, competitive spirit, and commitment to excellence.",
  },
];
