import React from "react";
import { servicesData } from "@/data/services";
import { ServiceItem } from "@/types";

interface ServicesSectionProps {
  services?: ServiceItem[];
}

export function ServicesSection({
  services = servicesData,
}: ServicesSectionProps) {
  const displayServices = services && services.length > 0 ? services : servicesData;

  return (
    <section id="services" className="google-section" aria-label="Core Engineering Capabilities">
      <div className="container">
        <header className="google-section__header">
          <span className="google-eyebrow">CORE COMPETENCIES &amp; ENGINEERING</span>
          <h2 className="google-section__title">What I build, with precision.</h2>
          <p className="google-section__sub">
            Full-stack web engineering, resilient APIs, database modeling, and high-performance caching for production software.
          </p>
        </header>

        <div className="google-capabilities-grid">
          {displayServices.map((service) => (
            <article key={service.id} className="google-capability-card">
              <div className="google-capability-card__top">
                <span className="google-capability-card__num">{service.num}</span>
                <span className="google-capability-card__arrow" aria-hidden="true">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M7 17L17 7M17 7H8M17 7V16" />
                  </svg>
                </span>
              </div>
              <h3 className="google-capability-card__title">{service.title}</h3>
              <p className="google-capability-card__desc">{service.description}</p>
              <ul className="google-tag-list mt-auto" aria-label="Capability tags">
                {service.tags.map((tag) => (
                  <li key={tag}>
                    <span className="google-chip">{tag}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
