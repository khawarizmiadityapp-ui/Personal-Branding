import type { JourneyEntry } from "@/types/portfolio";

/**
 * Verified timeline entries derived from Portofolio_Project_Akhir_Khawarizmi_Indonesia.docx.
 */
export const journeyEntries: JourneyEntry[] = [
  {
    id: "smkn1-ciamis-pplg",
    period: "EDUCATION",
    type: "Education",
    title: "Software & Game Development (PPLG)",
    organization: "SMKN 1 Ciamis · Pengembangan Perangkat Lunak dan Gim",
    summary:
      "Studying software engineering and game development end-to-end—covering business requirements (BRD), entity-relationship modeling (ERD), UI/UX design, implementation, testing, and debugging.",
    highlights: [
      "Applied theoretical foundations directly to practical school and industry-style software systems.",
      "Documented 8 complete final portfolio projects across web, Android mobile, network filtering, and Unity 6 game development.",
    ],
  },
  {
    id: "web-enterprise-systems",
    period: "2026",
    type: "Personal Project",
    title: "Fullstack Web & Operational Systems",
    organization: "Bening Laundry · PT Nusantara ERP · Woosh Admin · Cafe Self-Ordering",
    summary:
      "Engineered four production-oriented Laravel web applications spanning hotel laundry operations with 2FA & BKU finance, ERP executive analytics, API-driven train administration, and QR table-to-kitchen cafe ordering.",
    highlights: [
      "Designed multi-role dashboards, POS workflows, Chart.js analytics, and real-time Kitchen Display Systems (KDS).",
      "Implemented centralized REST API service layers, Eloquent ORM schemas, CSRF protection, and role-based access control.",
    ],
  },
  {
    id: "android-mobile-engineering",
    period: "2026",
    type: "Development",
    title: "Native Android & Network Engineering",
    organization: "Woosh Ticket App · Veloura Music Player · CleanShield DNS Blocker",
    summary:
      "Built three native Kotlin & Jetpack Compose Android applications applying Clean Architecture, MVVM, JWT REST API integration, Android Media3/ExoPlayer, and rootless VpnService DNS filtering.",
    highlights: [
      "Engineered temporary seat-locking & digital QR ticketing in Woosh Mobile connected to a PHP REST API.",
      "Created the reusable Glassroom Compose design system in Veloura and local TUN DNS packet filtering in CleanShield.",
    ],
  },
  {
    id: "unity-game-prototyping",
    period: "2026",
    type: "Milestone",
    title: "Unity 6 & URP Game Prototyping",
    organization: "Formula Racing Mobile (APEX V12)",
    summary:
      "Developed an open-wheel racing prototype in Unity 6 (C# & URP) featuring a Baku-inspired street circuit, 8-speed transmission, DRS/ERS, tire thermal & wear modeling, 5 spline AI rivals, and F1 broadcast telemetry HUD.",
    highlights: [
      "Balanced vehicle handling, spline AI navigation, multi-camera rendering, and touch/keyboard controls in one cohesive loop.",
      "Built a 3D garage livery selector and URP post-processing pipeline for cinematic presentation.",
    ],
  },
];
