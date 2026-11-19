"use client";

import React, { useState } from "react";
import { faqData } from "@/data/faqs";
import { FaqItem } from "@/types";

interface FaqSectionProps {
  faqs?: FaqItem[];
}

export function FaqSection({ faqs = faqData }: FaqSectionProps) {
  const displayFaqs = faqs && faqs.length > 0 ? faqs : faqData;
  const [openId, setOpenId] = useState<string>(displayFaqs[0]?.id || "faq-1");

  const handleToggle = (id: string, e: React.MouseEvent) => {
    e.preventDefault();
    setOpenId((prev) => (prev === id ? "" : id));
  };

  return (
    <section id="faq" className="sec-8-home-12" aria-label="Frequently Asked Questions">
      <div className="container">
        <header className="sec-8-home-12__header">
          <p className="sec-8-home-12__eyebrow at_fade_anim" data-fade-from="bottom" data-delay=".05">
            COMMON QUESTIONS
          </p>
          <h2 className="sec-8-home-12__title reveal-text mb-0">
            Frequently Asked Questions.
          </h2>
        </header>

        <div className="sec-8-home-12__list">
          {displayFaqs.map((item, idx) => {
            const isOpen = openId === item.id;

            return (
              <details
                key={item.id}
                className="sec-8-home-12__item at_fade_anim"
                data-fade-from="bottom"
                data-delay={`${(idx * 0.05 + 0.05).toFixed(2)}`}
                name="orisa-home-12-faq"
                open={isOpen}
              >
                <summary
                  className="sec-8-home-12__summary"
                  onClick={(e) => handleToggle(item.id, e)}
                  style={{ cursor: "pointer" }}
                >
                  <span className="sec-8-home-12__question">{item.question}</span>
                  <span className="sec-8-home-12__toggle" aria-hidden="true">
                    <span className="sec-8-home-12__bar sec-8-home-12__bar--h" />
                    <span className="sec-8-home-12__bar sec-8-home-12__bar--v" />
                  </span>
                </summary>
                <div className="sec-8-home-12__answer">
                  <span className="sec-8-home-12__divider" aria-hidden="true" />
                  <p className="mb-0">{item.answer}</p>
                </div>
              </details>
            );
          })}
        </div>
      </div>
    </section>
  );
}
