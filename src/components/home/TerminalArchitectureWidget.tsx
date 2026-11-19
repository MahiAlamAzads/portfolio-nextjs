"use client";

import React, { useState } from "react";

const ENGINEER_JSON = `{
  "name": "MD. Mahi Alam Azad",
  "role": "Full-Stack Engineer & Backend Systems Architect",
  "organization": "W Apparels Ltd. (Garment ERP & Factory Logistics)",
  "education": "Rangpur Polytechnic Institute (CST)",
  "specialties": [
    "Enterprise ERP & Store Inventory Systems",
    "RabbitMQ Message Queues & Microservices",
    "Multi-Layer Redis In-Memory Caching",
    "Offline-First PWAs (IndexedDB + PostgreSQL Sync)",
    "Linux VPS, Docker & Nginx Reverse Proxy"
  ],
  "status": "Available for High-Impact Engineering Roles"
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
          <span>PostgreSQL 17 Active</span>
        </div>
        <div className="status-item">
          <span>RabbitMQ Cluster: Connected</span>
        </div>
        <div className="status-item d-none d-sm-block">
          <span>UTF-8 • JSON • Node.js</span>
        </div>
      </div>
    </div>
  );
}
