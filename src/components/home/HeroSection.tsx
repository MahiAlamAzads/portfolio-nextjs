"use client";

import React from "react";
import Link from "next/link";
import { TerminalArchitectureWidget } from "./TerminalArchitectureWidget";

interface HeroSectionProps {
  headlineLine1?: string;
  headlineLine2?: string;
  statusText?: string;
  subheadline?: string;
  email?: string;
  githubUrl?: string;
  avatarUrl?: string;
}

export function HeroSection({
  headlineLine1 = "Software Developer.",
  headlineLine2 = "Full-Stack & Backend Engineering.",
  statusText = "Software Developer @ W. Apparels Ltd. • Open to Opportunities",
  subheadline = "Full-stack Software Developer with a backend focus, building and maintaining business-critical applications using TypeScript, NestJS, Next.js, and PostgreSQL.",
  email = "mahialamazad.bd@gmail.com",
  githubUrl = "https://github.com/MahiAlamAzads",
}: HeroSectionProps) {
  return (
    <section className="sec-1-home-12 google-hero-section pt-110 pb-60" aria-label="Mahi Alam Azad - Full Stack Engineer">
      <div className="sec-1-home-12__hero">
        <div className="container">
          <div className="sec-1-home-12__hero-inner d-flex flex-column align-items-center text-center">
            {/* Status pill */}
            <div className="google-status-pill at_fade_anim" data-fade-from="bottom" data-delay=".05">
              <span className="google-status-dot" aria-hidden="true" />
              <span className="google-status-pill__text">{statusText}</span>
            </div>

            {/* Full Rounded Portrait Image */}
            <div className="hero-portrait-wrap at_fade_anim" data-fade-from="bottom" data-delay=".1">
              <div className="hero-portrait-ring">
                <img
                  className="hero-portrait-img rounded-circle"
                  src="/assets/imgs/mahi-profile.jpg"
                  alt="Mahi Alam Azad - Full-Stack Engineer"
                  width={165}
                  height={165}
                  loading="eager"
                  decoding="async"
                />
              </div>
            </div>

            {/* Headline */}
            <h1 className="sec-1-home-12__title mb-0 at-rise-animation">
              <span className="d-block">{headlineLine1}</span>
              <span className="d-block google-title-accent">{headlineLine2}</span>
            </h1>

            {/* Subline */}
            <p className="sec-1-home-12__sub mb-0 at_fade_anim" data-fade-from="bottom" data-delay=".2" style={{ maxWidth: "720px" }}>
              {subheadline}
            </p>

            {/* CTAs */}
            <div className="google-hero-ctas at_fade_anim" data-fade-from="bottom" data-delay=".25">
              <Link className="google-btn-primary google-btn-lg" href={`mailto:${email}`}>
                <span>Get in Touch</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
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
              </Link>
              <a
                className="google-btn-outlined google-btn-lg"
                href="/Mahi-Alam-Azad-CV.pdf"
                download="Mahi-Alam-Azad-CV.pdf"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
                <span>Download CV</span>
              </a>
              <Link className="google-btn-outlined google-btn-lg" href="/cv">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                  <line x1="16" y1="13" x2="8" y2="13" />
                  <line x1="16" y1="17" x2="8" y2="17" />
                </svg>
                <span>View CV</span>
              </Link>
              <a
                className="google-btn-outlined google-btn-lg"
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                  />
                </svg>
                <span>GitHub</span>
              </a>
            </div>

            {/* Engineering Metrics Ribbon */}
            <div className="engineer-metrics-bar at_fade_anim" data-fade-from="bottom" data-delay=".3">
              <div className="engineer-metric-card">
                <div className="engineer-metric-val">99.95% Uptime</div>
                <div className="engineer-metric-label">CI/CD Pipeline (2,000 Activities)</div>
              </div>
              <div className="engineer-metric-card">
                <div className="engineer-metric-val">2h → 1 min</div>
                <div className="engineer-metric-label">ERP Workflow Automation (50 Users)</div>
              </div>
              <div className="engineer-metric-card">
                <div className="engineer-metric-val">BDT 2 Cr+</div>
                <div className="engineer-metric-label">Monthly Orders (~US$160K ERP)</div>
              </div>
              <div className="engineer-metric-card">
                <div className="engineer-metric-val">70–80% Cached</div>
                <div className="engineer-metric-label">Cloudflare + Nginx + Redis (1–2s)</div>
              </div>
            </div>

            {/* Interactive Architecture Terminal */}
            <div className="w-100 mt-4 mb-2 d-flex justify-content-center" style={{ maxWidth: "880px" }}>
              <TerminalArchitectureWidget />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
