import type { Project, ProjectCategory } from "@/types/portfolio";

export const PROJECT_CATEGORIES: readonly ("All" | ProjectCategory)[] = [
  "All",
  "Web Development",
  "Mobile Development",
  "Game Development",
] as const;

/**
 * Verified project portfolio sourced from Portofolio_Project_Akhir_Khawarizmi_Indonesia.docx.
 */
export const projects: Project[] = [
  {
    slug: "bening-laundry",
    title: "Bening Laundry — Hotel Laundry System",
    category: "Web Development",
    year: "2026",
    description:
      "Operational and financial management web system for Bening Laundry at SMKN 1 Ciamis, covering multi-role POS, station-based workflow tracking, 2FA security, BKU accounting, and customer tracking.",
    overview:
      "Developed to digitalize Bening Laundry operations at SMKN 1 Ciamis by unifying customer records, multi-service POS transactions, station-based laundry progress, general cash book (BKU) finance, consumable inventory, and WhatsApp customer communication.",
    objectives: [
      "Replace manual record-keeping with structured multi-role dashboards for Super Admin, Admin, Staff, and Customers.",
      "Track laundry progress transparently across operational stations (received, washing, drying, ironing, packing, ready, completed).",
      "Provide Google Authenticator 6-digit OTP (2FA), BKU financial records, inventory stock adjustments, and self-service customer order tracking.",
    ],
    thumbnail: "/images/projects/bening-laundry.webp",
    gallery: ["/images/projects/bening-laundry.webp"],
    technologies: ["PHP", "Laravel", "Tailwind CSS", "MySQL", "Google 2FA"],
    challenge:
      "Managing a complex operational workflow involving multiple user roles, sequential laundry stations, financial bookkeeping, and stock approvals without overwhelming daily staff.",
    solution:
      "Separated role-based access control, grouped functional modules cleanly (POS, stations, BKU, inventory, tracking), and built consistent reusable UI components across dashboards.",
    results:
      "Role: Fullstack Developer & Project Manager — delivered an end-to-end Laravel operational system with thermal/digital receipt support, 2FA admin protection, and customer self-tracking.",
    github: "https://github.com/khawarizmiadityapp-ui/LAUNDRY-HOTEL-SMKN-1-CIAMIS",
    featured: true,
  },
  {
    slug: "pt-nusantara-erp",
    title: "PT Nusantara ERP System",
    category: "Web Development",
    year: "2026",
    description:
      "Executive dashboard and warehouse information system for PT Distribusi Buku dan Alat Tulis Nusantara featuring interactive Chart.js analytics, modular navigation, and quick actions.",
    overview:
      "Designed as a centralized enterprise information interface covering master data, suppliers, customers, sales, purchasing, warehouse operations, SOPs, reports, and user management in one structured dashboard.",
    objectives: [
      "Surface key business metrics (inventory, suppliers, customers, sales, incoming/outgoing goods, returns, and purchase orders) at a glance.",
      "Visualize 6-month sales trends and top-selling products with interactive Chart.js charts, year selectors, and tooltips.",
      "Implement secure Laravel authentication with bcrypt hashing, CSRF protection, session management, Eloquent ORM, and Blade auto-escaping.",
    ],
    thumbnail: "/images/projects/pt-nusantara-erp.webp",
    gallery: ["/images/projects/pt-nusantara-erp.webp"],
    technologies: ["PHP 8.2+", "Laravel 11", "Blade", "Tailwind CSS", "Chart.js", "MySQL"],
    challenge:
      "Presenting dense enterprise metrics and multi-department modules in a single executive dashboard without hurting visual hierarchy or readability.",
    solution:
      "Organized information by priority using modular sidebar grouping, focused KPI cards, interactive trend charts, and direct quick-action shortcuts (add item, create invoice, stock opname).",
    results:
      "Role: Web Developer — built a responsive Laravel 11 ERP dashboard foundation with clear roadmap separation for extended enterprise modules.",
    github: "https://github.com/khawarizmiadityapp-ui/Web-PT-Buku",
    featured: true,
  },
  {
    slug: "woosh-admin",
    title: "Woosh Admin Dashboard",
    category: "Web Development",
    year: "2026",
    description:
      "Administrator web dashboard for managing the Woosh train ticketing ecosystem, integrated with a centralized PHP REST API for users, schedules, bookings, transactions, and QR tickets.",
    overview:
      "Serves as the administrative control center for the Woosh ticketing platform. Built with Laravel 11 acting as an API client communicating exclusively through a structured PHP REST API backed by MySQL.",
    objectives: [
      "Centralize monitoring for user accounts, train schedules (full CRUD), booking statuses, payment transactions, and digital QR tickets.",
      "Decouple database access by routing all GET, POST, PUT, and DELETE operations through a dedicated HTTP API service layer with timeout and error handling.",
      "Protect administrative routes with session-based authentication, middleware guards, CSRF protection, and input validation.",
    ],
    thumbnail: "/images/projects/woosh-admin.webp",
    gallery: ["/images/projects/woosh-admin.webp"],
    technologies: ["PHP", "Laravel 11", "Tailwind CSS 4", "Blade", "Vite", "REST API", "MySQL"],
    challenge:
      "Maintaining consistent, resilient data synchronization between the Laravel admin interface and external PHP REST API endpoints.",
    solution:
      "Centralized all API communication inside a dedicated service layer so controllers stay clean and JSON parsing, timeouts, and error states are handled uniformly.",
    results:
      "Role: Fullstack Web Developer — delivered a unified admin console with revenue summaries, Rupiah transaction formatting, status filtering, and QR ticket inspection.",
    github: "https://github.com/khawarizmiadityapp-ui/Web-Whoosh",
    featured: true,
  },
  {
    slug: "whoosh",
    title: "Woosh Ticket App (Mobile)",
    category: "Mobile Development",
    year: "2026",
    description:
      "Native Android ticketing app built with Kotlin, Jetpack Compose, Clean Architecture, and MVVM for train schedule search, temporary seat locking, multi-passenger booking, and QR digital tickets.",
    overview:
      "Developed as the Android client for the Woosh ticketing ecosystem, integrating with a JWT-authenticated PHP REST API to deliver an end-to-end mobile booking journey from account registration to digital QR boarding tickets.",
    objectives: [
      "Enable route and schedule search by origin/destination stations, date, and passenger count with real-time seat availability.",
      "Support seat class selection with temporary seat locking to prevent double-booking conflicts during checkout.",
      "Provide multi-passenger booking, booking history, payment status tracking, and retrievable digital QR tickets.",
    ],
    thumbnail: "/images/projects/woosh-mobile.webp",
    gallery: ["/images/projects/woosh-mobile.webp"],
    technologies: ["Kotlin", "Jetpack Compose", "Clean Architecture", "MVVM", "JWT", "REST API"],
    challenge:
      "Keeping mobile UI state synchronized with live backend changes across seat locks, multi-passenger bookings, and payment confirmations.",
    solution:
      "Applied Clean Architecture and MVVM with clear domain/data models, JWT Authorization headers, and structured API repository boundaries.",
    results:
      "Role: Mobile Developer / API Integration — delivered a cohesive Android booking client connected to the same REST API ecosystem as the Woosh Admin Dashboard.",
    github: "https://github.com/khawarizmiadityapp-ui/Mobile-Whoosh",
    featured: true,
  },
  {
    slug: "cafe-self-ordering",
    title: "Cafe Self-Ordering System",
    category: "Web Development",
    year: "2026",
    description:
      "Web-based cafe self-ordering and operational platform connecting table QR code ordering, Cashier/POS (cash & QRIS), and a real-time Kitchen Display System (KDS).",
    overview:
      "Built to reduce cashier queues by letting customers scan table-linked QR codes to browse menus and place orders directly, while giving admins, cashiers, and kitchen staff dedicated operational portals.",
    objectives: [
      "Enable table-specific QR code digital menu browsing and self-ordering without queuing at the counter.",
      "Provide a Cashier/POS portal supporting cash and QRIS payments, receipt printing, and order archiving.",
      "Connect orders directly to a real-time Kitchen Display System (KDS) alongside menu, table, staff, and sales report management.",
    ],
    thumbnail: "/images/projects/cafe-self-ordering.webp",
    gallery: ["/images/projects/cafe-self-ordering.webp"],
    technologies: ["PHP", "Laravel", "Blade", "Tailwind CSS", "MySQL"],
    challenge:
      "Connecting customer ordering, cashier payment verification, and kitchen preparation seamlessly without making the checkout flow tedious.",
    solution:
      "Separated dedicated portals by operational role and used structured order status transitions as the real-time bridge between table, cashier, and kitchen.",
    results:
      "Role: Web Developer — built a responsive multi-portal Laravel system streamlining end-to-end cafe order fulfillment.",
    github: "https://github.com/khawarizmiadityapp-ui/Cafe-Self-Ordering",
    featured: true,
  },
  {
    slug: "veloura",
    title: "Veloura — Glassroom Music Player",
    category: "Mobile Development",
    year: "2026",
    description:
      "Android music player pairing a custom 'Glassroom' glassmorphism Compose design system with Android Media3/ExoPlayer background playback, Spotify playlist import, and a Python audio backend.",
    overview:
      "Combines an expressive frosted-glass Android interface (GlassCard, GlassMiniPlayer, GlassSearchBar, GlassSkeleton) built in Kotlin & Jetpack Compose with Media3/ExoPlayer playback, local SQLite/DataStore persistence, and a decoupled Python audio resolution backend.",
    objectives: [
      "Build a cohesive reusable Glassroom UI component library in Jetpack Compose & Material 3.",
      "Deliver full background playback via MediaSessionService with queue, shuffle, repeat, lock-screen controls, audio focus, and noisy-event handling.",
      "Support Spotify playlist URL import, local playlists/favorites/history, and curated fallback streaming when the backend is offline.",
    ],
    thumbnail: "/images/projects/veloura.webp",
    gallery: ["/images/projects/veloura.webp"],
    technologies: [
      "Kotlin",
      "Jetpack Compose",
      "Material 3",
      "Media3 / ExoPlayer",
      "Retrofit",
      "SQLite",
      "Python",
    ],
    challenge:
      "Combining a consistent custom glassmorphism UI system with a stateful background audio engine and dynamic backend stream resolution.",
    solution:
      "Separated UI, domain, data, and playback layers using Clean Architecture/MVVM alongside reusable Compose Glassroom primitives and offline demo fallback streams.",
    results:
      "Role: Android Developer / UI Developer / Backend Integration — delivered a modern music streaming client with lock-screen media controls and Spotify playlist import.",
    github: "https://github.com/khawarizmiadityapp-ui/veloura",
    featured: true,
  },
  {
    slug: "cleanshield",
    title: "CleanShield — Local DNS Blocker",
    category: "Mobile Development",
    year: "2026",
    description:
      "Rootless Android ad & tracker blocker using local Android VpnService TUN DNS filtering, community blocklist subscriptions, SAF local list import, allowlists, and a live DNS query inspector.",
    overview:
      "Filters advertising and tracking DNS requests directly on-device without root access by routing DNS queries through a local Android VpnService TUN interface, matching against local allowlist/blocklist rules, and forwarding permitted queries to upstream DNS (AdGuard DNS).",
    objectives: [
      "Implement two-layer rootless DNS filtering with allowlist priority, community filter subscriptions (OISD, AdGuard, StevenBlack, Peter Lowe), and SAF file import.",
      "Provide a live DNS query inspector logging BLOCKED, FORWARDED, and FAILED statuses with response time and matching rule reasons.",
      "Design a cohesive Liquid Glass Material 3 / Jetpack Compose interface backed by Room (SQLite) and Jetpack DataStore.",
    ],
    thumbnail: "/images/projects/cleanshield.webp",
    gallery: ["/images/projects/cleanshield.webp"],
    technologies: [
      "Kotlin",
      "Jetpack Compose",
      "Android VpnService",
      "Coroutines & Flow",
      "Room (SQLite)",
      "Java NIO",
    ],
    challenge:
      "Parsing and forwarding DNS packets reliably through a local VPN TUN interface without causing upstream DNS queries to loop back into the VPN tunnel.",
    solution:
      "Modularized packet parsing, domain rule matching, allowlist/blocklist evaluation, and DNS forwarding using protected sockets for clean upstream resolution.",
    results:
      "Role: Android Developer / UI Developer / Network Filtering — built a transparent, modular rootless DNS filtering app with real-time inspection logs.",
    github: "https://github.com/khawarizmiadityapp-ui/Cleanshield",
    featured: true,
  },
  {
    slug: "formula-1-racing",
    title: "Formula Racing Mobile (APEX V12)",
    category: "Game Development",
    year: "2026",
    description:
      "Unity 6 & URP open-wheel racing prototype featuring a Baku-inspired street circuit, 8-speed transmission, DRS/ERS, tire thermal & wear simulation, 5 spline AI rivals, multi-camera, and F1 broadcast HUD.",
    overview:
      "An open-wheel racing game prototype built with Unity 6 and Universal Render Pipeline (URP) combining responsive mobile touch & keyboard controls, a Baku-inspired street circuit, 5 AI rivals, 3D garage livery selection, and broadcast-style race telemetry.",
    objectives: [
      "Implement 8-speed manual/auto transmission, arcade Rigidbody handling with WheelCollider/raycast suspension options, DRS, ERS, and engine modes.",
      "Simulate per-wheel tire temperatures, grip, and wear across Soft, Medium, Hard, Intermediate, and Wet compounds.",
      "Build spline-based AI rivals with braking zones and obstacle recovery, multi-camera views (Cockpit, T-Cam, Chase), and an F1 broadcast HUD.",
    ],
    thumbnail: "/images/projects/formula-1-racing.webp",
    gallery: ["/images/projects/formula-1-racing.webp"],
    technologies: ["C#", "Unity 6", "URP", "Rigidbody / Raycast", "AI Spline", "Android"],
    challenge:
      "Coordinating vehicle physics, AI racing-line navigation, multi-camera rendering, broadcast telemetry HUD, and mobile touch controls inside a single smooth gameplay loop.",
    solution:
      "Decoupled vehicle physics, AI navigation, camera/mirror render optimization, and HUD telemetry into modular gameplay components layered cleanly over the core race loop.",
    results:
      "Role: Game Developer / Gameplay Programmer / UI & Mobile Controls — produced a playable Unity 6 URP racing prototype with 3D garage, livery selection, and full telemetry HUD.",
    github: "https://github.com/khawarizmiadityapp-ui/formula1racing",
    featured: true,
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getRelatedProjects(currentSlug: string, limit = 3): Project[] {
  return projects.filter((project) => project.slug !== currentSlug).slice(0, limit);
}

/**
 * Derive spiral gallery items directly from centralized project data (max 20 photos).
 */
export interface SpiralProjectPhoto {
  id: string;
  src: string;
  title: string;
  category: ProjectCategory;
  year: string;
  slug: string;
  frameLabel: string;
  description: string;
  technologies: string[];
  github?: string;
}

export const MAX_SPIRAL_PHOTOS = 20;

export function getSpiralGalleryPhotos(maxItems: number = MAX_SPIRAL_PHOTOS): SpiralProjectPhoto[] {
  const clampedMax = Math.max(1, Math.min(maxItems, MAX_SPIRAL_PHOTOS));
  const frames: SpiralProjectPhoto[] = [];

  for (const project of projects) {
    const sources = project.gallery.length > 0 ? project.gallery : [project.thumbnail];
    sources.forEach((src, frameIndex) => {
      if (frames.length < clampedMax) {
        frames.push({
          id: `${project.slug}-frame-${frameIndex + 1}`,
          src,
          title: project.title,
          category: project.category,
          year: project.year,
          slug: project.slug,
          frameLabel: `FRAME ${String(frameIndex + 1).padStart(2, "0")}`,
          description: project.description,
          technologies: project.technologies,
          github: project.github,
        });
      }
    });
  }

  return frames;
}
