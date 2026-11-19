"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { popularSearches } from "@/data/navigation";

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 100);
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Escape") {
          onClose();
        }
      };
      window.addEventListener("keydown", handleKeyDown);
      return () => window.removeEventListener("keydown", handleKeyDown);
    }
  }, [isOpen, onClose]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      alert(`Searching for: ${searchTerm}`);
      onClose();
    }
  };

  const handleCategoryClick = (category: string) => {
    setSearchTerm(category);
    inputRef.current?.focus();
  };

  return (
    <>
      <div
        className={`at-search-body-overlay ${isOpen ? "active" : ""}`}
        onClick={onClose}
        aria-hidden={!isOpen}
      />
      <div
        className={`at-search-form-toggle ${isOpen ? "active" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Site Search"
      >
        <div className="container">
          <div className="row mb-60">
            <div className="col-lg-12">
              <div className="at-search-top d-flex justify-content-between align-items-center">
                <div className="at-header-logo at-search-logo">
                  <Link href="/" onClick={onClose} className="d-flex align-items-center">
                    <p className="h6 fw-700 fz-24 mb-0">Mahi Azad</p>
                  </Link>
                </div>
                <button
                  className="at-search-close"
                  onClick={onClose}
                  aria-label="Close search"
                  type="button"
                >
                  <i className="fa-light fa-xmark" />
                </button>
              </div>
            </div>
          </div>
          <div className="row justify-content-center">
            <div className="col-lg-12">
              <div className="at-search-form">
                <form onSubmit={handleSubmit}>
                  <div className="at-search-form-input">
                    <input
                      ref={inputRef}
                      type="text"
                      placeholder="Find what you need…"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      required
                    />
                    <span className="at-search-focus-border" />
                    <button className="at-search-form-btn at-btn" type="submit">
                      <span>
                        <span className="text-1">Search</span>
                        <span className="text-2">Search</span>
                      </span>
                      <i className="icon-arrow-right">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="14"
                          height="12"
                          viewBox="0 0 14 12"
                          fill="none"
                        >
                          <path
                            d="M8.33333 1L13 5.66667M13 5.66667L8.33333 10.3333M13 5.66667H1"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="14"
                          height="12"
                          viewBox="0 0 14 12"
                          fill="none"
                        >
                          <path
                            d="M8.33333 1L13 5.66667M13 5.66667L8.33333 10.3333M13 5.66667H1"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </i>
                    </button>
                  </div>
                </form>
              </div>
            </div>
            <div className="col-12">
              <div className="at-categories">
                <h3 className="at-categories-title">Popular searches</h3>
                <ul className="at-categories-list">
                  {popularSearches.map((category) => (
                    <li key={category}>
                      <button
                        type="button"
                        className="at-categories-item btn-link"
                        onClick={() => handleCategoryClick(category)}
                        style={{ background: "none", border: "none", cursor: "pointer", textAlign: "left" }}
                      >
                        {category}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
