"use client";

import React from "react";
import { projectsData } from "@/data/projects";
import { ProjectItem } from "@/types";

interface SelectedProjectsSectionProps {
  projects?: ProjectItem[];
}

const getArchitecturePreview = (num: string) => {
  switch (num) {
    case "01":
      return {
        layer: "VOICE AI & AGENTIC ERP",
        nodes: ["Gemini Live WS", "34 RBAC Tools", "PostgreSQL"],
        highlight: "Bangla/Banglish/English voice + Zod validation & audit logs",
      };
    case "02":
      return {
        layer: "EDGE & MULTI-LAYER CACHE",
        nodes: ["Cloudflare", "Nginx + Redis", "Next.js / NestJS"],
        highlight: "Page load cut from 5–7s to 1–2s • 70–80% Cloudflare cache",
      };
    case "03":
      return {
        layer: "MICROSERVICES PLATFORM",
        nodes: ["API Gateway", "6+ NestJS/Python", "PostgreSQL"],
        highlight: "JWT validation, service-to-service auth & failure isolation",
      };
    default:
      return {
        layer: "SHARED EXPENSE LEDGER",
        nodes: ["Next.js", "Prisma ORM", "PostgreSQL"],
        highlight: "Balances, deposits, fines, billing cycles & PDF/Excel reports",
      };
  }
};

export function SelectedProjectsSection({
  projects = projectsData,
}: SelectedProjectsSectionProps) {
  const displayProjects = projects && projects.length > 0 ? projects : projectsData;

  return (
    <section id="projects" className="google-section google-section--surface" aria-label="Selected Projects">
      <div className="container">
        <header className="google-section__header">
          <span className="google-eyebrow">SELECTED PROJECTS &bull; ALL BUILT SOLO</span>
          <h2 className="google-section__title">Engineered for Scale, Speed &amp; Real-World Impact.</h2>
          <p className="google-section__sub">
            Production systems built end-to-end—covering real-time voice AI, high-speed edge caching, microservices, and transactional databases.
          </p>
        </header>

        <div className="google-projects-list">
          {displayProjects.map((project) => {
            const arch = getArchitecturePreview(project.num);

            return (
              <article key={project.id} className="google-project-card">
                {/* Architecture Blueprint Panel (Replaces Stock Photos) */}
                <div className="google-project-card__visual">
                  <div className="google-arch-panel">
                    <div className="google-arch-panel__top">
                      <span className="google-arch-panel__num">{project.num}</span>
                      <span className="google-arch-panel__layer">{arch.layer}</span>
                    </div>

                    <div className="google-arch-nodes" aria-hidden="true">
                      {arch.nodes.map((node, i) => (
                        <React.Fragment key={node}>
                          <div className="google-arch-node">{node}</div>
                          {i < arch.nodes.length - 1 && (
                            <span className="google-arch-arrow">→</span>
                          )}
                        </React.Fragment>
                      ))}
                    </div>

                    <p className="google-arch-panel__note mb-0">{arch.highlight}</p>
                  </div>
                </div>

                {/* Project Content */}
                <div className="google-project-card__content">
                  <div className="d-flex align-items-center justify-content-between flex-wrap gap-2 mb-3">
                    <span className="google-project-card__label">PRODUCTION SYSTEM</span>
                    {project.metricBadge && (
                      <span className="google-pill-badge">{project.metricBadge}</span>
                    )}
                  </div>

                  <h3 className="google-project-card__title">
                    <a
                      href={project.href}
                      target={project.href.startsWith("http") ? "_blank" : undefined}
                      rel={project.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    >
                      {project.title}
                    </a>
                  </h3>

                  <p className="google-project-card__desc">{project.description}</p>

                  <ul className="google-tag-list" aria-label="Project tech stack">
                    {project.tags.map((tag) => (
                      <li key={tag.label}>
                        <span className={`google-chip ${tag.isFilled ? "is-accent" : ""}`}>
                          {tag.label}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <div className="google-project-actions">
                    <a
                      href={project.href}
                      target={project.href.startsWith("http") ? "_blank" : undefined}
                      rel={project.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="google-btn-primary"
                    >
                      <span>
                        {project.href.includes("github.com")
                          ? "Architecture & Code"
                          : "Live Production App"}
                      </span>
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M7 17L17 7M17 7H8M17 7V16" />
                      </svg>
                    </a>
                    <a
                      href={project.githubUrl || "https://github.com/MahiAlamAzads"}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="google-btn-outlined"
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <path
                          fillRule="evenodd"
                          clipRule="evenodd"
                          d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                        />
                      </svg>
                      <span>GitHub Repository</span>
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
