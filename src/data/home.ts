export interface NavLink {
  label: string;
  href: string;
}

export interface SocialLink {
  label: string;
  href: string;
}

export interface JourneyItem {
  year: string;
  title: string;
  description: string;
}

export interface Certification {
  label: string;
  href: string;
}

export interface Experience {
  label: string;
  href: string;
}

export interface SelectedProject {
  id: string;
  tags: string[];
  title: string;
  description: string;
  image: string;
  href: string;
  live: string;
}

export interface MyProject {
  id: string;
  name: string;
  categories: string[];
  techstack: string[];
  description: string;
  href: string;
  live?: string;
  image: string;
  banner?: string;
  video?: string;
}

export interface SideProject {
  title: string;
  description: string;
  soon: boolean;
  href?: string;
}

export interface Skill {
  name: string;
  width: number;
}

export const site = {
  logo: "/logo.svg",
  title: "Sombath.io",
  copyright: "© 2026\nSombath.io",
  builtWith: "Built with TypeScript & Next.js",
};

export const navLinks: NavLink[] = [
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Blogs", href: "/blogs" },
  { label: "Mockup Design", href: "/mockup-design" },
];

export const hero = {
  name: "VICHHEAN SOMBATH",
  tagline:
    "I build full-stack web applications and distributed systems that solve real-world problems from the first database query to the last pixel on screen.",
  cta: "GET IN TOUCH",
  profileImage: "/pfp.jpg",
};

