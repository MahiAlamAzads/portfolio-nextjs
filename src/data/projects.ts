import { ProjectItem } from "@/types";

export const projectsData: ProjectItem[] = [
  {
    id: "focuslog",
    num: "01",
    title: "FocusLog — Offline-First Work & Timer Suite",
    description:
      "A mobile-first, offline-first productivity and tracking platform featuring scrypt password security, SHA-256 session tokens, MFA authentication, and real-time IndexedDB synchronization with PostgreSQL.",
    image: "/assets/imgs/pages/home-12/sec-2-project-1.webp",
    href: "https://track-my-work-eosin.vercel.app",
    githubUrl: "https://github.com/MahiAlamAzads",
    metricBadge: "⚡ Offline-First Sync",
    tags: [
      { label: "Next.js", isFilled: true },
      { label: "TypeScript" },
      { label: "PostgreSQL" },
      { label: "Prisma" },
      { label: "Zustand" },
    ],
  },
  {
    id: "rabbitmq-task-app",
    num: "02",
    title: "High-Speed Task Transportation System",
    description:
      "Distributed microservices architecture powered by RabbitMQ message queues and Redis pub/sub. Decouples heavy background computations from light real-time updates while maximizing requests-per-second.",
    image: "/assets/imgs/pages/home-12/sec-2-project-2.webp",
    href: "https://github.com/MahiAlamAzads",
    githubUrl: "https://github.com/MahiAlamAzads",
    metricBadge: "🐇 RabbitMQ • 5,400+ RPS",
    tags: [
      { label: "RabbitMQ" },
      { label: "Redis Pub/Sub" },
      { label: "Node.js" },
      { label: "High Concurrency" },
    ],
  },
  {
    id: "meridian-hotel-pms",
    num: "03",
    title: "Meridian Hotel PMS & Booking Engine",
    description:
      "Full-stack property management software with granular role-based access control (RBAC), live room availability calendar, dynamic pricing rules, reservation lifecycle tracking, and financial analytics.",
    image: "/assets/imgs/pages/home-12/sec-2-project-3.webp",
    href: "https://hotel-managment-app123.vercel.app",
    githubUrl: "https://github.com/MahiAlamAzads",
    metricBadge: "🛡️ Granular RBAC & Calendar",
    tags: [
      { label: "Next.js" },
      { label: "Prisma ORM" },
      { label: "PostgreSQL" },
      { label: "Tailwind CSS" },
      { label: "Analytics" },
    ],
  },
  {
    id: "company-vault-env-manager",
    num: "04",
    title: "Company Vault — Encrypted Secrets & Env Manager",
    description:
      "Progressive Web Application (PWA) built for engineering teams to manage encrypted environment variables, deployment tokens, and microservice secrets with client-side cryptographic hashing.",
    image: "/assets/imgs/pages/home-12/sec-2-project-4.webp",
    href: "https://env-manager-pi.vercel.app",
    githubUrl: "https://github.com/MahiAlamAzads",
    metricBadge: "🔐 Client-Side Encrypted",
    tags: [
      { label: "PWA" },
      { label: "TypeScript" },
      { label: "Security" },
      { label: "Docker" },
      { label: "Next.js" },
    ],
  },
];
