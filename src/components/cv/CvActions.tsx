"use client";

import React from "react";
import Link from "next/link";

export function CvActions() {
  return (
    <div className="cv-actions-bar d-flex flex-wrap align-items-center justify-content-between gap-3 mb-4 no-print">
      <Link
        href="/"
        className="google-btn-outlined"
        style={{ padding: "8px 16px", fontSize: "13px" }}
      >
        ← Back to Portfolio
      </Link>

      <div className="d-flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => window.print()}
          className="google-btn-outlined"
          style={{ padding: "8px 16px", fontSize: "13px" }}
        >
          <svg
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <polyline points="6 9 6 2 18 2 18 9" />
            <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
            <rect x="6" y="14" width="12" height="8" />
          </svg>
          <span>Print</span>
        </button>

        <a
          href="/Mahi-Alam-Azad-CV.pdf"
          download="Mahi-Alam-Azad-CV.pdf"
          className="google-btn-primary"
          style={{ padding: "8px 18px", fontSize: "13px" }}
        >
          <svg
            width="15"
            height="15"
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
          <span>Download PDF</span>
        </a>
      </div>
    </div>
  );
}
