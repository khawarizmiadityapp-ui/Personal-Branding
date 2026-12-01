import type { SkillGroup } from "@/types/portfolio";

export const skillGroups: SkillGroup[] = [
  {
    id: "frontend",
    index: "01",
    category: "Frontend & UI",
    summary:
      "Responsive web interfaces, modern utility design systems, and interactive dashboards.",
    items: [
      { name: "HTML & CSS", focus: "Semantic structure, responsive layouts & custom styling" },
      { name: "JavaScript (ES6+)", focus: "Interactive UI logic, Chart.js & Canvas 2D rendering" },
      { name: "Tailwind CSS", focus: "Scalable utility-first design systems & dark UI" },
      { name: "Blade & Bootstrap", focus: "Laravel templating & responsive admin interfaces" },
    ],
  },
  {
    id: "backend",
    index: "02",
    category: "Backend & Data",
    summary:
      "Laravel MVC applications, REST API integration, authentication, and relational databases.",
    items: [
      { name: "PHP & Laravel", focus: "Fullstack web apps, Laravel Breeze, 2FA & middleware" },
      { name: "REST API & JWT", focus: "Centralized API service layers, JSON & token auth" },
      { name: "MySQL / MariaDB", focus: "ERD design, Eloquent ORM & transactional schemas" },
      { name: "SQLite & Room", focus: "Local device persistence & DataStore preferences" },
    ],
  },
  {
    id: "mobile",
    index: "03",
    category: "Mobile Development",
    summary:
      "Native Android engineering with Clean Architecture, MVVM, media playback, and network filtering.",
    items: [
      { name: "Kotlin & Jetpack Compose", focus: "Declarative Material 3 & Glassroom Android UI" },
      { name: "Clean Architecture & MVVM", focus: "Coroutines, StateFlow, Retrofit & OkHttp" },
      { name: "Media3 & VpnService", focus: "ExoPlayer background playback & rootless DNS TUN" },
      { name: "Flutter / Dart", focus: "Cross-platform mobile interface development" },
    ],
  },
  {
    id: "programming-game",
    index: "04",
    category: "Programming, Game & Tools",
    summary:
      "Multi-language problem solving, Unity 6 gameplay systems, and modern developer tooling.",
    items: [
      { name: "C# & Unity 6 (URP)", focus: "Vehicle physics, spline AI rivals & mobile HUD" },
      { name: "C++ & Python", focus: "Core algorithms, scripting & backend audio services" },
      { name: "Git, GitHub & Postman", focus: "Version control, API testing & documentation" },
      { name: "VS Code, Android Studio & Laragon", focus: "Daily engineering & build workflows" },
    ],
  },
];
