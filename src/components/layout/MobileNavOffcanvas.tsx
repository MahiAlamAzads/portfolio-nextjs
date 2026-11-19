"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { navigationData } from "@/data/navigation";

interface MobileNavOffcanvasProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileNavOffcanvas({ isOpen, onClose }: MobileNavOffcanvasProps) {
  const [isClosing, setIsClosing] = useState(false);

  const handleClose = () => {
    setIsClosing(true);
    setTimeout(() => {
      setIsClosing(false);
      onClose();
    }, 300);
  };

  useEffect(() => {
    if (isOpen) {
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Escape") handleClose();
      };
      window.addEventListener("keydown", handleKeyDown);
      return () => window.removeEventListener("keydown", handleKeyDown);
    }
  });

  if (!isOpen && !isClosing) return null;

  return (
    <div
      className={`google-mobile-drawer-overlay ${isOpen && !isClosing ? "is-open" : ""}`}
      aria-hidden={!isOpen}
      onClick={handleClose}
    >
      <aside
        className={`google-mobile-drawer ${isOpen && !isClosing ? "is-open" : ""}`}
        onClick={(e) => e.stopPropagation()}
        aria-label="Mobile Navigation"
      >
        <div className="google-mobile-drawer__header">
          <Link href="/" onClick={handleClose} className="google-brand-text" style={{ fontSize: "20px" }}>
            Mahi Azad
          </Link>
          <button
            type="button"
            className="google-icon-btn"
            onClick={handleClose}
            aria-label="Close navigation menu"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <nav className="google-mobile-drawer__nav">
          <ul>
            {navigationData.map((item) => (
              <li key={item.label}>
                <Link href={item.href} onClick={handleClose} className="google-mobile-drawer__link">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="google-mobile-drawer__footer">
          <Link
            href="mailto:mahialamazad.bd@gmail.com"
            onClick={handleClose}
            className="google-btn-primary w-100 mb-3"
            style={{ minHeight: "46px" }}
          >
            <span>Get in Touch</span>
          </Link>

          <div className="d-flex gap-2">
            <a
              href="https://github.com/MahiAlamAzads"
              target="_blank"
              rel="noopener noreferrer"
              className="google-btn-outlined flex-fill"
              style={{ minHeight: "42px", fontSize: "13px" }}
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/mahialamazad"
              target="_blank"
              rel="noopener noreferrer"
              className="google-btn-outlined flex-fill"
              style={{ minHeight: "42px", fontSize: "13px" }}
            >
              LinkedIn
            </a>
          </div>
        </div>
      </aside>
    </div>
  );
}
