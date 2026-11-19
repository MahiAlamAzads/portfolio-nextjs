import { ServiceItem } from "@/types";

export const servicesData: ServiceItem[] = [
  {
    id: "fullstack-nextjs",
    num: "01",
    title: "Full-Stack Web Development",
    description:
      "Modern, responsive, production-ready web applications built with Next.js, React, and TypeScript. Seamless Server/Client component architecture, clean layouts, and top-tier SEO.",
    href: "https://github.com/MahiAlamAzads",
    tags: ["Next.js", "React 19", "TypeScript", "Tailwind CSS"],
    isFilledIcon: true,
  },
  {
    id: "high-perf-api",
    num: "02",
    title: "High-Performance Backend & APIs",
    description:
      "Engineered for high concurrency and maximum Requests-Per-Second (RPS). Resilient RESTful and WebSocket microservices using Node.js, Express, and NestJS with defensive rate-limiting.",
    href: "https://github.com/MahiAlamAzads",
    tags: ["Node.js", "Express.js", "NestJS", "Max RPS"],
  },
  {
    id: "database-modeling",
    num: "03",
    title: "Database Engineering & ORM",
    description:
      "Relational schema modeling, indexing, query optimization, and migration workflows using PostgreSQL, Prisma ORM, MySQL, and MongoDB. Structured for strict data integrity.",
    href: "https://github.com/MahiAlamAzads",
    tags: ["PostgreSQL", "Prisma ORM", "MongoDB", "MySQL"],
  },
  {
    id: "caching-queues",
    num: "04",
    title: "Multi-Layer Caching & Message Queues",
    description:
      "Drastically cut down latency with Redis caching layers, background job queues with RabbitMQ, and Cloudflare Edge caching for ultra-responsive user experiences.",
    href: "https://github.com/MahiAlamAzads",
    tags: ["Redis", "RabbitMQ", "Cloudflare", "Edge Computing"],
  },
  {
    id: "enterprise-erp",
    num: "05",
    title: "Enterprise ERP & SaaS Solutions",
    description:
      "Store and inventory management software, clinic and school management applications, granular role-based permissions (RBAC), and mission-critical internal business platforms.",
    href: "https://github.com/MahiAlamAzads",
    tags: ["ERP Systems", "RBAC", "Store Management", "SaaS"],
  },
  {
    id: "devops-vps",
    num: "06",
    title: "DevOps & Cloud VPS Deployment",
    description:
      "End-to-end Linux VPS configuration, Docker container orchestration, Nginx reverse proxy tuning, SSL certification, and automated deployment pipelines on Vercel and cloud hosts.",
    href: "https://github.com/MahiAlamAzads",
    tags: ["Docker", "Linux VPS", "Nginx", "CI/CD"],
  },
];
