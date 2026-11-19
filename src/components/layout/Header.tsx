"use client";

import React from "react";
import Link from "next/link";
import { navigationData } from "@/data/navigation";
import { useTheme } from "./ThemeProvider";

interface HeaderProps {
  onOpenSearch?: () => void;
  onOpenSidebar?: () => void;
  onOpenMobileNav: () => void;
}

export function Header({
  onOpenMobileNav,
}: HeaderProps) {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="header-8 header-12 google-header">
      <div className="at-header-area at-header-spacing header-transparent">
        <div className="container">
          <div className="row align-items-center">
            {/* Logo */}
            <div className="col-xl-2 col-6">
              <div className="at-header-logo">
                <Link href="/" className="d-flex align-items-center">
                  <p className="h6 fw-700 fz-22 mb-0 google-brand-text">Mahi Azad</p>
                </Link>
              </div>
            </div>

            {/* Main Menu (Desktop) */}
            <div className="col-xl-7 d-none d-xl-block text-center align-items-center">
              <div className="at-main-menu d-inline-flex justify-content-center google-nav-pill">
                <nav className="at-mobile-menu-active">
                  <ul>
                    {navigationData.map((item) => (
                      <li key={item.label}>
                        <Link href={item.href}>{item.label}</Link>
                      </li>
                    ))}
                  </ul>
                </nav>
              </div>
            </div>

            {/* Header Right Actions */}
            <div className="col-xl-3 col-6">
              <div className="at-header-right gap-3 d-flex justify-content-end align-items-center">
                {/* Dark/Light Mode Switcher */}
                <div className="dark-light-mode">
                  <label htmlFor="theme-switch" className="toggle dark-light-switcher">
                    <input
                      type="checkbox"
                      className="input"
                      id="theme-switch"
                      checked={theme === "dark"}
                      onChange={toggleTheme}
                      aria-label="Toggle dark/light theme"
                    />
                    <span className="icon icon--moon">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="16"
                        height="16"
                        viewBox="0 0 16 16"
                        fill="none"
                      >
                        <path
                          d="M7.51166 0C6.33857 1.09609 5.6053 2.65694 5.6053 4.38904C5.6053 7.70586 8.29416 10.3947 11.611 10.3947C13.3431 10.3947 14.9039 9.66146 16 8.48836C15.7439 12.6798 12.2635 16 8.00757 16C3.58511 16 0 12.4149 0 7.99245C0 3.73655 3.32017 0.256105 7.51166 0Z"
                          fill="currentColor"
                        />
                      </svg>
                    </span>
                    <span className="icon icon--sun">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        width="24"
                        height="24"
                      >
                        <path d="M12 2.25a.75.75 0 01.75.75v2.25a.75.75 0 01-1.5 0V3a.75.75 0 01.75-.75zM7.5 12a4.5 4.5 0 119 0 4.5 4.5 0 01-9 0zM18.894 6.166a.75.75 0 00-1.06-1.06l-1.591 1.59a.75.75 0 101.06 1.061l1.591-1.59zM21.75 12a.75.75 0 01-.75.75h-2.25a.75.75 0 010-1.5H21a.75.75 0 01.75.75zM17.834 18.894a.75.75 0 001.06-1.06l-1.59-1.591a.75.75 0 10-1.061 1.06l1.59 1.591zM12 18a.75.75 0 01.75.75V21a.75.75 0 01-1.5 0v-2.25A.75.75 0 0112 18zM7.758 17.303a.75.75 0 00-1.061-1.06l-1.591 1.59a.75.75 0 001.06 1.061l1.591-1.59zM6 12a.75.75 0 01-.75.75H3a.75.75 0 010-1.5h2.25A.75.75 0 016 12zM6.697 7.757a.75.75 0 001.06-1.06l-1.59-1.591a.75.75 0 00-1.061 1.06l1.59 1.591z" />
                      </svg>
                    </span>
                  </label>
                </div>

                {/* Mobile Menu Trigger */}
                <button
                  className="at-menu-bar d-xl-none google-icon-btn"
                  onClick={onOpenMobileNav}
                  aria-label="Open navigation menu"
                  type="button"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="3" y1="6" x2="21" y2="6" />
                    <line x1="3" y1="12" x2="21" y2="12" />
                    <line x1="3" y1="18" x2="21" y2="18" />
                  </svg>
                </button>

                {/* Get in Touch CTA */}
                <Link
                  className="google-btn-primary d-none d-md-inline-flex"
                  href="mailto:mahialamazad.bd@gmail.com"
                >
                  <span>Get in Touch</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
