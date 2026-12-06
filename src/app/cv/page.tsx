import React from "react";
import type { Metadata } from "next";
import { NavigationShell } from "@/components/layout/NavigationShell";
import { Footer } from "@/components/layout/Footer";
import { CvActions } from "@/components/cv/CvActions";
import { getProfile } from "@/lib/queries";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "CV / Resume — Mahi Alam Azad | Software Developer",
  description:
    "Curriculum Vitae of Mahi Alam Azad — Full-Stack Software Developer with a backend focus in TypeScript, NestJS, Next.js, PostgreSQL, ERP systems, and microservices.",
};

export default async function CvPage() {
  const profile = await getProfile();

  return (
    <>
      <div className="no-print">
        <NavigationShell />
      </div>

      <main className="google-main cv-page-main" style={{ paddingTop: "120px", paddingBottom: "88px" }}>
        <div className="container" style={{ maxWidth: "900px" }}>
          <CvActions />

          <article className="google-card cv-document">
            {/* CV Header */}
            <header className="cv-doc-header">
              <div className="d-flex flex-column flex-md-row align-items-start align-items-md-center justify-content-between gap-3">
                <div>
                  <h1 className="cv-doc-name mb-1">Mahi Alam Azad</h1>
                  <p className="cv-doc-role mb-0">
                    Software Developer | Full-Stack &amp; Backend Engineering
                  </p>
                </div>
                <span className="google-live-badge no-print">
                  <span className="google-live-dot" /> Open to Opportunities
                </span>
              </div>

              <div className="cv-doc-contact-row mt-3">
                <span>+880 1799 668506</span>
                <span aria-hidden="true">&bull;</span>
                <span>Rangpur, Bangladesh</span>
                <span aria-hidden="true">&bull;</span>
                <a href="mailto:mahialamazad.bd@gmail.com">mahialamazad.bd@gmail.com</a>
                <span aria-hidden="true">&bull;</span>
                <a href="https://linkedin.com/in/mahialamazad" target="_blank" rel="noopener noreferrer">
                  linkedin.com/in/mahialamazad
                </a>
                <span aria-hidden="true">&bull;</span>
                <a href="https://github.com/MahiAlamAzads" target="_blank" rel="noopener noreferrer">
                  github.com/MahiAlamAzads
                </a>
                <span aria-hidden="true">&bull;</span>
                <a href="https://mahialamazad.com" target="_blank" rel="noopener noreferrer">
                  mahialamazad.com
                </a>
              </div>
            </header>

            {/* Professional Summary */}
            <section className="cv-doc-section">
              <h2 className="cv-doc-heading">Professional Summary</h2>
              <p className="cv-doc-text mb-0">
                Full-stack Software Developer with a backend focus, building and maintaining business-critical applications using TypeScript, NestJS, Next.js, and PostgreSQL. Experienced in ERP development, microservices architecture, AI integration, and production infrastructure. Independently develops and deploys full-stack systems, translating business requirements into software solutions.
              </p>
            </section>

            {/* Technical Skills */}
            <section className="cv-doc-section">
              <h2 className="cv-doc-heading">Technical Skills</h2>
              <div className="cv-skills-list">
                <div className="cv-skill-row">
                  <strong>Languages:</strong> TypeScript, JavaScript, Python
                </div>
                <div className="cv-skill-row">
                  <strong>Frontend:</strong> React, Next.js, Tailwind CSS, HTML, CSS
                </div>
                <div className="cv-skill-row">
                  <strong>Backend:</strong> Node.js, NestJS, Fastify, Express.js, REST APIs, Microservices
                </div>
                <div className="cv-skill-row">
                  <strong>Databases:</strong> PostgreSQL, MySQL, MongoDB, Redis, Prisma
                </div>
                <div className="cv-skill-row">
                  <strong>Infrastructure:</strong> Docker, Linux, Nginx, AWS EC2/S3, Cloudflare, CI/CD
                </div>
                <div className="cv-skill-row">
                  <strong>Testing &amp; Security:</strong> Unit testing, debugging, code review, Jest, Supertest, JWT, RBAC, Postman, Zod
                </div>
                <div className="cv-skill-row">
                  <strong>Core &amp; Languages:</strong> Algorithms, data structures, system design, scalability &bull; English, Bangla
                </div>
              </div>
            </section>

            {/* Professional Experience */}
            <section className="cv-doc-section">
              <h2 className="cv-doc-heading">Professional Experience</h2>

              <div className="cv-entry">
                <div className="d-flex flex-wrap align-items-baseline justify-content-between gap-2 mb-1">
                  <h3 className="cv-entry-title mb-0">Software Developer — W. Apparels Ltd.</h3>
                  <span className="google-date-chip">Aug 2026 – Present</span>
                </div>
                <ul className="google-timeline-bullets mb-0">
                  <li>
                    Automated four manual ERP workflows into one-click processes; cut store-status and stock checks from 2 hours to 1 minute for 50 users.
                  </li>
                  <li>
                    Independently lead the ERP frontend, backend, infrastructure, and architecture with garment operations teams; supports 100+ suppliers, 20+ buyers, and BDT 2 crore (&approx;US$160K) in monthly orders.
                  </li>
                  <li>
                    Built a CI/CD pipeline processing 2,000 activities at 99.95% uptime, with Jest/Supertest checks and rollback support.
                  </li>
                </ul>
              </div>

              <div className="cv-entry mt-4">
                <div className="d-flex flex-wrap align-items-baseline justify-content-between gap-2 mb-1">
                  <h3 className="cv-entry-title mb-0">Full-Stack Developer — TechTeamLead</h3>
                  <span className="google-date-chip">Feb 2026 – May 2026</span>
                </div>
                <ul className="google-timeline-bullets mb-0">
                  <li>
                    Built prescription and appointment management features for doctor-management ERP applications, with role-based access for 3–5 user roles.
                  </li>
                  <li>
                    Migrated deployment from Vercel to a VPS with a GitHub Actions CI/CD pipeline that deploys in 2–3 minutes.
                  </li>
                </ul>
              </div>
            </section>

            {/* Selected Projects */}
            <section className="cv-doc-section">
              <h2 className="cv-doc-heading">Selected Projects (All Built Solo)</h2>

              <div className="cv-entry">
                <div className="d-flex flex-wrap align-items-baseline justify-content-between gap-2 mb-1">
                  <h3 className="cv-entry-title mb-0">Agentic Dealership Management System</h3>
                  <a
                    href="https://agentic-inventory.kiswab.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cv-project-link"
                  >
                    agentic-inventory.kiswab.com ↗
                  </a>
                </div>
                <ul className="google-timeline-bullets mb-1">
                  <li>
                    Built real-time voice (Gemini Live API over WebSockets) and text control in Bangla, Banglish, and English, backed by 34 role-filtered tools.
                  </li>
                  <li>
                    Secured AI actions with Zod validation, permission checks, user confirmation for all 15 data-changing tools, audit logs, and rate limits.
                  </li>
                </ul>
                <p className="cv-stack-line mb-0">
                  <strong>Stack:</strong> Next.js, NestJS, PostgreSQL, Prisma, Redis, Google Gemini API, WebSockets, Zod.
                </p>
              </div>

              <div className="cv-entry mt-4">
                <div className="d-flex flex-wrap align-items-baseline justify-content-between gap-2 mb-1">
                  <h3 className="cv-entry-title mb-0">KISWAB — E-commerce Web Application</h3>
                  <a
                    href="https://kiswab.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cv-project-link"
                  >
                    kiswab.com ↗
                  </a>
                </div>
                <ul className="google-timeline-bullets mb-1">
                  <li>
                    Built a Next.js and NestJS e-commerce platform with automated shipping and WhatsApp Business auto-replies.
                  </li>
                  <li>
                    Cut page loads from 5–7 s to 1–2 s (images included, no external image hosting) using Nginx load balancing and caching, Cloudflare, Redis, and browser-side API caching; 70–80% of requests served from Cloudflare cache, verified with Lighthouse, real browser requests, and htop.
                  </li>
                </ul>
                <p className="cv-stack-line mb-0">
                  <strong>Stack:</strong> Next.js, NestJS, Nginx, Cloudflare, Redis.
                </p>
              </div>

              <div className="cv-entry mt-4">
                <div className="d-flex flex-wrap align-items-baseline justify-content-between gap-2 mb-1">
                  <h3 className="cv-entry-title mb-0">APIHub — Microservices API Platform</h3>
                  <a
                    href="https://apihub.kiswab.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cv-project-link"
                  >
                    apihub.kiswab.com ↗
                  </a>
                </div>
                <ul className="google-timeline-bullets mb-1">
                  <li>
                    Built and maintain 6+ microservices using Node.js (NestJS) and Python; manage API Gateway routing, JWT validation, secure service-to-service authentication, inter-service communication, failure handling, and service isolation.
                  </li>
                </ul>
                <p className="cv-stack-line mb-0">
                  <strong>Stack:</strong> Node.js, NestJS, Python, PostgreSQL, JWT, API Gateway, Microservices, Next.js.
                </p>
              </div>

              <div className="cv-entry mt-4">
                <div className="d-flex flex-wrap align-items-baseline justify-content-between gap-2 mb-1">
                  <h3 className="cv-entry-title mb-0">MessKhata — Mess Management System</h3>
                  <a
                    href="https://mess.kiswab.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cv-project-link"
                  >
                    mess.kiswab.com ↗
                  </a>
                </div>
                <ul className="google-timeline-bullets mb-1">
                  <li>
                    Built shared-expense platform for balances, expenses, deposits, fines, and billing cycles, with admin authentication and monthly PDF/Excel reports.
                  </li>
                </ul>
                <p className="cv-stack-line mb-0">
                  <strong>Stack:</strong> Next.js, TypeScript, Tailwind CSS, PostgreSQL, Prisma.
                </p>
              </div>
            </section>

            {/* Education */}
            <section className="cv-doc-section pb-0 border-0">
              <h2 className="cv-doc-heading">Education</h2>
              <div className="d-flex flex-wrap align-items-baseline justify-content-between gap-2">
                <div>
                  <h3 className="cv-entry-title mb-1">
                    Diploma in Engineering, Computer Science &amp; Technology
                  </h3>
                  <p className="cv-doc-text mb-0">Rangpur Polytechnic Institute</p>
                </div>
                <span className="google-date-chip">Jan 2024 – Jan 2028 (Expected)</span>
              </div>
            </section>
          </article>
        </div>
      </main>

      <div className="no-print">
        <Footer profile={profile} />
      </div>
    </>
  );
}
