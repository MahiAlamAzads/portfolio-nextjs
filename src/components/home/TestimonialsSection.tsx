import React from "react";
import {
  testimonialsColumn1,
  testimonialsColumn2,
  testimonialsColumn3,
} from "@/data/testimonials";
import { TestimonialItem } from "@/types";

interface TestimonialsSectionProps {
  testimonials?: TestimonialItem[];
}

export function TestimonialsSection({
  testimonials,
}: TestimonialsSectionProps) {
  // Distribute dynamically or use default 3 columns
  let col1 = testimonialsColumn1;
  let col2 = testimonialsColumn2;
  let col3 = testimonialsColumn3;

  if (testimonials && testimonials.length > 0) {
    col1 = [];
    col2 = [];
    col3 = [];
    testimonials.forEach((item, idx) => {
      if (idx % 3 === 0) col1.push(item);
      else if (idx % 3 === 1) col2.push(item);
      else col3.push(item);
    });
  }
  return (
    <section className="sec-7-home-12" aria-label="Testimonials">
      <div className="container">
        <header className="sec-7-home-12__header">
          <p className="sec-7-home-12__eyebrow at_fade_anim" data-fade-from="bottom" data-delay=".05">
            TESTIMONIALS
          </p>
          <h2 className="sec-7-home-12__title reveal-text mb-0">
            Passion in Process. Precision in Results.
          </h2>
        </header>

        <div className="sec-7-home-12__row">
          {/* Column 1 */}
          <div className="sec-7-home-12__col">
            {col1.map((item, idx) => (
              <article
                key={item.id}
                className="card-home-12-testimonial at_fade_anim"
                data-fade-from="bottom"
                data-delay={`${(idx * 0.1 + 0.05).toFixed(2)}`}
              >
                <p className="card-home-12-testimonial__quote mb-0">{item.quote}</p>
                <footer className="card-home-12-testimonial__author">
                  <img
                    className="card-home-12-testimonial__avatar"
                    src={item.avatar}
                    alt={item.author}
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="card-home-12-testimonial__meta">
                    <span className="card-home-12-testimonial__name">{item.author}</span>
                    <span className="card-home-12-testimonial__role">{item.role}</span>
                  </div>
                </footer>
              </article>
            ))}
          </div>

          {/* Column 2 (Offset Large) */}
          <div className="sec-7-home-12__col sec-7-home-12__col--offset-lg scroll-move-up">
            {col2.map((item, idx) => (
              <article
                key={item.id}
                className={`card-home-12-testimonial ${
                  item.isDark ? "card-home-12-testimonial--dark" : ""
                } at_fade_anim`}
                data-fade-from="bottom"
                data-delay={`${(idx * 0.1 + 0.1).toFixed(2)}`}
              >
                <p className="card-home-12-testimonial__quote mb-0">{item.quote}</p>
                <footer className="card-home-12-testimonial__author">
                  <img
                    className="card-home-12-testimonial__avatar"
                    src={item.avatar}
                    alt={item.author}
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="card-home-12-testimonial__meta">
                    <span className="card-home-12-testimonial__name">{item.author}</span>
                    <span className="card-home-12-testimonial__role">{item.role}</span>
                  </div>
                </footer>
              </article>
            ))}
          </div>

          {/* Column 3 (Offset Small) */}
          <div className="sec-7-home-12__col sec-7-home-12__col--offset-sm">
            {col3.map((item, idx) => (
              <article
                key={item.id}
                className="card-home-12-testimonial at_fade_anim"
                data-fade-from="bottom"
                data-delay={`${(idx * 0.1 + 0.15).toFixed(2)}`}
              >
                <p className="card-home-12-testimonial__quote mb-0">{item.quote}</p>
                <footer className="card-home-12-testimonial__author">
                  <img
                    className="card-home-12-testimonial__avatar"
                    src={item.avatar}
                    alt={item.author}
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="card-home-12-testimonial__meta">
                    <span className="card-home-12-testimonial__name">{item.author}</span>
                    <span className="card-home-12-testimonial__role">{item.role}</span>
                  </div>
                </footer>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
