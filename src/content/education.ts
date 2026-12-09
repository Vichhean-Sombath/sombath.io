/**
 * Education and training. Universities come from the live site
 * (https://www.rezio.tech/, harvested 2026-12-07); the Generation
 * programmes are user-supplied.
 *
 * PLACEHOLDER COPY: every `details` array below is fake sample text so the
 * expandable rows can be laid out — replace the bullets with your own.
 */

export type Education = {
  institution: string
  logo: string | null
  logoBackground: string | null
  qualification: string
  field: string
  period: string
  /** Bullet points revealed when the row expands. */
  details: string[]
  /** Tools and technologies, shown as labelled tech badges. */
  stack: string[]
  /** Broader capabilities, shown as labelled badges under Stack. */
  skills: string[]
}

export const education: Education[] = [
  {
    institution: "AI Generation",
    logo: "/logos/ai-generation.svg",
    logoBackground: "#141414",
    qualification: "Self-development",
    field: "Artificial Intelligence",
    period: "Oct 2026 — Present",
    details: [
      "Self-paced track through LLM fundamentals, prompting and retrieval-augmented generation.",
      "Built small retrieval and agent prototypes against hosted and open-source models.",
      "Focused on evaluation, cost control and shipping safely.",
    ],
    stack: ["Python", "Rust", "OpenAI API", "LangChain", "Vector DB"],
    skills: ["Prompt engineering", "RAG", "Evaluation"],
  },
  {
    institution: "ACLEDA University of Business",
    logo: "/logos/aub.png",
    logoBackground: "#002850",
    qualification: "Bachelor's",
    field: "Computer Science & Engineering",
    period: "Dec 2024 — Present",
    details: [
      "Core coursework in algorithms, data structures, databases and operating systems.",
      "Course projects built with ASP.NET Core MVC, Spring Boot and Flutter.",
      "Led the capstone web team from April 2026.",
    ],
    stack: ["ASP.NET Core MVC", "Java", "SQL Server", "Django", "Kotlin"],
    skills: [
      "Team leadership",
      "System design",
      "API design",
      "Web Application",
      "Mobile Application",
      "Networking",
      "Window Server",
    ],
  },
  {
    institution:
      "Institute of Foreign Languages, Royal University of Phnom Penh",
    logo: "/logos/rupp.png",
    logoBackground: "#FFFFFF",
    qualification: "Bachelor's",
    field: "English",
    period: "Jan 2025 — Present",
    details: [
      "Bachelor's programme in English, taught by experienced Khmer instructors no reliance on foreign teaching staff.",
      "Coursework in academic writing, linguistics, literature and professional communication.",
      "Regular speaking and presentation practice in English, assessed by the department's own lecturers.",
    ],
    stack: [],
    skills: [
      "Academic writing",
      "Linguistics",
      "Presentation",
      "Communication",
    ],
  },
  {
    institution: "Mobile App Generation",
    logo: "/logos/mobile-app-generation.svg",
    logoBackground: "#141414",
    qualification: "Training programme",
    field: "Mobile App Development",
    period: "Jul 2026 — Oct 2026",
    details: [
      "Cross-platform apps built with Flutter and Dart.",
      "State management, REST integration and app-store release flow.",
      "Shipped a capstone app with a small team.",
    ],
    stack: ["Flutter", "Dart", "REST APIs"],
    skills: ["State management", "App release"],
  },
  {
    institution: "Web Generation",
    logo: "/logos/web-generation.svg",
    logoBackground: "#141414",
    qualification: "Training programme",
    field: "Web Development",
    period: "Oct 2025 — May 2026",
    details: [
      "HTML, CSS, JavaScript, React and Node.js across a seven-month programme.",
      "Git workflows, API design and testing practices.",
      "Capstone: designed, built and deployed a full-stack product.",
    ],
    stack: ["HTML", "CSS", "JavaScript", "React", "Node.js"],
    skills: ["API design", "Testing", "Git"],
  },
]

export const certifications: string[] = [
  "BACII24",
  "B9Y1 Outstanding",
  "Web Backend",
  "Flutter Development",
]

export const training: string[] = [
  "12th RSA Clerical Officer Exam",
  "AUB KNY",
  "WISE",
]
