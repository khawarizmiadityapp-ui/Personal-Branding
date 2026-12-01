import type { ProfileData } from "@/types/portfolio";

export const profile: ProfileData = {
  name: "Khawarizmi Aditya Pratama Putra",
  shortName: "Khawarizmi Aditya",
  initials: "KAPP",
  role: "Software Developer | Web, Mobile & Game Application Developer",
  heroHeadline: "CREATING DIGITAL EXPERIENCES.",
  heroSubheadline:
    "Software Developer building Laravel web systems, Kotlin & Jetpack Compose Android apps, REST API integrations, and Unity 6 game prototypes.",
  location: "Ciamis, Indonesia",
  availability: "Open to collaboration & software engineering opportunities",
  portrait: {
    src: "/images/profile/developer-portrait.png",
    alt: "Portrait of Khawarizmi Aditya Pratama Putra",
    caption: "KHAWARIZMI ADITYA PRATAMA PUTRA // PPLG SMKN 1 CIAMIS",
  },
  about: {
    eyebrow: "02 // ABOUT ME",
    lead: "Engineering web systems, Android applications, and interactive software with structured data and responsive craft.",
    paragraphs: [
      "I am Khawarizmi Aditya Pratama Putra, a Software Engineering & Game Development (PPLG) student at SMKN 1 Ciamis with hands-on experience building Laravel web applications, Kotlin & Jetpack Compose Android apps, REST API integrations, and Unity 6 game prototypes.",
      "Across eight end-to-end projects—spanning hotel laundry operations, ERP dashboards, train ticketing ecosystems, QR cafe self-ordering, music streaming, local DNS VPN filtering, and formula racing—I focus on real functionality, clean data structure, responsive interfaces, and systematic problem-solving.",
      "My workflow covers the full software lifecycle: requirements planning (BRD), database design (ERD), modular architecture, implementation, testing, and debugging.",
    ],
    education: {
      label: "Educational Background",
      value: "SMKN 1 Ciamis — PPLG",
      note: "Pengembangan Perangkat Lunak dan Gim (Software & Game Development) · NIS 242510628.",
    },
    focusAreas: [
      "Web Development (Laravel & REST API)",
      "Mobile Development (Kotlin & Jetpack Compose)",
      "UI/UX Design & Responsive Interfaces",
      "API Integration & Database Design",
      "Game Development (Unity 6 & C#)",
    ],
    traits: [
      {
        label: "End-to-End Engineering",
        description:
          "Experienced from BRD & ERD planning through fullstack implementation, API integration, testing, and debugging.",
      },
      {
        label: "Structured Architecture",
        description:
          "Applying Clean Architecture, MVVM, service layers, and role-based modular design so systems remain maintainable.",
      },
      {
        label: "Responsive & Intentional UI",
        description:
          "Balancing visual polish—from executive dashboards to Glassroom UI—with clarity, usability, and performance.",
      },
    ],
  },
  philosophy: {
    headline: "CRAFTED WITH PRECISION. BUILT TO ENDURE.",
    subheadline:
      "Principles shaped through building real web, mobile, network, and game engineering projects from scratch.",
    pillars: [
      {
        index: "01",
        title: "Continuous Learning",
        statement:
          "Expanding across Laravel, Kotlin, local VPN networking, and Unity 6—continuously sharpening architecture, security, and performance.",
      },
      {
        index: "02",
        title: "Systematic Problem Solving",
        statement:
          "Translating real operational needs into structured BRDs, ERDs, and clean implementations before writing production code.",
      },
      {
        index: "03",
        title: "Attention to Detail",
        statement:
          "Data consistency, authentication flows, responsive breakpoints, and edge-case handling define dependable software.",
      },
      {
        index: "04",
        title: "Maintainable Architecture",
        statement:
          "Separating UI, domain logic, API services, and storage layers so every project stays readable and scalable for other developers.",
      },
      {
        index: "05",
        title: "Useful Digital Experiences",
        statement:
          "Visual craft exists to make complex workflows—POS, ERP, ticketing, and DNS filtering—fast and intuitive to use.",
      },
      {
        index: "06",
        title: "Creativity Through Technology",
        statement:
          "Combining engineering rigor with creative interfaces like Glassroom UI, Canvas 2D reels, and 3D racing telemetry.",
      },
    ],
  },
  contact: {
    heading: "LET'S BUILD SOMETHING MEANINGFUL.",
    invitation:
      "Available for web and mobile development projects, API integration, creative technical collaborations, and software engineering opportunities.",
    emailPlaceholder: "khawarizmiadityapp@gmail.com",
    socials: [
      {
        label: "GitHub",
        handle: "@khawarizmiadityapp-ui",
        href: "https://github.com/khawarizmiadityapp-ui",
        placeholder: "github.com/khawarizmiadityapp-ui",
      },
      {
        label: "Instagram",
        handle: "@rizmidicaprio_",
        href: "https://www.instagram.com/rizmidicaprio_/",
        placeholder: "instagram.com/rizmidicaprio_",
      },
      {
        label: "WhatsApp",
        handle: "+62 857-9812-5862",
        href: "https://wa.me/6285798125862",
        placeholder: "+62 857-9812-5862",
      },
      {
        label: "LinkedIn",
        handle: "Add your LinkedIn profile URL",
        placeholder: "linkedin.com/in/your-profile",
      },
    ],
  },
};