export const about = {
  tags: ["WEB APPLICATION", "SYSTEMS", "MOCKUP DESIGN"],
  heading: "backend architecture, web applications, distributed systems, and database designed",
  body: "I am currently open to software engineering internships and part-time roles in product-driven companies. I am also available for selected open-source contributions and freelance projects.",
  socialLinks: [
    { label: "GITHUB", href: "https://github.com/Vichhean-Sombath" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/vichheansombath" },
    { label: "Channel", href: "https://t.me/stemcloud" },
    { label: "Email", href: "vichheansombath@gmail.com" },
    { label: "Tik Tok", href: "https://www.tiktok.com/@halo_twentythree" },
  ],
  techStack: [
    "Spring Boot",
    "Node",
    "ASP .NET",
    "Flutter",
    "React",
    "MongoDB",
    "PostgreSQL",
    "Docker",
  ],
  certifications: [
    {
      label: "BACII24",
      href: "https://verify.gov.kh/verify/aFniUn9MuSXdD7FNjYrlz?key=1d2a32e096875d26e765371b89b868899945370a577e6a63e3f3f23db62e659c",
    },
    { label: "B9Y1 Outstanding", href: "/outstanding.pdf" },
    { label: "Web Backend", href: "/backend_certificate.pdf" },
    { label: "Flutter Development", href: "/flutter_development.pdf" },
  ],
  experiences: [
    { label: "12th RSA Clerical Officer Exam", href: "/experience1.pdf" },
    { label: "AUB KNY", href: "/songkran.pdf" },
    { label: "WISE", href: "/wise.pdf" },
  ],
};

export const journeyItems: JourneyItem[] = [
  {
    year: "Oct 2024",
    title: "High School Graduated",
    description:
      "Crossed the finish line with BACCII 2024 - the moment that opened every door that followed.",
  },
  {
    year: "Dec 2024",
    title: "University - Computer Science",
    description:
      "Stepped into ACLEDA University of Business pursuing a Computer Science & Engineering major from zero - and wrote my very first lines of code in Python, JavaScript, C#, and SQL Server.",
  },
  {
    year: "Jan 2025",
    title: "University - English",
    description:
      "Enrolled at the Department of English, Institute of Foreign Languages, Royal University of Phnom Penh - sharpening communication alongside technical skills.",
  },
  {
    year: "Oct 2025",
    title: "Front-end Development",
    description:
      "Shifted focus to Web Front-end development, building responsive and interactive UIs with Bootstrap and React.",
  },
  {
    year: "Feb 2026",
    title: "Internship & Team Lead",
    description:
      "Joined ACLEDA University of Business as a Full-stack Web Development intern with ASP.NET Core MVC - then stepped up as Team Lead in April, owning both the code and the people.",
  },
  {
    year: "May 2026",
    title: "Back-end Development",
    description:
      "Diving deeper into the server side with Node.js and Express - now building and owning the full picture from database to browser.",
  },
  {
    year: "Aug 2026 - Present",
    title: "Java & Flutter Development",
    description:
      "Expanding from web to mobile - building APIs with Java and Spring Boot and shipping cross-platform apps with Flutter, backed by Web Security, System Design, and AI Prompt Engineering.",
  },
];

export const selectedProjects: SelectedProject[] = [
  {
    id: "RIKSA",
    tags: ["Spring Boot", "Flutter", "AI"],
    title: "riksa",
    description:
      "StemC!oud is a Khmer-first study companion for Cambodian Grade 12 students preparing for the Bac II exam. It brings together subject-based lessons, practice questions, study resources, and a guided tutor experience to help students learn at their own pace. The project currently includes Mathematics and Biology learning content, with demo experiences for mock exams and progress tracking; some features, including live tutoring and saved progress, are not yet connected.",
    image: "/riksa.webp",
    href: "#",
    live: "#",
  },
  {
    id: "stemcloud",
    tags: ["Next.js", "TypeScript", "AI"],
    title: "StemC!oud",
    description:
      "StemC!oud is a Khmer-first study companion for Cambodian Grade 12 students preparing for the Bac II exam. It brings together subject-based lessons, practice questions, study resources, and a guided tutor experience to help students learn at their own pace. The project currently includes Mathematics and Biology learning content, with demo experiences for mock exams and progress tracking; some features, including live tutoring and saved progress, are not yet connected.",
    image: "/stemcloud.webp",
    href: "stemcloud.me",
    live: "stemcloud.me",
  },
  {
  id: "jakhok",
  tags: ["Flutter", "FastAPI", "AI"],
  title: "Jakhok",
  description:
    "Jakhok is a Khmer-first document scanner and OCR platform that converts photos, scanned PDFs, and document files into editable text. Its cross-platform Flutter app connects to a FastAPI service powered by a fine-tuned PaddleOCR-VL LoRA model, offering intelligent text-region detection, Khmer and English recognition, mathematical expression support, local document history, and multiple export formats. The project also includes a web studio for streaming OCR and comparing the fine-tuned model with the base model; AI chat is currently a demo experience.",
  image: "/jakhok.webp",
  href: "#",
  live: "#",
},
  {
    id: "scholaris",
    tags: ["Node.js", "React.js", "Flutter", "MySQL"],
    title: "Scholaris",
    description:
      "ScholarisPage is a role-based React web application that provides the main user interface for administrators, teachers, and students. It connects to the Scholaris API backend and supports daily workflows such as attendance tracking, class schedules, gradebooks, fee management, certificates, and resource sharing.",
    image: "/scholaris.webp",
    href: "https://github.com/rezio23/ScholarisAPI.git",
    live: "https://scholaris-educate.vercel.app/",
  },
  {
    id: "es-hub",
    tags: ["Kotlin", "Firebase", "AI"],
    title: "ES Hub",
    description:
      "An AI-powered Android study companion built as a final project for CS 218 - Mobile Development for Android. The app helps students learn English, Khmer, and Chinese grammar, generate practice quizzes, chat with multiple AI models, translate text, summarize documents, and manage personal study notes.",
    image:
      "/eshub.webp",
    href: "https://github.com/rezio23/EsHub.git",
    live: "https://github.com/rezio23/EsHub.git",
  },
  {
    id: "ml-api",
    tags: ["Laravel", "jQuery", "AJAX", "Tailwind"],
    title: "The DS",
    description:
      `Scholaris is a full-stack Student Information System I built to streamline school operations across web and mobile. It includes a Node.js/Express backend with a MySQL database managed by Sequelize, a React web portal for administrators, teachers, and students, and a native Android app for students.

      The platform covers the full academic lifecycle: academic calendar management, class scheduling, enrollment, attendance, grading, billing with Stripe and Bakong KHQR payments, certificate issuance, and lesson resource sharing. A standout feature is the QR-based attendance flow — teachers generate QR codes from the web portal, and students check in instantly by scanning them with the Android app.

      On the backend I implemented JWT authentication, role-based access control, automated Telegram and email notifications, payment webhooks, and a modular service-layer architecture. The web client uses React with Vite, Axios, Recharts, and PDF export capabilities. The Android app follows clean architecture principles with MVVM, Hilt dependency injection, Retrofit networking, and encrypted local token storage.

      This project demonstrates my ability to design relational databases, build REST APIs, create responsive role-based web interfaces, and develop native mobile experiences that integrate with a shared backend.`,
    image: "/theds.webp",
    href: "https://github.com/rezio23/TheDS-Store.git",
    live: "#",
  },
  {
    id: "splash",
    tags: ["C#", ".NET 10"],
    title: "Splash Rocket",
    description:
      "A lightweight Windows desktop launcher designed to keep your favorite applications organized and accessible from a single workspace. Instead of searching through the Start Menu or cluttered desktop shortcuts, users can quickly launch applications from a clean and customizable tile-based interface.",
    image:
      "/splash.webp",
    href: "https://github.com/rezio23/SplashRocket.git",
    live: "https://github.com/rezio23/SplashRocket.git",
  },
];

export const myProjects: MyProject[] = [
  {
    id: "riksa",
    name: "RIKSA",
    categories: ["Mobile Application"],
    techstack: ["Spring Boot", "PostgreSQL", "Flutter"],
    description:
      `REST API backend for the Scholaris school management platform. Built with Node.js, Express, and Sequelize over MySQL.`,
    href: "#",
    live: "#",
    image: "/riksa.webp",
    banner: "",
  },
  {
    id: "stemcloud",
    name: "StemC!oud",
    categories: ["Web Application"],
    techstack: ["Next.js", "TypeScript"],
    description:
      `StemC!oud is a Khmer-first study companion for Cambodian Grade 12 students preparing for the Bac II exam. It brings together subject-based lessons, practice questions, study resources, and a guided tutor experience to help students learn at their own pace. The project currently includes Mathematics and Biology learning content, with demo experiences for mock exams and progress tracking; some features, including live tutoring and saved progress, are not yet connected.`,
    href: "#",
    live: "stemcloud.me",
    image: "/stemcloud.webp",
    banner: "",
  },
  {
    id: "jakhok",
    name: "Jakhok",
    categories: ["Mobile Application"],
    techstack: ["Flutter", "FastAPI", "AI"],
    description:
      `Jakhok is a Khmer-first document scanner and OCR platform that converts photos, scanned PDFs, and document files into editable text. Its cross-platform Flutter app connects to a FastAPI service powered by a fine-tuned PaddleOCR-VL LoRA model, offering intelligent text-region detection, Khmer and English recognition, mathematical expression support, local document history, and multiple export formats. The project also includes a web studio for streaming OCR and comparing the fine-tuned model with the base model; AI chat is currently a demo experience.`,
    href: "#",
    live: "#",
    image: "/jakhok.webp",
    banner: "",
  },
  {
    id: "scholaris-api",
    name: "Scholaris API",
    categories: ["Web Application"],
    techstack: ["Node.js", "MySQL"],
    description:
      `REST API backend for the Scholaris school management platform. Built with Node.js, Express, and Sequelize over MySQL.`,
    href: "https://github.com/rezio23/ScholarisAPI.git",
    live: "https://scholaris-educate.vercel.app/",
    image: "/scholaris.webp",
    banner: "/scholaris.webp",
  },
  {
    id: "scholaris-page",
    name: "Scholaris Page",
    categories: ["Web Application"],
    techstack: ["React", "Tailwind"],
    description:
      `ScholarisPage is a role-based React web application that provides the main user interface for administrators, teachers, and students. It connects to the Scholaris API backend and supports daily workflows such as attendance tracking, class schedules, gradebooks, fee management, certificates, and resource sharing.`,
    href: "https://github.com/rezio23/ScholarisEdu.git",
    live: "https://scholaris-educate.vercel.app/",
    image: "/scholaris.webp",
    banner: "/scholaris.webp",
  },
  {
    id: "scholaris-mobile",
    name: "Scholaris Mobile",
    categories: ["Mobile Application"],
    techstack: ["Flutter", "Mobile Scanner"],
    description:
      `Native Android app for the Scholaris school management platform.`,
    href: "https://github.com/rezio23/ScholarisMobile.git",
    live: "https://github.com/rezio23/ScholarisMobile.git",
    image: "/scholaris.webp",
    banner: "/scholaris.webp",
  },
  {
    id: "splash",
    name: "SplashRocket",
    categories: ["Window Application"],
    techstack: ["C#"],
    description:
      "A lightweight Windows desktop launcher designed to keep your favorite applications organized and accessible from a single workspace. Instead of searching through the Start Menu or cluttered desktop shortcuts, users can quickly launch applications from a clean and customizable tile-based interface.",
    href: "https://github.com/rezio23/SplashRocket.git",
    live: "https://github.com/rezio23/SplashRocket.git",
    image: "/splash.webp",
    banner: "/splashMain.webp",
  },
  {
    id: "cines",
    name: "CineS",
    categories: ["Web App", "Entertain"],
    techstack: ["Node.js", "React", "Oracle"],
    description:
      "This project was built as a final exam project for a Database (Oracle) course.",
    href: "https://github.com/rezio23/CineS.git",
    live: "https://github.com/rezio23/CineS.git",
    image: "/cines.webp",
    banner: "/cinesMain.webp",
  },
  {
    id: "jakra",
    name: "JakraE-Learning",
    categories: ["First Website", "Education"],
    techstack: ["HTML", "CSS", "jQuery"],
    description:
      "My first completed frontend Website with HTML5, CSS3, and Vanilla JavaScript. Jakra is designed to provide students with a seamless online education experience, featuring a sophisticated UI that honors the Khmer language and culture while maintaining modern web standards.",
    href: "https://github.com/rezio23/jakraelearning.git",
    live: "https://jakraelearning.vercel.app/",
    image: "/jakra.webp",
    banner: "/jakraMain.webp",
  },
  {
    id: "varman",
    name: "VarmanTourism",
    categories: ["First Project"],
    techstack: ["HTML", "CSS"],
    description:
      "My first complete frontend project and my first step into web development. It is a static tourism website built entirely with HTML and CSS, created to explore the fundamentals of building web pages and styling them from scratch.",
    href: "https://github.com/rezio23/JakraTourism.git",
    live: "https://jakrabybath.vercel.app/",
    image: "/varman.webp",
    banner: "/varmanMain.webp",
  },
];

export const sideProjects: SideProject[] = [
  {
    title: "StemC!oud",
    description:
      "A Khmer-first study companion for Cambodian Grade 12 students, with subject-based lessons, practice questions, study resources, and guided tutoring for Bac II preparation.",
    soon: false,
    href: "https://stemcloud.me",
  },
  {
    title: "Scholaris",
    description:
      "A full-stack student information system for administrators, teachers, and students, covering attendance, schedules, grading, billing, certificates, and resource sharing across web and mobile.",
    soon: false,
    href: "https://scholaris-educate.vercel.app/",
  },
  {
    title: "The DS",
    description:
      "An e-commerce platform for The DS clothing store with an AI chatbot, Bakong KHQR payments, and Telegram notifications.",
    soon: false,
    href: "https://github.com/rezio23/TheDS-Store.git",
  },
];

export const skills: Skill[] = [
  { name: "Spring Boot", width: 120 },
  { name: "Node", width: 40 },
  { name: "ASP .NET", width: 70 },
  { name: "Flutter", width: 80 },
  { name: "React", width: 80 },
  { name: "MongoDB", width: 80 },
  { name: "PostgreSQL", width: 110 },
  { name: "Docker", width: 80 },
];
