"use client";

import React, { useEffect } from "react";
import Link from "next/link";

interface SidebarOffcanvasProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SidebarOffcanvas({ isOpen, onClose }: SidebarOffcanvasProps) {
  useEffect(() => {
    if (isOpen) {
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Escape") onClose();
      };
      window.addEventListener("keydown", handleKeyDown);
      return () => window.removeEventListener("keydown", handleKeyDown);
    }
  }, [isOpen, onClose]);

  return (
    <>
      <div
        className="at-offcanvas-area"
        aria-hidden={!isOpen}
        style={{ pointerEvents: isOpen ? "auto" : "none" }}
      >
        <div className={`at-offcanvas ${isOpen ? "opened" : ""}`}>
          <div className="at-offcanvas-top d-flex align-items-center justify-content-between">
            <div className="at-offcanvas-logo">
              <Link href="/" onClick={onClose} className="d-flex align-items-center">
                <p className="h6 fw-700 fz-22 mb-0">Mahi Azad</p>
              </Link>
            </div>
            <div className="at-offcanvas-close-btn">
              <button
                className="close-btn"
                onClick={onClose}
                aria-label="Close sidebar"
                type="button"
              >
                <svg
                  width="37"
                  height="38"
                  viewBox="0 0 37 38"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M9.19141 9.80762L27.5762 28.1924"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M9.19141 28.1924L27.5762 9.80761"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>
          </div>

          <div className="at-offcanvas-content d-none d-xl-block">
            <h3 className="at-offcanvas-title">Hello, I&apos;m Mahi!</h3>
            <p className="fz-font-lg">
              Performance-Oriented Full-Stack Engineer at <strong>W Apparels Ltd.</strong> Specialized in Next.js, React, Node.js, Express, NestJS, Postgres, Cloudflare, Edge Computing &amp; Multi-Layer Caching with a strong focus on maximizing RPS.
            </p>
          </div>

          <div className="at-offcanvas-gallery d-none d-xl-block">
            <div className="d-flex align-items-center gap-3 mb-3">
              <img
                src="/assets/imgs/mahi-avatar.png"
                alt="Mahi Alam Azad Profile"
                className="rounded-3 shadow"
                width={80}
                height={80}
                style={{ objectFit: "cover", border: "2px solid var(--at-neutral-300)" }}
              />
              <div>
                <p className="fw-700 mb-0 fz-16">Mahi Alam Azad</p>
                <span className="badge bg-success-subtle text-success border border-success-subtle fz-12">
                  Full-Stack Engineer
                </span>
                <p className="text-muted fz-13 mb-0 mt-1">Rangpur Division, Bangladesh</p>
              </div>
            </div>
          </div>

          <div className="at-offcanvas-contact">
            <h4 className="h5 at-offcanvas-title sm">Get in touch</h4>
            <ul>
              <li>
                <a className="fz-font-lg" href="tel:+8801799668506">
                  +8801799668506
                </a>
              </li>
              <li>
                <a className="fz-font-lg" href="mailto:mahialamazad.bd@gmail.com">
                  mahialamazad.bd@gmail.com
                </a>
              </li>
              <li>
                <a className="fz-font-lg" href="https://mahialamazad.com" target="_blank" rel="noopener noreferrer">
                  mahialamazad.com
                </a>
              </li>
              <li>
                <span className="fz-font-lg text-muted">
                  Pirganj, Rangpur <br />
                  Bangladesh
                </span>
              </li>
            </ul>
          </div>

          <div className="at-offcanvas-social">
            <h3 className="at-offcanvas-title sm">Follow &amp; Connect</h3>
            <ul className="at-offcanvas-social__grid">
              <li>
                <a
                  href="https://github.com/MahiAlamAzads"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="at-offcanvas-social__link"
                  aria-label="GitHub"
                >
                  <i className="fa-brands fa-github fz-18" />
                  <span>GitHub</span>
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/in/mahialamazad"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="at-offcanvas-social__link"
                  aria-label="LinkedIn"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="18"
                    height="18"
                    viewBox="0 0 18 18"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M15.3352 15.339H12.6697V11.1622C12.6697 10.1662 12.6495 8.8845 11.2807 8.8845C9.89102 8.8845 9.67872 9.9683 9.67872 11.0887V15.339H7.01322V6.75H9.57372V7.9207H9.60822C9.96602 7.2457 10.836 6.53325 12.1357 6.53325C14.8365 6.53325 15.336 8.3108 15.336 10.6245L15.3352 15.339ZM4.00275 5.57475C3.14475 5.57475 2.4555 4.88025 2.4555 4.026C2.4555 3.1725 3.1455 2.47875 4.00275 2.47875C4.85775 2.47875 5.55075 3.1725 5.55075 4.026C5.55075 4.88025 4.857 5.57475 4.00275 5.57475ZM5.33925 15.339H2.66625V6.75H5.33925V15.339ZM16.6687 0H1.32825C0.594 0 0 0.5805 0 1.29675V16.7033C0 17.4202 0.594 18 1.32825 18H16.6665C17.4 18 18 17.4202 18 16.7033V1.29675C18 0.5805 17.4 0 16.6665 0H16.6687Z"
                      fill="currentColor"
                    />
                  </svg>
                  <span>LinkedIn</span>
                </a>
              </li>
              <li>
                <a
                  href="https://mahialamazad.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="at-offcanvas-social__link"
                  aria-label="Website"
                >
                  <i className="fa-light fa-globe fz-18" />
                  <span>Portfolio</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div
        className={`body-overlay ${isOpen ? "apply" : ""}`}
        onClick={onClose}
        aria-hidden={!isOpen}
      />
    </>
  );
}
