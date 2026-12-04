import { ServiceItem } from "@/types";

export const servicesData: ServiceItem[] = [
  {
    id: "backend-microservices",
    num: "01",
    title: "Backend & Microservices Architecture",
    description:
      "Building and maintaining 6+ isolated microservices using Node.js (NestJS, Fastify, Express.js) and Python with API Gateway routing, JWT validation, and secure service-to-service communication.",
    href: "https://github.com/MahiAlamAzads",
    tags: ["NestJS", "Node.js", "Python", "Fastify", "Microservices"],
    isFilledIcon: true,
  },
  {
    id: "enterprise-erp",
    num: "02",
    title: "Enterprise ERP Systems",
    description:
      "End-to-end ERP frontend, backend, and architecture automating manual workflows into one-click processes—supporting 100+ suppliers, 20+ buyers, RBAC, and high-volume monthly orders.",
    href: "https://github.com/MahiAlamAzads",
    tags: ["ERP Systems", "PostgreSQL", "Prisma", "RBAC"],
  },
  {
    id: "ai-voice-integration",
    num: "03",
    title: "AI Integration & Real-Time Voice",
    description:
      "Real-time voice and text agents powered by Google Gemini Live API over WebSockets, backed by role-filtered tools, Zod validation, user confirmation gates, audit logs, and rate limits.",
    href: "https://github.com/MahiAlamAzads",
    tags: ["Google Gemini API", "WebSockets", "Zod", "Audit Logs"],
  },
  {
    id: "caching-edge",
    num: "04",
    title: "High-Speed Caching & Edge Delivery",
    description:
      "Slashing page loads from 5–7s down to 1–2s using Nginx load balancing and caching, Cloudflare edge cache (70–80% cache hit ratio), Redis, and browser-side API caching.",
    href: "https://github.com/MahiAlamAzads",
    tags: ["Nginx", "Cloudflare", "Redis", "Lighthouse"],
  },
  {
    id: "database-modeling",
    num: "05",
    title: "Database Design & Persistence",
    description:
      "Relational schema modeling, query tuning, and transactional integrity across PostgreSQL, MySQL, MongoDB, Redis, and Prisma ORM for business-critical applications.",
    href: "https://github.com/MahiAlamAzads",
    tags: ["PostgreSQL", "Prisma", "Redis", "MySQL", "MongoDB"],
  },
  {
    id: "devops-cicd-testing",
    num: "06",
    title: "Production Infrastructure, CI/CD & Testing",
    description:
      "Dockerized VPS & AWS EC2/S3 deployments with GitHub Actions CI/CD pipelines (2–3 min deploys, 99.95% uptime), automated Jest & Supertest suites, and rollback support.",
    href: "https://github.com/MahiAlamAzads",
    tags: ["Docker", "AWS EC2/S3", "CI/CD", "Jest", "Supertest"],
  },
];
