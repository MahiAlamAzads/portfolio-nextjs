"use client";

import React from "react";

export function AboutBrandsSection() {
  return (
    <section id="about" className="google-section google-section--surface" aria-label="Experience and Technical Skills">
      <div className="container">
        <header className="google-section__header">
          <span className="google-eyebrow">PROFESSIONAL EXPERIENCE &amp; SKILLS</span>
          <h2 className="google-section__title">Engineering Journey &amp; Stack.</h2>
          <p className="google-section__sub">
            Full-stack Software Developer with a backend focus, independently developing and deploying business-critical applications across ERP development, microservices architecture, AI integration, and production infrastructure.
          </p>
        </header>

        {/* Engineering Experience & Education Timeline */}
        <div className="row g-4">
          {/* Experience Column */}
          <div className="col-12 col-lg-7">
            <div className="google-card h-100">
              <div className="d-flex align-items-center justify-content-between mb-4">
                <h3 className="google-card__heading mb-0">Professional Experience</h3>
                <span className="google-live-badge">
                  <span className="google-live-dot" /> Active Role
                </span>
              </div>

              <div className="google-timeline-item">
                <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-2">
                  <h4 className="google-timeline-role mb-0">
                    Software Developer <span className="google-text-accent">— W. Apparels Ltd.</span>
                  </h4>
                  <span className="google-date-chip">Aug 2026 – Present</span>
                </div>
                <p className="google-timeline-sub mb-2">
                  Garment Manufacturing ERP &amp; Production Infrastructure
                </p>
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

              <div className="google-timeline-item mt-4 pt-4 google-divider-top">
                <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-2">
                  <h4 className="google-timeline-role mb-0">
                    Full-Stack Developer <span className="google-text-accent">— TechTeamLead</span>
                  </h4>
                  <span className="google-date-chip">Feb 2026 – May 2026</span>
                </div>
                <p className="google-timeline-sub mb-2">
                  Doctor-Management ERP &amp; CI/CD Infrastructure
                </p>
                <ul className="google-timeline-bullets mb-0">
                  <li>
                    Built prescription and appointment management features for doctor-management ERP applications, with role-based access for 3–5 user roles.
                  </li>
                  <li>
                    Migrated deployment from Vercel to a VPS with a GitHub Actions CI/CD pipeline that deploys in 2–3 minutes.
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Education Column */}
          <div className="col-12 col-lg-5">
            <div className="google-card h-100">
              <div className="mb-4">
                <h3 className="google-card__heading mb-0">Education &amp; Core</h3>
              </div>

              <div className="google-timeline-item">
                <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-2">
                  <h4 className="google-timeline-role mb-0">
                    Diploma in Engineering, CST
                  </h4>
                  <span className="google-date-chip">Jan 2024 – Jan 2028</span>
                </div>
                <p className="google-text-accent fw-500 mb-2" style={{ fontSize: "14px" }}>
                  Rangpur Polytechnic Institute &bull; Expected Jan 2028
                </p>
                <p className="google-timeline-sub mb-4">
                  Computer Science &amp; Technology program focused on software engineering, algorithms, and scalable system architecture.
                </p>

                <div className="mb-4">
                  <span className="google-eyebrow d-block mb-2">Core Engineering Foundations</span>
                  <div className="d-flex flex-wrap gap-2">
                    <span className="google-chip">Algorithms</span>
                    <span className="google-chip">Data Structures</span>
                    <span className="google-chip">System Design</span>
                    <span className="google-chip">Scalability</span>
                  </div>
                </div>

                <div>
                  <span className="google-eyebrow d-block mb-2">Languages</span>
                  <div className="d-flex flex-wrap gap-2">
                    <span className="google-chip is-accent">English</span>
                    <span className="google-chip is-accent">Bangla</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Categorized Technical Skills Matrix */}
        <div className="row g-3 mt-4">
          <div className="col-12 col-sm-6 col-lg-3">
            <div className="google-card google-card--compact h-100">
              <h4 className="google-skill-cat">Languages &amp; Backend</h4>
              <div className="google-tag-list">
                <span className="google-chip is-accent">TypeScript</span>
                <span className="google-chip">JavaScript</span>
                <span className="google-chip">Python</span>
                <span className="google-chip is-accent">NestJS</span>
                <span className="google-chip">Node.js</span>
                <span className="google-chip">Fastify</span>
                <span className="google-chip">Express.js</span>
                <span className="google-chip">REST APIs</span>
                <span className="google-chip">Microservices</span>
              </div>
            </div>
          </div>

          <div className="col-12 col-sm-6 col-lg-3">
            <div className="google-card google-card--compact h-100">
              <h4 className="google-skill-cat">Frontend &amp; AI</h4>
              <div className="google-tag-list">
                <span className="google-chip is-accent">Next.js</span>
                <span className="google-chip">React</span>
                <span className="google-chip">Tailwind CSS</span>
                <span className="google-chip">HTML / CSS</span>
                <span className="google-chip is-accent">Gemini Live API</span>
                <span className="google-chip">WebSockets</span>
                <span className="google-chip">Zod</span>
              </div>
            </div>
          </div>

          <div className="col-12 col-sm-6 col-lg-3">
            <div className="google-card google-card--compact h-100">
              <h4 className="google-skill-cat">Databases &amp; Caching</h4>
              <div className="google-tag-list">
                <span className="google-chip is-accent">PostgreSQL</span>
                <span className="google-chip is-accent">Redis</span>
                <span className="google-chip">Prisma</span>
                <span className="google-chip">MySQL</span>
                <span className="google-chip">MongoDB</span>
              </div>
            </div>
          </div>

          <div className="col-12 col-sm-6 col-lg-3">
            <div className="google-card google-card--compact h-100">
              <h4 className="google-skill-cat">Infrastructure &amp; Testing</h4>
              <div className="google-tag-list">
                <span className="google-chip is-accent">Docker</span>
                <span className="google-chip">Linux</span>
                <span className="google-chip">Nginx</span>
                <span className="google-chip">AWS EC2/S3</span>
                <span className="google-chip is-accent">Cloudflare</span>
                <span className="google-chip">CI/CD</span>
                <span className="google-chip">Jest</span>
                <span className="google-chip">Supertest</span>
                <span className="google-chip">JWT / RBAC</span>
                <span className="google-chip">Postman</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
