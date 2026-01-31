import { Project, Experience } from "./types";

export const HERO_CONTENT = {
  name: "Yasher Arafath",
  headline: "Turning User Headaches Into Delightful Experiences",
  subtext: "Hi, I'm Yasher Arafath, a UX / UI Developer",
  mission:
    "I specialize in building complex digital products with a focus on usability and aesthetics.",
};

export const SKILLS_LIST = [
  { name: "UI / UX Design", icon: "figma" },
  { name: "No-Code", icon: "framer" },
  { name: "Graphic Design", icon: "photoshop" },
  { name: "Development", icon: "vscode" },
];

export const CERTIFICATIONS = [
  {
    id: "c1",
    year: "2023",
    index: "01",
    issuer: "IIT, Guwahati",
    title: "DIPLOMA IN UI-UX STRATEGY",
    logo: "https://upload.wikimedia.org/wikipedia/en/1/12/IIT_Guwahati_Logo.svg",
  },
  {
    id: "c2",
    year: "2024",
    index: "02",
    issuer: "Coursera",
    title: "GOOGLE UX CERTIFICATION",
    logo: "https://upload.wikimedia.org/wikipedia/commons/5/53/Google_%22G%22_Logo.svg",
  },
  {
    id: "c3",
    year: "2023",
    index: "03",
    issuer: "Accenture",
    title: "DIGITAL SKILLS UX",
    logo: "https://upload.wikimedia.org/wikipedia/commons/c/cd/Accenture.svg",
  },
];

export const PROJECTS: Project[] = [
  {
    id: "p1",
    title: "Vantara Zoo Diet Module",
    category: "Web App",
    thumbnail:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=800",
    description:
      "An animal nutrition management system for large scale zoo operations.",
    tools: ["Figma", "React", "Node.js"],
    images: [
      "https://images.unsplash.com/photo-1534972195531-d756b9bfa9f2?auto=format&fit=crop&q=80&w=800",
    ],
    fullDescription:
      "Designed a comprehensive diet management module for zoo nutritionists to track animal intake and health metrics.",
    challenge:
      "Managing thousands of unique animal dietary requirements across different species.",
    solution:
      "A modular grid-based interface that allows bulk updates and automated nutritional calculations.",
  },
  {
    id: "p2",
    title: "Funtoo Admin",
    category: "Mobile App Design",
    thumbnail:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800",
    description:
      "Backend management system for a child-friendly entertainment platform.",
    tools: ["Figma", "Flutter"],
    images: [
      "https://images.unsplash.com/photo-1551288049-bbbda5366392?auto=format&fit=crop&q=80&w=800",
    ],
    fullDescription:
      "An administrative panel for managing content, users, and safety protocols for the Funtoo ecosystem.",
    challenge:
      "Providing complex data visualization in a way that is accessible to non-technical staff.",
    solution:
      "Simplified dashboard with card-based metrics and intuitive content management workflows.",
  },
  {
    id: "p3",
    title: "SalesBook CRM App",
    category: "Mobile App Design",
    thumbnail:
      "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&q=80&w=800",
    description:
      "Streamlining sales pipelines for small to medium enterprises.",
    tools: ["Figma", "React Native"],
    images: [
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800",
    ],
    fullDescription:
      "A mobile-first CRM focused on lead tracking and automated follow-ups for sales teams on the move.",
    challenge:
      "Ensuring high usability for fast data entry during field sales calls.",
    solution:
      "One-handed interaction design with large touch targets and voice-to-text notes.",
  },
  {
    id: "p4",
    title: "Rental Management App",
    category: "Mobile App Design",
    thumbnail:
      "https://images.unsplash.com/photo-1512428559083-a40ce10b8857?auto=format&fit=crop&q=80&w=800",
    description: "Comprehensive property management and tenant portal.",
    tools: ["Figma", "Swift"],
    images: [
      "https://images.unsplash.com/photo-1454165205744-3b78555e5572?auto=format&fit=crop&q=80&w=800",
    ],
    fullDescription:
      "A dual-sided app for landlords to manage properties and tenants to pay rent and request maintenance.",
    challenge:
      "Balancing the needs of two distinct user groups within a single cohesive brand.",
    solution:
      "Shared design system with distinct color-coding for tenant and landlord modules.",
  },
  {
    id: "p5",
    title: "Food Management App",
    category: "Mobile App Design",
    thumbnail:
      "https://images.unsplash.com/photo-1512428559083-a40ce10b8857?auto=format&fit=crop&q=80&w=800",
    description: "Comprehensive property management and tenant portal.",
    tools: ["Figma", "Swift"],
    images: [
      "https://images.unsplash.com/photo-1454165205744-3b78555e5572?auto=format&fit=crop&q=80&w=800",
    ],
    fullDescription:
      "A dual-sided app for landlords to manage properties and tenants to pay rent and request maintenance.",
    challenge:
      "Balancing the needs of two distinct user groups within a single cohesive brand.",
    solution:
      "Shared design system with distinct color-coding for tenant and landlord modules.",
  },
  {
    id: "p6",
    title: "Turk App",
    category: "Mobile App Design",
    thumbnail:
      "https://images.unsplash.com/photo-1512428559083-a40ce10b8857?auto=format&fit=crop&q=80&w=800",
    description: "Comprehensive property management and tenant portal.",
    tools: ["Figma", "Swift"],
    images: [
      "https://images.unsplash.com/photo-1454165205744-3b78555e5572?auto=format&fit=crop&q=80&w=800",
    ],
    fullDescription:
      "A dual-sided app for landlords to manage properties and tenants to pay rent and request maintenance.",
    challenge:
      "Balancing the needs of two distinct user groups within a single cohesive brand.",
    solution:
      "Shared design system with distinct color-coding for tenant and landlord modules.",
  },
];

export const STATS = [
  { label: "Years of Experience", value: "3+" },
  { label: "Diverse Projects", value: "20+" },
];

export const EXPERIENCES: Experience[] = [
  {
    id: "exp-1",
    role: "UI/UX Designer",
    company: "FileSure India Private Limited",
    duration: "July 2024 - Present",
    location: "Mumbai, IN (Remote)",
    description:
      "Leading user experience initiatives for secure document management platforms and streamlining complex B2B workflows.",
    stoneColor: "#E40010", // Mario Red
  },
  {
    id: "exp-2",
    role: "UI/UX & Graphics Designer",
    company: "Desun Technology PVT LTD",
    duration: "July 2023 - June 2024",
    location: "Kolkata, IN (On-site)",
    description:
      "Designed high-fidelity healthcare interfaces and marketing assets, focusing on user-centric research and accessibility.",
    stoneColor: "#00A800", // Mario Green
  },
  {
    id: "exp-3",
    role: "UI/UX Designer",
    company: "Futurus",
    duration: "Jan 2023 - June 2023",
    location: "Gurugram, IN (Remote)",
    description:
      "Conceptualized and prototyped innovative digital experiences for emerging technology products.",
    stoneColor: "#F8D800", // Mario Yellow
  },
];
