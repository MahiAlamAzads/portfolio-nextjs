"use client";

import React, { useState } from "react";

const ENGINEER_JSON = `{
  "name": "Mahi Alam Azad",
  "role": "Software Developer | Full-Stack & Backend Engineering",
  "currentRole": "Software Developer @ W. Apparels Ltd. (Aug 2026 – Present)",
  "previousRole": "Full-Stack Developer @ TechTeamLead (Feb 2026 – May 2026)",
  "education": "Diploma in Engineering, CST — Rangpur Polytechnic Institute (2024–2028)",
  "coreStack": ["TypeScript", "JavaScript", "Python", "NestJS", "Next.js", "PostgreSQL", "Redis", "Prisma"],
  "infrastructure": ["Docker", "Linux", "Nginx", "AWS EC2/S3", "Cloudflare", "GitHub Actions CI/CD"],
  "focus": "ERP Systems, Microservices, AI Integration & High-Performance Infrastructure"
}`;

export function TerminalArchitectureWidget() {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(ENGINEER_JSON);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="terminal-widget at_fade_anim" data-fade-from="bottom" data-delay=".25">
      {/* Terminal Window Header */}
      <div className="terminal-widget__header">
        <div className="terminal-widget__dots" aria-hidden="true">
          <span className="dot dot--red" />
          <span className="dot dot--yellow" />
          <span className="dot dot--green" />
        </div>

        {/* File Title Tab */}
        <div className="terminal-widget__tabs">
          <span className="terminal-widget__tab active">
            <span className="tab-name">engineer.json</span>
          </span>
        </div>

        {/* Copy Button */}
        <button
          type="button"
          className="terminal-widget__copy-btn"
          onClick={handleCopy}
          aria-label="Copy engineer.json to clipboard"
        >
          {copied ? "✓ Copied" : "Copy"}
        </button>
      </div>

      {/* Code Body */}
      <div className="terminal-widget__body">
        <div className="terminal-widget__line-numbers">
          {ENGINEER_JSON.split("\n").map((_, i) => (
            <span key={i}>{i + 1}</span>
          ))}
        </div>
        <pre className="terminal-widget__code">
          <code>{ENGINEER_JSON}</code>
        </pre>
      </div>

      {/* Terminal Status Bar */}
      <div className="terminal-widget__statusbar">
        <div className="status-item">
          <span className="status-indicator-green" />
          <span>99.95% CI/CD Uptime</span>
        </div>
        <div className="status-item">
          <span>NestJS • Next.js • PostgreSQL</span>
        </div>
        <div className="status-item d-none d-sm-block">
          <span>UTF-8 • JSON • Rangpur, BD</span>
        </div>
      </div>
    </div>
  );
}
