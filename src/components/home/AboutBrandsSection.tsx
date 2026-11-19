"use client";

import React from "react";

export function AboutBrandsSection() {
  return (
    <section id="about" className="google-section google-section--surface" aria-label="Experience and Technical Skills">
      <div className="container">
        <header className="google-section__header">
          <span className="google-eyebrow">EXPERIENCE &amp; BACKGROUND</span>
          <h2 className="google-section__title">Engineering Journey &amp; Stack.</h2>
          <p className="google-section__sub">
            Currently serving as a Full-Stack Engineer at <strong>W Apparels Ltd.</strong>, building enterprise ERP software for garment manufacturing store management while pursuing a Diploma in Computer Science Technology at <strong>Rangpur Polytechnic Institute</strong> (2024&ndash;2028).
          </p>
        </header>

        {/* Engineering Experience & Education Timeline */}
        <div className="row g-4">
          {/* Experience Column */}
          <div className="col-12 col-lg-7">
            <div className="google-card h-100">
              <div className="d-flex align-items-center justify-content-between mb-4">
                <h3 className="google-card__heading mb-0">Engineering Experience</h3>
                <span className="google-live-badge">
                  <span className="google-live-dot" /> Active Role
                </span>
              </div>

              <div className="google-timeline-item">
                <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-2">
                  <h4 className="google-timeline-role mb-0">
                    Full-Stack Engineer <span className="google-text-accent">@ W Apparels Ltd.</span>
                  </h4>
                  <span className="google-date-chip">2024 — Present</span>
                </div>
                <p className="google-timeline-sub mb-2">
                  Garment Manufacturing ERP &amp; Enterprise Store Inventory Management
                </p>
                <ul className="google-timeline-bullets mb-0">
                  <li>
                    Architected multi-tier inventory and warehouse store tracking modules handling batch materials, order allocations, and factory requisitions.
                  </li>
                  <li>
                    Engineered transactional schemas in PostgreSQL with Prisma ORM, preventing race conditions and maintaining 99.9% uptime across shifts.
                  </li>
                  <li>
                    Built server-rendered dashboards in Next.js 16 (App Router) delivering sub-second query speeds for plant managers.
                  </li>
                </ul>
              </div>

              <div className="google-timeline-item mt-4 pt-4 google-divider-top">
                <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-2">
                  <h4 className="google-timeline-role mb-0">
                    Distributed Systems &amp; Backend Engineer <span className="google-text-accent">@ Independent</span>
                  </h4>
                  <span className="google-date-chip">2023 — Present</span>
                </div>
                <p className="google-timeline-sub mb-2">
                  High-Throughput Microservices &amp; Offline-First Progressive Web Applications
                </p>
                <ul className="google-timeline-bullets mb-0">
                  <li>
                    Implemented asynchronous message processing using RabbitMQ and Redis Pub/Sub, achieving 5,400+ RPS in k6 load benchmarks.
                  </li>
                  <li>
                    Engineered offline-first state synchronization combining IndexedDB with server-side reconciliation in PostgreSQL.
                  </li>
                  <li>
                    Hardened backend security with scrypt key derivation, SHA-256 HMAC session tokens, and cryptographic MFA authentication.
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Education Column */}
          <div className="col-12 col-lg-5">
            <div className="google-card h-100">
              <div className="mb-4">
                <h3 className="google-card__heading mb-0">Education &amp; Foundation</h3>
              </div>

              <div className="google-timeline-item">
                <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-2">
                  <h4 className="google-timeline-role mb-0">
                    Diploma in Engineering — CST
                  </h4>
                  <span className="google-date-chip">2024 — 2028</span>
                </div>
                <p className="google-text-accent fw-500 mb-2" style={{ fontSize: "14px" }}>
                  Rangpur Polytechnic Institute &bull; Rangpur, Bangladesh
                </p>
                <p className="google-timeline-sub mb-3">
                  Curriculum specializing in core computer science, software engineering principles, and operating systems.
                </p>
                <div>
                  <span className="google-eyebrow d-block mb-2">Key Core Disciplines</span>
                  <div className="d-flex flex-wrap gap-2">
                    <span className="google-chip">Data Structures &amp; Algorithms</span>
                    <span className="google-chip">Database Management Systems</span>
                    <span className="google-chip">Operating Systems &amp; Linux</span>
                    <span className="google-chip">Computer Networking</span>
                    <span className="google-chip">Software Architecture</span>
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
              <h4 className="google-skill-cat">Backend &amp; Distributed</h4>
              <div className="google-tag-list">
                <span className="google-chip">Node.js</span>
                <span className="google-chip">Express.js</span>
                <span className="google-chip">NestJS</span>
                <span className="google-chip is-accent">RabbitMQ</span>
                <span className="google-chip is-accent">Redis Pub/Sub</span>
                <span className="google-chip">BullMQ</span>
                <span className="google-chip">WebSockets</span>
                <span className="google-chip">REST APIs</span>
              </div>
            </div>
          </div>

          <div className="col-12 col-sm-6 col-lg-3">
            <div className="google-card google-card--compact h-100">
              <h4 className="google-skill-cat">Frontend &amp; Client</h4>
              <div className="google-tag-list">
                <span className="google-chip is-accent">Next.js 16</span>
                <span className="google-chip">React 19</span>
                <span className="google-chip">TypeScript</span>
                <span className="google-chip">Tailwind CSS</span>
                <span className="google-chip">Zustand</span>
                <span className="google-chip">Redux Toolkit</span>
                <span className="google-chip">PWA / Offline-First</span>
                <span className="google-chip">IndexedDB</span>
              </div>
            </div>
          </div>

          <div className="col-12 col-sm-6 col-lg-3">
            <div className="google-card google-card--compact h-100">
              <h4 className="google-skill-cat">Databases &amp; Caching</h4>
              <div className="google-tag-list">
                <span className="google-chip is-accent">PostgreSQL 17</span>
                <span className="google-chip">Prisma ORM</span>
                <span className="google-chip">MySQL</span>
                <span className="google-chip">MongoDB</span>
                <span className="google-chip is-accent">Redis In-Memory</span>
                <span className="google-chip">Schema Design</span>
                <span className="google-chip">Query Tuning</span>
                <span className="google-chip">ACID Transactions</span>
              </div>
            </div>
          </div>

          <div className="col-12 col-sm-6 col-lg-3">
            <div className="google-card google-card--compact h-100">
              <h4 className="google-skill-cat">DevOps &amp; Tooling</h4>
              <div className="google-tag-list">
                <span className="google-chip is-accent">Linux VPS (Ubuntu)</span>
                <span className="google-chip">Docker</span>
                <span className="google-chip">Nginx Reverse Proxy</span>
                <span className="google-chip">Git / GitHub</span>
                <span className="google-chip">Postman</span>
                <span className="google-chip is-accent">k6 Load Testing</span>
                <span className="google-chip">CI/CD</span>
                <span className="google-chip">SSL / TLS</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
