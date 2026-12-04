import { ProjectItem } from "@/types";

export const projectsData: ProjectItem[] = [
  {
    id: "agentic-dealership",
    num: "01",
    title: "Agentic Dealership Management System",
    description:
      "Built real-time voice (Gemini Live API over WebSockets) and text control in Bangla, Banglish, and English, backed by 34 role-filtered tools. Secured AI actions with Zod validation, permission checks, user confirmation for all 15 data-changing tools, audit logs, and rate limits.",
    image: "/assets/imgs/pages/home-12/sec-2-project-1.webp",
    href: "https://agentic-inventory.kiswab.com",
    githubUrl: "https://github.com/MahiAlamAzads",
    metricBadge: "🎙️ Gemini Live API • 34 Tools",
    tags: [
      { label: "Next.js", isFilled: true },
      { label: "NestJS" },
      { label: "PostgreSQL" },
      { label: "Prisma" },
      { label: "Redis" },
      { label: "Google Gemini API" },
      { label: "WebSockets" },
      { label: "Zod" },
    ],
  },
  {
    id: "kiswab-ecommerce",
    num: "02",
    title: "KISWAB — E-commerce Web Application",
    description:
      "Built a Next.js and NestJS e-commerce platform with automated shipping and WhatsApp Business auto-replies. Cut page loads from 5–7 s to 1–2 s (images included, no external image hosting) using Nginx load balancing and caching, Cloudflare, Redis, and browser-side API caching; 70–80% of requests served from Cloudflare cache, verified with Lighthouse, real browser requests, and htop.",
    image: "/assets/imgs/pages/home-12/sec-2-project-2.webp",
    href: "https://kiswab.com",
    githubUrl: "https://github.com/MahiAlamAzads",
    metricBadge: "⚡ 1–2s Load • 70–80% Edge Cache",
    tags: [
      { label: "Next.js", isFilled: true },
      { label: "NestJS" },
      { label: "Nginx" },
      { label: "Cloudflare" },
      { label: "Redis" },
    ],
  },
  {
    id: "apihub-microservices",
    num: "03",
    title: "APIHub — Microservices API Platform",
    description:
      "Built and maintain 6+ microservices using Node.js (NestJS) and Python; manage API Gateway routing, JWT validation, secure service-to-service authentication, inter-service communication, failure handling, and service isolation.",
    image: "/assets/imgs/pages/home-12/sec-2-project-3.webp",
    href: "https://apihub.kiswab.com",
    githubUrl: "https://github.com/MahiAlamAzads",
    metricBadge: "🔗 6+ Microservices & Gateway",
    tags: [
      { label: "Node.js", isFilled: true },
      { label: "NestJS" },
      { label: "Python" },
      { label: "PostgreSQL" },
      { label: "JWT" },
      { label: "API Gateway" },
      { label: "Microservices" },
      { label: "Next.js" },
    ],
  },
  {
    id: "messkhata",
    num: "04",
    title: "MessKhata — Mess Management System",
    description:
      "Built shared-expense platform for balances, expenses, deposits, fines, and billing cycles, with admin authentication and monthly PDF/Excel reports.",
    image: "/assets/imgs/pages/home-12/sec-2-project-4.webp",
    href: "https://mess.kiswab.com",
    githubUrl: "https://github.com/MahiAlamAzads",
    metricBadge: "📊 PDF/Excel Billing Cycles",
    tags: [
      { label: "Next.js", isFilled: true },
      { label: "TypeScript" },
      { label: "Tailwind CSS" },
      { label: "PostgreSQL" },
      { label: "Prisma" },
    ],
  },
];
