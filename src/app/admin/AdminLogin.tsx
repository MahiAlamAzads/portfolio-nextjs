"use client";

import React, { useState } from "react";
import "./admin.css";

interface AdminLoginProps {
  onLoginSuccess: (user: { username: string }) => void;
}

export function AdminLogin({ onLoginSuccess }: AdminLoginProps) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/admin/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        onLoginSuccess(data.user);
      } else {
        setError(data.error || "Invalid username or password.");
      }
    } catch {
      setError("Network error occurred. Please check connection.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "var(--adm-bg)",
        padding: "20px",
      }}
    >
      <div
        className="adm-card"
        style={{
          width: "100%",
          maxWidth: "420px",
          padding: "36px 32px",
          margin: 0,
        }}
      >
        <div style={{ textAlign: "center", marginBottom: "28px" }}>
          <img
            src="/assets/imgs/mahi-avatar.png"
            alt="Mahi Alam Azad"
            style={{
              width: "64px",
              height: "64px",
              borderRadius: "50%",
              border: "3px solid var(--adm-primary)",
              marginBottom: "16px",
              objectFit: "cover",
            }}
          />
          <h1 style={{ fontSize: "22px", fontWeight: "700", color: "#fff", margin: "0 0 6px 0" }}>
            Portfolio Admin
          </h1>
          <p style={{ fontSize: "13px", color: "var(--adm-text-muted)", margin: 0 }}>
            Sign in to manage your dynamic portfolio
          </p>
        </div>

        {error && (
          <div
            style={{
              backgroundColor: "rgba(239, 68, 68, 0.15)",
              border: "1px solid rgba(239, 68, 68, 0.3)",
              color: "#f87171",
              padding: "10px 14px",
              borderRadius: "8px",
              fontSize: "13px",
              marginBottom: "20px",
              textAlign: "center",
            }}
          >
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="adm-form-group">
            <label className="adm-label" htmlFor="admUsername">
              Username
            </label>
            <input
              id="admUsername"
              type="text"
              className="adm-input"
              placeholder="e.g. admin"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              autoFocus
            />
          </div>

          <div className="adm-form-group" style={{ marginBottom: "24px" }}>
            <label className="adm-label" htmlFor="admPassword">
              Password
            </label>
            <input
              id="admPassword"
              type="password"
              className="adm-input"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            className="adm-btn adm-btn-primary"
            style={{ width: "100%", padding: "12px", fontSize: "15px" }}
            disabled={loading}
          >
            {loading ? "Authenticating..." : "Sign In to Dashboard"}
          </button>
        </form>

        <div style={{ marginTop: "24px", textAlign: "center", borderTop: "1px solid var(--adm-border)", paddingTop: "16px" }}>
          <p style={{ fontSize: "12px", color: "var(--adm-text-muted)", margin: "0 0 8px 0" }}>
            Default credentials: <code style={{ color: "#60a5fa" }}>admin</code> / <code style={{ color: "#60a5fa" }}>admin123</code>
          </p>
          <a
            href="/"
            style={{ fontSize: "13px", color: "var(--adm-primary)", textDecoration: "none" }}
          >
            &larr; Back to live website
          </a>
        </div>
      </div>
    </div>
  );
}
