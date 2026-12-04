import pg from "pg";

const { Pool } = pg;
const pool = new Pool({
  connectionString:
    process.env.DATABASE_URL ||
    "postgresql://mahi:1234@localhost:5432/portfolio_db",
});

async function main() {
  console.log("Updating profile...");
  await pool.query(
    `UPDATE profile SET
      full_name = $1,
      headline_line1 = $2,
      headline_line2 = $3,
      status_text = $4,
      subheadline = $5,
      bio = $6,
      email = $7,
      phone = $8,
      location = $9,
      github_url = $10,
      linkedin_url = $11,
      website_url = $12,
      updated_at = CURRENT_TIMESTAMP
    WHERE id = 1`,
    [
      "Mahi Alam Azad",
      "Software Developer.",
      "Full-Stack & Backend Engineering.",
      "Software Developer @ W. Apparels Ltd. • Open to Opportunities",
      "Full-stack Software Developer with a backend focus, building and maintaining business-critical applications using TypeScript, NestJS, Next.js, and PostgreSQL.",
      "Full-stack Software Developer with a backend focus, building and maintaining business-critical applications using TypeScript, NestJS, Next.js, and PostgreSQL. Experienced in ERP development, microservices architecture, AI integration, and production infrastructure.",
      "mahialamazad.bd@gmail.com",
      "+880 1799 668506",
      "Rangpur, Bangladesh",
      "https://github.com/MahiAlamAzads",
      "https://www.linkedin.com/in/mahialamazad",
      "https://mahialamazad.com",
    ]
  );

  console.log("Updating projects...");
  await pool.query("DELETE FROM projects");
  const projects = [
    {
      num: "01",
      title: "Agentic Dealership Management System",
      description:
        "Built real-time voice (Gemini Live API over WebSockets) and text control in Bangla, Banglish, and English, backed by 34 role-filtered tools. Secured AI actions with Zod validation, permission checks, user confirmation for all 15 data-changing tools, audit logs, and rate limits.",
      image: "/assets/imgs/pages/home-12/sec-2-project-1.webp",
      href: "https://agentic-inventory.kiswab.com",
      github_url: "https://github.com/MahiAlamAzads",
      metric_badge: "🎙️ Gemini Live API • 34 Tools",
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
      display_order: 1,
    },
    {
      num: "02",
      title: "KISWAB — E-commerce Web Application",
      description:
        "Built a Next.js and NestJS e-commerce platform with automated shipping and WhatsApp Business auto-replies. Cut page loads from 5–7 s to 1–2 s (images included, no external image hosting) using Nginx load balancing and caching, Cloudflare, Redis, and browser-side API caching; 70–80% of requests served from Cloudflare cache, verified with Lighthouse, real browser requests, and htop.",
      image: "/assets/imgs/pages/home-12/sec-2-project-2.webp",
      href: "https://kiswab.com",
      github_url: "https://github.com/MahiAlamAzads",
      metric_badge: "⚡ 1–2s Load • 70–80% Edge Cache",
      tags: [
        { label: "Next.js", isFilled: true },
        { label: "NestJS" },
        { label: "Nginx" },
        { label: "Cloudflare" },
        { label: "Redis" },
      ],
      display_order: 2,
    },
    {
      num: "03",
      title: "APIHub — Microservices API Platform",
      description:
        "Built and maintain 6+ microservices using Node.js (NestJS) and Python; manage API Gateway routing, JWT validation, secure service-to-service authentication, inter-service communication, failure handling, and service isolation.",
      image: "/assets/imgs/pages/home-12/sec-2-project-3.webp",
      href: "https://apihub.kiswab.com",
      github_url: "https://github.com/MahiAlamAzads",
      metric_badge: "🔗 6+ Microservices & Gateway",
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
      display_order: 3,
    },
    {
      num: "04",
      title: "MessKhata — Mess Management System",
      description:
        "Built shared-expense platform for balances, expenses, deposits, fines, and billing cycles, with admin authentication and monthly PDF/Excel reports.",
      image: "/assets/imgs/pages/home-12/sec-2-project-4.webp",
      href: "https://mess.kiswab.com",
      github_url: "https://github.com/MahiAlamAzads",
      metric_badge: "📊 PDF/Excel Billing Cycles",
      tags: [
        { label: "Next.js", isFilled: true },
        { label: "TypeScript" },
        { label: "Tailwind CSS" },
        { label: "PostgreSQL" },
        { label: "Prisma" },
      ],
      display_order: 4,
    },
  ];

  for (const p of projects) {
    await pool.query(
      `INSERT INTO projects (num, title, description, image, href, github_url, metric_badge, tags, display_order)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)`,
      [
        p.num,
        p.title,
        p.description,
        p.image,
        p.href,
        p.github_url,
        p.metric_badge,
        JSON.stringify(p.tags),
        p.display_order,
      ]
    );
  }

  console.log("Updating services...");
  await pool.query("DELETE FROM services");
  const services = [
    {
      num: "01",
      title: "Backend & Microservices Architecture",
      description:
        "Building and maintaining 6+ isolated microservices using Node.js (NestJS, Fastify, Express.js) and Python with API Gateway routing, JWT validation, and secure service-to-service communication.",
      href: "https://github.com/MahiAlamAzads",
      tags: ["NestJS", "Node.js", "Python", "Fastify", "Microservices"],
      is_filled_icon: true,
      display_order: 1,
    },
    {
      num: "02",
      title: "Enterprise ERP Systems",
      description:
        "End-to-end ERP frontend, backend, and architecture automating manual workflows into one-click processes—supporting 100+ suppliers, 20+ buyers, RBAC, and high-volume monthly orders.",
      href: "https://github.com/MahiAlamAzads",
      tags: ["ERP Systems", "PostgreSQL", "Prisma", "RBAC"],
      is_filled_icon: false,
      display_order: 2,
    },
    {
      num: "03",
      title: "AI Integration & Real-Time Voice",
      description:
        "Real-time voice and text agents powered by Google Gemini Live API over WebSockets, backed by role-filtered tools, Zod validation, user confirmation gates, audit logs, and rate limits.",
      href: "https://github.com/MahiAlamAzads",
      tags: ["Google Gemini API", "WebSockets", "Zod", "Audit Logs"],
      is_filled_icon: false,
      display_order: 3,
    },
    {
      num: "04",
      title: "High-Speed Caching & Edge Delivery",
      description:
        "Slashing page loads from 5–7s down to 1–2s using Nginx load balancing and caching, Cloudflare edge cache (70–80% cache hit ratio), Redis, and browser-side API caching.",
      href: "https://github.com/MahiAlamAzads",
      tags: ["Nginx", "Cloudflare", "Redis", "Lighthouse"],
      is_filled_icon: false,
      display_order: 4,
    },
    {
      num: "05",
      title: "Database Design & Persistence",
      description:
        "Relational schema modeling, query tuning, and transactional integrity across PostgreSQL, MySQL, MongoDB, Redis, and Prisma ORM for business-critical applications.",
      href: "https://github.com/MahiAlamAzads",
      tags: ["PostgreSQL", "Prisma", "Redis", "MySQL", "MongoDB"],
      is_filled_icon: false,
      display_order: 5,
    },
    {
      num: "06",
      title: "Production Infrastructure, CI/CD & Testing",
      description:
        "Dockerized VPS & AWS EC2/S3 deployments with GitHub Actions CI/CD pipelines (2–3 min deploys, 99.95% uptime), automated Jest & Supertest suites, and rollback support.",
      href: "https://github.com/MahiAlamAzads",
      tags: ["Docker", "AWS EC2/S3", "CI/CD", "Jest", "Supertest"],
      is_filled_icon: false,
      display_order: 6,
    },
  ];

  for (const s of services) {
    await pool.query(
      `INSERT INTO services (num, title, description, href, tags, is_filled_icon, display_order)
       VALUES ($1, $2, $3, $4, $5, $6, $7)`,
      [
        s.num,
        s.title,
        s.description,
        s.href,
        JSON.stringify(s.tags),
        s.is_filled_icon,
        s.display_order,
      ]
    );
  }

  console.log("Database synced with resume successfully.");
  await pool.end();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
