"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ProfileRecord } from "@/lib/queries";

interface FooterProps {
  profile?: ProfileRecord | null;
}

export function Footer({ profile }: FooterProps) {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const fullName = profile?.full_name || "Mahi Alam Azad";
  const contactEmail = profile?.email || "mahialamazad.bd@gmail.com";
  const contactPhone = profile?.phone || "+8801799668506";
  const contactLocation = profile?.location || "Pirganj, Rangpur, Bangladesh";
  const githubUrl = profile?.github_url || "https://github.com/MahiAlamAzads";
  const linkedinUrl = profile?.linkedin_url || "https://www.linkedin.com/in/mahialamazad";
  const websiteUrl = profile?.website_url || "https://mahialamazad.com";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsSubmitting(true);
    setErrorMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          message: "Contact inquiry submitted from portfolio footer CTA.",
        }),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setSubmitted(true);
        setEmail("");
        setTimeout(() => setSubmitted(false), 5000);
      } else {
        setErrorMsg(data.error || "Failed to send message. Please try again.");
      }
    } catch {
      setErrorMsg("Network error. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <footer id="contact" className="footer-12 changeless overflow-hidden">
      {/* ─── CTA strip ─────────────────────────────── */}
      <div className="footer-12__cta">
        <div className="container-fluid px-3 px-lg-5">
          <div className="footer-12__cta-inner">
            <span
              className="footer-12__cta-pill at_fade_anim"
              data-fade-from="bottom"
              data-delay=".05"
            >
              <span className="footer-12__cta-pill-dot" aria-hidden="true" />
              <span className="footer-12__cta-pill-text">Available for Opportunities</span>
            </span>

            <h2
              className="footer-12__cta-title reveal-text mb-0"
              style={{ fontFamily: "'Google Sans', 'Google Sans Text', sans-serif" }}
            >
              <span
                className="d-block"
                style={{ fontFamily: "'Google Sans', 'Google Sans Text', sans-serif" }}
              >
                Let&rsquo;s engineer something
              </span>
              <span
                className="d-block"
                style={{ fontFamily: "'Google Sans', 'Google Sans Text', sans-serif" }}
              >
                fast and built to scale.
              </span>
            </h2>

            <p
              className="footer-12__cta-sub mb-0 at_fade_anim"
              data-fade-from="bottom"
              data-delay=".15"
            >
              Have a product in mind, need ERP expertise, or want to discuss a role? Let&rsquo;s connect.
            </p>

            <form
              className="footer-12__cta-form at_fade_anim"
              data-fade-from="bottom"
              data-delay=".25"
              onSubmit={handleSubmit}
            >
              <label className="visually-hidden" htmlFor="footer12Email">
                Email
              </label>
              <input
                id="footer12Email"
                className="footer-12__cta-input"
                type="email"
                name="email"
                placeholder="your.email@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button className="footer-12__cta-submit" type="submit" disabled={isSubmitting}>
                <span>{isSubmitting ? "Sending..." : submitted ? "Message Sent!" : "Get in Touch"}</span>
              </button>
            </form>
            {submitted && (
              <p className="mt-3 text-success fz-14 mb-0">
                Thank you! I will get back to you at {contactEmail} within 24 hours.
              </p>
            )}
            {errorMsg && (
              <p className="mt-3 text-danger fz-14 mb-0">
                {errorMsg}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* ─── Footer main ───────────────────────────── */}
      <div className="footer-12__main">
        <div className="container-fluid px-3 px-lg-5">
          <span className="footer-12__divider" aria-hidden="true" />

          <div className="footer-12__columns">
            {/* Brand column */}
            <div className="footer-12__col footer-12__col--brand">
              <Link className="footer-12__brand d-flex align-items-center" href="/" aria-label={`${fullName} home`}>
                <span className="h5 fw-700 text-white mb-0">{fullName}</span>
              </Link>
              <p className="footer-12__brand-desc">
                {profile?.bio || "Performance-Oriented Full-Stack Engineer at W Apparels Ltd. Specialized in Next.js, Node.js, PostgreSQL, RabbitMQ, and multi-layer caching to maximize RPS."}
              </p>
              <div className="at-hero-social footer-12__socials" aria-label="Social links">
                <a href={githubUrl} target="_blank" rel="noopener noreferrer">
                  GitHub
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="9"
                    height="10"
                    viewBox="0 0 9 10"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M5.62494 9.99994L0.562517 10L0.5625 8.75003L4.49994 8.74996L4.5 2.39273L2.27828 4.86124L1.48278 3.97739L5.0625 0L8.64225 3.97739L7.84676 4.86124L5.625 2.3927L5.62494 9.99994Z"
                      fill="currentColor"
                    />
                  </svg>
                </a>
                <a href={linkedinUrl} target="_blank" rel="noopener noreferrer">
                  LinkedIn
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="9"
                    height="10"
                    viewBox="0 0 9 10"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M5.62494 9.99994L0.562517 10L0.5625 8.75003L4.49994 8.74996L4.5 2.39273L2.27828 4.86124L1.48278 3.97739L5.0625 0L8.64225 3.97739L7.84676 4.86124L5.625 2.3927L5.62494 9.99994Z"
                      fill="currentColor"
                    />
                  </svg>
                </a>
                <a href={websiteUrl} target="_blank" rel="noopener noreferrer">
                  Website
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="9"
                    height="10"
                    viewBox="0 0 9 10"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M5.62494 9.99994L0.562517 10L0.5625 8.75003L4.49994 8.74996L4.5 2.39273L2.27828 4.86124L1.48278 3.97739L5.0625 0L8.64225 3.97739L7.84676 4.86124L5.625 2.3927L5.62494 9.99994Z"
                      fill="currentColor"
                    />
                  </svg>
                </a>
                <a href={`mailto:${contactEmail}`}>
                  Email
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="9"
                    height="10"
                    viewBox="0 0 9 10"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M5.62494 9.99994L0.562517 10L0.5625 8.75003L4.49994 8.74996L4.5 2.39273L2.27828 4.86124L1.48278 3.97739L5.0625 0L8.64225 3.97739L7.84676 4.86124L5.625 2.3927L5.62494 9.99994Z"
                      fill="currentColor"
                    />
                  </svg>
                </a>
              </div>
            </div>

            {/* Navigation */}
            <div className="footer-12__col">
              <p className="footer-12__col-title">NAVIGATION</p>
              <ul className="footer-12__col-links">
                <li><Link href="/#projects">Projects</Link></li>
                <li><Link href="/#services">Capabilities</Link></li>
                <li><Link href="/#about">Experience</Link></li>
                <li><Link href="/#blog">Blog</Link></li>
                <li><Link href="/cv">CV / Resume</Link></li>
                <li><Link href="/#contact">Contact</Link></li>
              </ul>
            </div>

            {/* Experience */}
            <div className="footer-12__col">
              <p className="footer-12__col-title">EXPERIENCE</p>
              <ul className="footer-12__col-links">
                <li><span className="text-white-50">W. Apparels Ltd.</span></li>
                <li><span className="text-white-50">TechTeamLead</span></li>
                <li><span className="text-white-50">KISWAB Platform</span></li>
                <li><span className="text-white-50">Rangpur Polytechnic</span></li>
              </ul>
            </div>

            {/* Projects */}
            <div className="footer-12__col">
              <p className="footer-12__col-title">PROJECTS</p>
              <ul className="footer-12__col-links">
                <li><a href="https://agentic-inventory.kiswab.com" target="_blank" rel="noopener noreferrer">Agentic Dealership</a></li>
                <li><a href="https://kiswab.com" target="_blank" rel="noopener noreferrer">KISWAB E-commerce</a></li>
                <li><a href="https://apihub.kiswab.com" target="_blank" rel="noopener noreferrer">APIHub Microservices</a></li>
                <li><a href="https://mess.kiswab.com" target="_blank" rel="noopener noreferrer">MessKhata System</a></li>
              </ul>
            </div>

            {/* Location & Contact */}
            <div className="footer-12__col footer-12__col--hours">
              <p className="footer-12__col-title">CONTACT</p>
              <p className="footer-12__hours-value mb-1 fz-14">{contactPhone}</p>
              <p className="text-white-50 fz-13 mb-1">{contactEmail}</p>
              <p className="text-white-50 fz-13 mb-0">{contactLocation}</p>
            </div>
          </div>

          <span className="footer-12__divider" aria-hidden="true" />

          <div className="footer-12__bottom">
            <p className="footer-12__copy mb-0">&copy; 2026 MD. Mahi Alam Azad. All rights reserved.</p>
            <ul className="footer-12__legal" aria-label="Legal">
              <li><Link href="#">Privacy</Link></li>
              <li><Link href="#">Terms</Link></li>
              <li><a href="https://github.com/MahiAlamAzads" target="_blank" rel="noopener noreferrer">GitHub</a></li>
              <li><a href="https://www.linkedin.com/in/mahialamazad" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
