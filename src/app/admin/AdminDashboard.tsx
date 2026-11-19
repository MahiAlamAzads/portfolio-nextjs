"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import "./admin.css";
import { ProfileRecord, ContactMessageRecord } from "@/lib/queries";
import { ProjectItem, ServiceItem, ProcessItem, TestimonialItem, FaqItem } from "@/types";

interface AdminDashboardProps {
  user: { username: string };
  onLogout: () => void;
}

interface DbBlogRecord {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  read_time: string;
  tags: string[] | string;
  is_published: boolean;
  display_order: number;
}

type TabType =
  | "overview"
  | "profile"
  | "projects"
  | "services"
  | "blogs"
  | "process"
  | "testimonials"
  | "faqs"
  | "messages";

export function AdminDashboard({ user, onLogout }: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState<TabType>("overview");
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState<{ message: string; isError?: boolean } | null>(null);

  // Data states
  const [profile, setProfile] = useState<ProfileRecord | null>(null);
  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [blogs, setBlogs] = useState<DbBlogRecord[]>([]);
  const [processSteps, setProcessSteps] = useState<ProcessItem[]>([]);
  const [testimonials, setTestimonials] = useState<TestimonialItem[]>([]);
  const [faqs, setFaqs] = useState<FaqItem[]>([]);
  const [messages, setMessages] = useState<ContactMessageRecord[]>([]);

  // Modal states
  const [projectModal, setProjectModal] = useState<{ isOpen: boolean; item?: ProjectItem }>({ isOpen: false });
  const [serviceModal, setServiceModal] = useState<{ isOpen: boolean; item?: ServiceItem }>({ isOpen: false });
  const [blogModal, setBlogModal] = useState<{ isOpen: boolean; item?: DbBlogRecord }>({ isOpen: false });
  const [processModal, setProcessModal] = useState<{ isOpen: boolean; item?: ProcessItem }>({ isOpen: false });
  const [testimonialModal, setTestimonialModal] = useState<{ isOpen: boolean; item?: TestimonialItem }>({ isOpen: false });
  const [faqModal, setFaqModal] = useState<{ isOpen: boolean; item?: FaqItem }>({ isOpen: false });

  // Form states for modals
  const [editingProject, setEditingProject] = useState({
    id: "",
    num: "01",
    title: "",
    description: "",
    image: "/assets/imgs/pages/home-12/sec-2-project-1.webp",
    href: "",
    tags: "Next.js, TypeScript, PostgreSQL",
    display_order: 1,
  });

  const [editingService, setEditingService] = useState({
    id: "",
    num: "01",
    title: "",
    description: "",
    href: "",
    tags: "Next.js, React, Tailwind CSS",
    is_filled_icon: false,
    display_order: 1,
  });

  const [editingProcess, setEditingProcess] = useState({
    id: "",
    step_number: "01",
    title: "",
    description: "",
    image: "/assets/imgs/pages/home-12/sec-4-process-1.webp",
    display_order: 1,
  });

  const [editingTestimonial, setEditingTestimonial] = useState({
    id: "",
    quote: "",
    author: "",
    role: "",
    avatar: "/assets/imgs/pages/home-12/sec-7-avatar-1.webp",
    is_dark: false,
    display_order: 1,
  });

  const [editingFaq, setEditingFaq] = useState({
    id: "",
    question: "",
    answer: "",
    display_order: 1,
  });

  const [editingBlog, setEditingBlog] = useState({
    id: 0,
    slug: "",
    title: "",
    excerpt: "",
    content: "",
    category: "Distributed Systems",
    read_time: "5 min read",
    tags: "PostgreSQL, Next.js",
    is_published: true,
    display_order: 1,
  });

  const showToast = (message: string, isError = false) => {
    setToast({ message, isError });
    setTimeout(() => setToast(null), 3500);
  };

  const fetchData = async () => {
    setLoading(true);
    try {
      const [pRes, prjRes, srvRes, blgRes, prcRes, tstRes, faqRes, msgRes] = await Promise.all([
        fetch("/api/admin/profile").then((r) => r.json()),
        fetch("/api/admin/projects").then((r) => r.json()),
        fetch("/api/admin/services").then((r) => r.json()),
        fetch("/api/admin/blogs").then((r) => r.json()),
        fetch("/api/admin/process").then((r) => r.json()),
        fetch("/api/admin/testimonials").then((r) => r.json()),
        fetch("/api/admin/faqs").then((r) => r.json()),
        fetch("/api/admin/messages").then((r) => r.json()),
      ]);

      if (pRes.data) setProfile(pRes.data);
      if (prjRes.data) setProjects(prjRes.data);
      if (srvRes.data) setServices(srvRes.data);
      if (blgRes.data) setBlogs(blgRes.data);
      if (prcRes.data) setProcessSteps(prcRes.data);
      if (tstRes.data) setTestimonials(tstRes.data);
      if (faqRes.data) setFaqs(faqRes.data);
      if (msgRes.data) setMessages(msgRes.data);
    } catch {
      showToast("Failed to load dashboard data", true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleLogout = async () => {
    await fetch("/api/admin/auth/logout", { method: "POST" });
    onLogout();
  };

  // --- Profile Save ---
  const handleProfileSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!profile) return;

    try {
      const res = await fetch("/api/admin/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(profile),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        showToast("Profile updated successfully!");
      } else {
        showToast(data.error || "Failed to update profile", true);
      }
    } catch {
      showToast("Error updating profile", true);
    }
  };

  // --- Projects CRUD ---
  const openProjectModal = (p?: ProjectItem) => {
    if (p) {
      setEditingProject({
        id: p.id,
        num: p.num,
        title: p.title,
        description: p.description,
        image: p.image,
        href: p.href,
        tags: Array.isArray(p.tags)
          ? p.tags.map((t) => (typeof t === "string" ? t : t.label)).join(", ")
          : "",
        display_order: 1,
      });
    } else {
      setEditingProject({
        id: "",
        num: `0${projects.length + 1}`,
        title: "",
        description: "",
        image: "/assets/imgs/pages/home-12/sec-2-project-1.webp",
        href: "",
        tags: "Next.js, TypeScript",
        display_order: projects.length + 1,
      });
    }
    setProjectModal({ isOpen: true, item: p });
  };

  const handleSaveProject = async (e: React.FormEvent) => {
    e.preventDefault();
    const tagArray = editingProject.tags
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean)
      .map((label, idx) => ({ label, isFilled: idx === 0 }));

    const payload = {
      ...editingProject,
      tags: tagArray,
    };

    const method = editingProject.id ? "PUT" : "POST";
    const res = await fetch("/api/admin/projects", {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (res.ok) {
      showToast(editingProject.id ? "Project updated" : "Project added");
      setProjectModal({ isOpen: false });
      fetchData();
    } else {
      showToast("Failed to save project", true);
    }
  };

  const handleDeleteProject = async (id: string) => {
    if (!confirm("Are you sure you want to delete this project?")) return;
    const res = await fetch(`/api/admin/projects?id=${id}`, { method: "DELETE" });
    if (res.ok) {
      showToast("Project deleted");
      fetchData();
    } else {
      showToast("Failed to delete project", true);
    }
  };

  // --- Services CRUD ---
  const openServiceModal = (s?: ServiceItem) => {
    if (s) {
      setEditingService({
        id: s.id,
        num: s.num,
        title: s.title,
        description: s.description,
        href: s.href,
        tags: Array.isArray(s.tags) ? s.tags.join(", ") : "",
        is_filled_icon: Boolean(s.isFilledIcon),
        display_order: 1,
      });
    } else {
      setEditingService({
        id: "",
        num: `0${services.length + 1}`,
        title: "",
        description: "",
        href: "https://github.com/MahiAlamAzads",
        tags: "Next.js, TypeScript",
        is_filled_icon: false,
        display_order: services.length + 1,
      });
    }
    setServiceModal({ isOpen: true, item: s });
  };

  const handleSaveService = async (e: React.FormEvent) => {
    e.preventDefault();
    const tagArray = editingService.tags
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);

    const payload = {
      ...editingService,
      tags: tagArray,
    };

    const method = editingService.id ? "PUT" : "POST";
    const res = await fetch("/api/admin/services", {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (res.ok) {
      showToast(editingService.id ? "Service updated" : "Service added");
      setServiceModal({ isOpen: false });
      fetchData();
    } else {
      showToast("Failed to save service", true);
    }
  };

  const handleDeleteService = async (id: string) => {
    if (!confirm("Are you sure you want to delete this service?")) return;
    const res = await fetch(`/api/admin/services?id=${id}`, { method: "DELETE" });
    if (res.ok) {
      showToast("Service deleted");
      fetchData();
    } else {
      showToast("Failed to delete service", true);
    }
  };

  // --- Process CRUD ---
  const openProcessModal = (p?: ProcessItem) => {
    if (p) {
      setEditingProcess({
        id: p.id,
        step_number: p.stepNumber,
        title: p.title,
        description: p.description,
        image: p.image,
        display_order: 1,
      });
    } else {
      setEditingProcess({
        id: "",
        step_number: `0${processSteps.length + 1}`,
        title: "",
        description: "",
        image: "/assets/imgs/pages/home-12/sec-4-process-1.webp",
        display_order: processSteps.length + 1,
      });
    }
    setProcessModal({ isOpen: true, item: p });
  };

  const handleSaveProcess = async (e: React.FormEvent) => {
    e.preventDefault();
    const method = editingProcess.id ? "PUT" : "POST";
    const res = await fetch("/api/admin/process", {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(editingProcess),
    });

    if (res.ok) {
      showToast(editingProcess.id ? "Process step updated" : "Process step added");
      setProcessModal({ isOpen: false });
      fetchData();
    } else {
      showToast("Failed to save process step", true);
    }
  };

  const handleDeleteProcess = async (id: string) => {
    if (!confirm("Are you sure you want to delete this process step?")) return;
    const res = await fetch(`/api/admin/process?id=${id}`, { method: "DELETE" });
    if (res.ok) {
      showToast("Process step deleted");
      fetchData();
    } else {
      showToast("Failed to delete process step", true);
    }
  };

  // --- Testimonials CRUD ---
  const openTestimonialModal = (t?: TestimonialItem) => {
    if (t) {
      setEditingTestimonial({
        id: t.id,
        quote: t.quote,
        author: t.author,
        role: t.role,
        avatar: t.avatar,
        is_dark: Boolean(t.isDark),
        display_order: 1,
      });
    } else {
      setEditingTestimonial({
        id: "",
        quote: "",
        author: "",
        role: "",
        avatar: "/assets/imgs/pages/home-12/sec-7-avatar-1.webp",
        is_dark: false,
        display_order: testimonials.length + 1,
      });
    }
    setTestimonialModal({ isOpen: true, item: t });
  };

  const handleSaveTestimonial = async (e: React.FormEvent) => {
    e.preventDefault();
    const method = editingTestimonial.id ? "PUT" : "POST";
    const res = await fetch("/api/admin/testimonials", {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(editingTestimonial),
    });

    if (res.ok) {
      showToast(editingTestimonial.id ? "Testimonial updated" : "Testimonial added");
      setTestimonialModal({ isOpen: false });
      fetchData();
    } else {
      showToast("Failed to save testimonial", true);
    }
  };

  const handleDeleteTestimonial = async (id: string) => {
    if (!confirm("Are you sure you want to delete this testimonial?")) return;
    const res = await fetch(`/api/admin/testimonials?id=${id}`, { method: "DELETE" });
    if (res.ok) {
      showToast("Testimonial deleted");
      fetchData();
    } else {
      showToast("Failed to delete testimonial", true);
    }
  };

  // --- FAQs CRUD ---
  const openFaqModal = (f?: FaqItem) => {
    if (f) {
      setEditingFaq({
        id: f.id,
        question: f.question,
        answer: f.answer,
        display_order: 1,
      });
    } else {
      setEditingFaq({
        id: "",
        question: "",
        answer: "",
        display_order: faqs.length + 1,
      });
    }
    setFaqModal({ isOpen: true, item: f });
  };

  const handleSaveFaq = async (e: React.FormEvent) => {
    e.preventDefault();
    const method = editingFaq.id ? "PUT" : "POST";
    const res = await fetch("/api/admin/faqs", {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(editingFaq),
    });

    if (res.ok) {
      showToast(editingFaq.id ? "FAQ updated" : "FAQ added");
      setFaqModal({ isOpen: false });
      fetchData();
    } else {
      showToast("Failed to save FAQ", true);
    }
  };

  const handleDeleteFaq = async (id: string) => {
    if (!confirm("Are you sure you want to delete this FAQ?")) return;
    const res = await fetch(`/api/admin/faqs?id=${id}`, { method: "DELETE" });
    if (res.ok) {
      showToast("FAQ deleted");
      fetchData();
    } else {
      showToast("Failed to delete FAQ", true);
    }
  };

  // --- Blog Posts CRUD ---
  const openBlogModal = (b?: DbBlogRecord) => {
    if (b) {
      const parsedTags = Array.isArray(b.tags)
        ? b.tags
        : typeof b.tags === "string"
        ? JSON.parse(b.tags || "[]")
        : [];
      setEditingBlog({
        id: b.id,
        slug: b.slug,
        title: b.title,
        excerpt: b.excerpt,
        content: b.content,
        category: b.category || "Distributed Systems",
        read_time: b.read_time || "5 min read",
        tags: parsedTags.join(", "),
        is_published: Boolean(b.is_published),
        display_order: b.display_order || 1,
      });
    } else {
      setEditingBlog({
        id: 0,
        slug: "",
        title: "",
        excerpt: "",
        content: "",
        category: "Distributed Systems",
        read_time: "5 min read",
        tags: "PostgreSQL, Next.js",
        is_published: true,
        display_order: blogs.length + 1,
      });
    }
    setBlogModal({ isOpen: true, item: b });
  };

  const handleSaveBlog = async (e: React.FormEvent) => {
    e.preventDefault();
    const tagsArray = editingBlog.tags
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    const payload = {
      ...editingBlog,
      tags: tagsArray,
    };

    const method = editingBlog.id ? "PUT" : "POST";
    const res = await fetch("/api/admin/blogs", {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (res.ok) {
      showToast(editingBlog.id ? "Blog post updated!" : "Blog post published!");
      setBlogModal({ isOpen: false });
      fetchData();
    } else {
      showToast("Failed to save blog post", true);
    }
  };

  const handleDeleteBlog = async (id: number) => {
    if (!confirm("Are you sure you want to delete this blog post?")) return;
    const res = await fetch(`/api/admin/blogs?id=${id}`, { method: "DELETE" });
    if (res.ok) {
      showToast("Blog post deleted");
      fetchData();
    } else {
      showToast("Failed to delete blog post", true);
    }
  };

  // --- Messages Management ---
  const handleToggleMessageRead = async (id: number, currentStatus: boolean) => {
    const res = await fetch("/api/admin/messages", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, is_read: !currentStatus }),
    });
    if (res.ok) {
      showToast("Status updated");
      fetchData();
    }
  };

  const handleDeleteMessage = async (id: number) => {
    if (!confirm("Are you sure you want to delete this message?")) return;
    const res = await fetch(`/api/admin/messages?id=${id}`, { method: "DELETE" });
    if (res.ok) {
      showToast("Message deleted");
      fetchData();
    }
  };

  const unreadMessagesCount = messages.filter((m) => !m.is_read).length;

  return (
    <div className="adm-shell">
      {/* Toast Notification */}
      {toast && (
        <div className={`adm-toast ${toast.isError ? "adm-toast-error" : ""}`}>
          <span>{toast.isError ? "⚠️" : "✓"}</span>
          <span>{toast.message}</span>
        </div>
      )}

      {/* Sidebar */}
      <aside className="adm-sidebar">
        <div className="adm-sidebar-brand">
          <img
            src="/assets/imgs/mahi-avatar.png"
            alt="Mahi Alam Azad"
            className="adm-brand-logo"
          />
          <div>
            <p className="adm-brand-title">Mahi Azad</p>
            <span className="adm-brand-sub">Admin Console</span>
          </div>
        </div>

        <nav className="adm-nav">
          <button
            className={`adm-nav-btn ${activeTab === "overview" ? "active" : ""}`}
            onClick={() => setActiveTab("overview")}
          >
            <span>📊</span> Overview
          </button>
          <button
            className={`adm-nav-btn ${activeTab === "profile" ? "active" : ""}`}
            onClick={() => setActiveTab("profile")}
          >
            <span>👤</span> Profile &amp; Hero
          </button>
          <button
            className={`adm-nav-btn ${activeTab === "projects" ? "active" : ""}`}
            onClick={() => setActiveTab("projects")}
          >
            <span>🚀</span> Projects
            <span className="adm-badge adm-badge-blue" style={{ marginLeft: "auto" }}>
              {projects.length}
            </span>
          </button>
          <button
            className={`adm-nav-btn ${activeTab === "services" ? "active" : ""}`}
            onClick={() => setActiveTab("services")}
          >
            <span>⚡</span> Services
            <span className="adm-badge adm-badge-gray" style={{ marginLeft: "auto" }}>
              {services.length}
            </span>
          </button>
          <button
            className={`adm-nav-btn ${activeTab === "blogs" ? "active" : ""}`}
            onClick={() => setActiveTab("blogs")}
          >
            <span>📝</span> Blog Posts
            <span className="adm-badge adm-badge-blue" style={{ marginLeft: "auto" }}>
              {blogs.length}
            </span>
          </button>
          <button
            className={`adm-nav-btn ${activeTab === "process" ? "active" : ""}`}
            onClick={() => setActiveTab("process")}
          >
            <span>🔄</span> Work Process
            <span className="adm-badge adm-badge-gray" style={{ marginLeft: "auto" }}>
              {processSteps.length}
            </span>
          </button>
          <button
            className={`adm-nav-btn ${activeTab === "testimonials" ? "active" : ""}`}
            onClick={() => setActiveTab("testimonials")}
          >
            <span>💬</span> Testimonials
            <span className="adm-badge adm-badge-gray" style={{ marginLeft: "auto" }}>
              {testimonials.length}
            </span>
          </button>
          <button
            className={`adm-nav-btn ${activeTab === "faqs" ? "active" : ""}`}
            onClick={() => setActiveTab("faqs")}
          >
            <span>❓</span> FAQs
            <span className="adm-badge adm-badge-gray" style={{ marginLeft: "auto" }}>
              {faqs.length}
            </span>
          </button>
          <button
            className={`adm-nav-btn ${activeTab === "messages" ? "active" : ""}`}
            onClick={() => setActiveTab("messages")}
          >
            <span>📬</span> Inquiries
            {unreadMessagesCount > 0 && (
              <span className="adm-nav-badge">{unreadMessagesCount}</span>
            )}
          </button>
        </nav>

        <div style={{ padding: "16px 20px", borderTop: "1px solid var(--adm-border)" }}>
          <div style={{ fontSize: "12px", color: "var(--adm-text-muted)", marginBottom: "8px" }}>
            Signed in as <b style={{ color: "#fff" }}>{user.username}</b>
          </div>
          <button
            onClick={handleLogout}
            className="adm-btn adm-btn-danger adm-btn-sm"
            style={{ width: "100%" }}
          >
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="adm-main">
        {/* Topbar */}
        <header className="adm-topbar">
          <h1 className="adm-topbar-title">
            {activeTab === "overview" && "Dashboard Overview"}
            {activeTab === "profile" && "Profile & Hero Configuration"}
            {activeTab === "projects" && "Manage Projects"}
            {activeTab === "services" && "Manage Services"}
            {activeTab === "blogs" && "Manage Engineering Blog"}
            {activeTab === "process" && "Work Process Steps"}
            {activeTab === "testimonials" && "Client Testimonials"}
            {activeTab === "faqs" && "Frequently Asked Questions"}
            {activeTab === "messages" && "Contact Messages & Inquiries"}
          </h1>

          <div className="adm-topbar-actions">
            <Link
              href="/"
              target="_blank"
              className="adm-btn adm-btn-secondary adm-btn-sm"
            >
              <span>🌐</span> View Live Website
            </Link>
          </div>
        </header>

        <div className="adm-content">
          {loading ? (
            <div style={{ textAlign: "center", padding: "60px 0", color: "var(--adm-text-muted)" }}>
              Loading portfolio data from PostgreSQL...
            </div>
          ) : (
            <>
              {/* TAB 1: OVERVIEW */}
              {activeTab === "overview" && (
                <div>
                  <div
                    style={{
                      background: "linear-gradient(135deg, rgba(59, 130, 246, 0.15), rgba(16, 185, 129, 0.1))",
                      border: "1px solid var(--adm-border)",
                      borderRadius: "12px",
                      padding: "24px 28px",
                      marginBottom: "28px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                  >
                    <div>
                      <h2 style={{ fontSize: "20px", fontWeight: "700", color: "#fff", margin: "0 0 6px 0" }}>
                        Welcome back, {profile?.full_name || user.username}!
                      </h2>
                      <p style={{ fontSize: "14px", color: "var(--adm-text-muted)", margin: 0 }}>
                        Your portfolio is live and dynamically synchronizing with PostgreSQL (portfolio_db).
                      </p>
                    </div>
                    <div style={{ display: "flex", gap: "10px" }}>
                      <span className="adm-badge adm-badge-green" style={{ padding: "6px 12px", fontSize: "12px" }}>
                        🟢 PostgreSQL Connected
                      </span>
                    </div>
                  </div>

                  <div className="adm-grid-3" style={{ marginBottom: "28px" }}>
                    <div className="adm-stat-card">
                      <div className="adm-stat-icon">🚀</div>
                      <div>
                        <div className="adm-stat-val">{projects.length}</div>
                        <div className="adm-stat-label">Featured Projects</div>
                      </div>
                    </div>
                    <div className="adm-stat-card">
                      <div className="adm-stat-icon">⚡</div>
                      <div>
                        <div className="adm-stat-val">{services.length}</div>
                        <div className="adm-stat-label">Core Services</div>
                      </div>
                    </div>
                    <div className="adm-stat-card">
                      <div className="adm-stat-icon">💬</div>
                      <div>
                        <div className="adm-stat-val">{testimonials.length}</div>
                        <div className="adm-stat-label">Client Reviews</div>
                      </div>
                    </div>
                    <div className="adm-stat-card">
                      <div className="adm-stat-icon">🔄</div>
                      <div>
                        <div className="adm-stat-val">{processSteps.length}</div>
                        <div className="adm-stat-label">Process Steps</div>
                      </div>
                    </div>
                    <div className="adm-stat-card">
                      <div className="adm-stat-icon">❓</div>
                      <div>
                        <div className="adm-stat-val">{faqs.length}</div>
                        <div className="adm-stat-label">FAQ Items</div>
                      </div>
                    </div>
                    <div className="adm-stat-card">
                      <div className="adm-stat-icon">📬</div>
                      <div>
                        <div className="adm-stat-val">{messages.length}</div>
                        <div className="adm-stat-label">
                          Total Inquiries {unreadMessagesCount > 0 ? `(${unreadMessagesCount} unread)` : ""}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Recent Inquiries Quick View */}
                  <div className="adm-card">
                    <div className="adm-card-header">
                      <h3 className="adm-card-title">Recent Contact Inquiries</h3>
                      <button
                        className="adm-btn adm-btn-secondary adm-btn-sm"
                        onClick={() => setActiveTab("messages")}
                      >
                        View All Inquiries &rarr;
                      </button>
                    </div>

                    {messages.length === 0 ? (
                      <p style={{ color: "var(--adm-text-muted)", fontSize: "14px", margin: 0 }}>
                        No messages received yet. Messages submitted from the website footer will appear here.
                      </p>
                    ) : (
                      <table className="adm-table">
                        <thead>
                          <tr>
                            <th>Status</th>
                            <th>Sender Email</th>
                            <th>Message</th>
                            <th>Date</th>
                          </tr>
                        </thead>
                        <tbody>
                          {messages.slice(0, 5).map((msg) => (
                            <tr key={msg.id}>
                              <td>
                                {msg.is_read ? (
                                  <span className="adm-badge adm-badge-gray">Read</span>
                                ) : (
                                  <span className="adm-badge adm-badge-blue">New</span>
                                )}
                              </td>
                              <td style={{ fontWeight: "600", color: "#fff" }}>{msg.email}</td>
                              <td style={{ color: "var(--adm-text-muted)", maxWidth: "350px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                                {msg.message}
                              </td>
                              <td style={{ color: "var(--adm-text-muted)" }}>
                                {new Date(msg.created_at).toLocaleDateString()}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    )}
                  </div>
                </div>
              )}

              {/* TAB 2: PROFILE & HERO */}
              {activeTab === "profile" && profile && (
                <form onSubmit={handleProfileSave}>
                  <div className="adm-card">
                    <div className="adm-card-header">
                      <h3 className="adm-card-title">Basic Information</h3>
                      <button type="submit" className="adm-btn adm-btn-primary">
                        💾 Save Profile Changes
                      </button>
                    </div>

                    <div className="adm-grid-2">
                      <div className="adm-form-group">
                        <label className="adm-label">Full Name</label>
                        <input
                          type="text"
                          className="adm-input"
                          value={profile.full_name}
                          onChange={(e) => setProfile({ ...profile, full_name: e.target.value })}
                          required
                        />
                      </div>
                      <div className="adm-form-group">
                        <label className="adm-label">Status Pill Text</label>
                        <input
                          type="text"
                          className="adm-input"
                          value={profile.status_text}
                          onChange={(e) => setProfile({ ...profile, status_text: e.target.value })}
                          required
                        />
                      </div>
                    </div>

                    <div className="adm-grid-2">
                      <div className="adm-form-group">
                        <label className="adm-label">Hero Headline (Line 1)</label>
                        <input
                          type="text"
                          className="adm-input"
                          value={profile.headline_line1}
                          onChange={(e) => setProfile({ ...profile, headline_line1: e.target.value })}
                          required
                        />
                      </div>
                      <div className="adm-form-group">
                        <label className="adm-label">Hero Headline (Line 2)</label>
                        <input
                          type="text"
                          className="adm-input"
                          value={profile.headline_line2}
                          onChange={(e) => setProfile({ ...profile, headline_line2: e.target.value })}
                          required
                        />
                      </div>
                    </div>

                    <div className="adm-form-group">
                      <label className="adm-label">Hero Subheadline</label>
                      <textarea
                        className="adm-textarea"
                        rows={3}
                        value={profile.subheadline}
                        onChange={(e) => setProfile({ ...profile, subheadline: e.target.value })}
                        required
                      />
                    </div>

                    <div className="adm-form-group">
                      <label className="adm-label">About / Bio</label>
                      <textarea
                        className="adm-textarea"
                        rows={3}
                        value={profile.bio}
                        onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                        required
                      />
                    </div>
                  </div>

                  <div className="adm-card">
                    <div className="adm-card-header">
                      <h3 className="adm-card-title">Contact &amp; Social Links</h3>
                    </div>

                    <div className="adm-grid-3">
                      <div className="adm-form-group">
                        <label className="adm-label">Email Address</label>
                        <input
                          type="email"
                          className="adm-input"
                          value={profile.email}
                          onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                          required
                        />
                      </div>
                      <div className="adm-form-group">
                        <label className="adm-label">Phone Number</label>
                        <input
                          type="text"
                          className="adm-input"
                          value={profile.phone}
                          onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                          required
                        />
                      </div>
                      <div className="adm-form-group">
                        <label className="adm-label">Location / City</label>
                        <input
                          type="text"
                          className="adm-input"
                          value={profile.location}
                          onChange={(e) => setProfile({ ...profile, location: e.target.value })}
                          required
                        />
                      </div>
                    </div>

                    <div className="adm-grid-3">
                      <div className="adm-form-group">
                        <label className="adm-label">GitHub URL</label>
                        <input
                          type="url"
                          className="adm-input"
                          value={profile.github_url}
                          onChange={(e) => setProfile({ ...profile, github_url: e.target.value })}
                          required
                        />
                      </div>
                      <div className="adm-form-group">
                        <label className="adm-label">LinkedIn URL</label>
                        <input
                          type="url"
                          className="adm-input"
                          value={profile.linkedin_url}
                          onChange={(e) => setProfile({ ...profile, linkedin_url: e.target.value })}
                          required
                        />
                      </div>
                      <div className="adm-form-group">
                        <label className="adm-label">Website URL</label>
                        <input
                          type="url"
                          className="adm-input"
                          value={profile.website_url}
                          onChange={(e) => setProfile({ ...profile, website_url: e.target.value })}
                          required
                        />
                      </div>
                    </div>
                  </div>

                  <div className="adm-card">
                    <div className="adm-card-header">
                      <h3 className="adm-card-title">Key Numbers &amp; Metrics</h3>
                    </div>

                    <div className="adm-grid-3">
                      <div className="adm-form-group">
                        <label className="adm-label">Years of Experience</label>
                        <input
                          type="text"
                          className="adm-input"
                          value={profile.years_experience}
                          onChange={(e) => setProfile({ ...profile, years_experience: e.target.value })}
                        />
                      </div>
                      <div className="adm-form-group">
                        <label className="adm-label">Projects Completed</label>
                        <input
                          type="text"
                          className="adm-input"
                          value={profile.projects_count}
                          onChange={(e) => setProfile({ ...profile, projects_count: e.target.value })}
                        />
                      </div>
                      <div className="adm-form-group">
                        <label className="adm-label">Happy Clients / Teams</label>
                        <input
                          type="text"
                          className="adm-input"
                          value={profile.clients_count}
                          onChange={(e) => setProfile({ ...profile, clients_count: e.target.value })}
                        />
                      </div>
                    </div>

                    <div style={{ display: "flex", justifyContent: "flex-end", marginTop: "12px" }}>
                      <button type="submit" className="adm-btn adm-btn-primary">
                        💾 Save Profile Changes
                      </button>
                    </div>
                  </div>
                </form>
              )}

              {/* TAB 3: PROJECTS */}
              {activeTab === "projects" && (
                <div className="adm-card">
                  <div className="adm-card-header">
                    <h3 className="adm-card-title">Projects ({projects.length})</h3>
                    <button className="adm-btn adm-btn-primary" onClick={() => openProjectModal()}>
                      + Add New Project
                    </button>
                  </div>

                  <table className="adm-table">
                    <thead>
                      <tr>
                        <th style={{ width: "60px" }}>Num</th>
                        <th>Title</th>
                        <th>Description</th>
                        <th>Link</th>
                        <th style={{ width: "140px", textAlign: "right" }}>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {projects.map((p) => (
                        <tr key={p.id}>
                          <td>
                            <span className="adm-badge adm-badge-blue">{p.num}</span>
                          </td>
                          <td style={{ fontWeight: "600", color: "#fff" }}>{p.title}</td>
                          <td style={{ color: "var(--adm-text-muted)", maxWidth: "320px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                            {p.description}
                          </td>
                          <td>
                            <a
                              href={p.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              style={{ color: "var(--adm-primary)", textDecoration: "none", fontSize: "12px" }}
                            >
                              Live &rarr;
                            </a>
                          </td>
                          <td style={{ textAlign: "right" }}>
                            <div style={{ display: "inline-flex", gap: "8px" }}>
                              <button
                                className="adm-btn adm-btn-secondary adm-btn-sm"
                                onClick={() => openProjectModal(p)}
                              >
                                Edit
                              </button>
                              <button
                                className="adm-btn adm-btn-danger adm-btn-sm"
                                onClick={() => handleDeleteProject(p.id)}
                              >
                                Delete
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {/* TAB 4: SERVICES */}
              {activeTab === "services" && (
                <div className="adm-card">
                  <div className="adm-card-header">
                    <h3 className="adm-card-title">Services ({services.length})</h3>
                    <button className="adm-btn adm-btn-primary" onClick={() => openServiceModal()}>
                      + Add New Service
                    </button>
                  </div>

                  <table className="adm-table">
                    <thead>
                      <tr>
                        <th style={{ width: "60px" }}>Num</th>
                        <th>Title</th>
                        <th>Description</th>
                        <th>Tags</th>
                        <th style={{ width: "140px", textAlign: "right" }}>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {services.map((s) => (
                        <tr key={s.id}>
                          <td>
                            <span className="adm-badge adm-badge-blue">{s.num}</span>
                          </td>
                          <td style={{ fontWeight: "600", color: "#fff" }}>{s.title}</td>
                          <td style={{ color: "var(--adm-text-muted)", maxWidth: "300px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                            {s.description}
                          </td>
                          <td>
                            <div style={{ display: "flex", gap: "4px", flexWrap: "wrap" }}>
                              {s.tags.slice(0, 3).map((t) => (
                                <span key={t} className="adm-badge adm-badge-gray">
                                  {t}
                                </span>
                              ))}
                            </div>
                          </td>
                          <td style={{ textAlign: "right" }}>
                            <div style={{ display: "inline-flex", gap: "8px" }}>
                              <button
                                className="adm-btn adm-btn-secondary adm-btn-sm"
                                onClick={() => openServiceModal(s)}
                              >
                                Edit
                              </button>
                              <button
                                className="adm-btn adm-btn-danger adm-btn-sm"
                                onClick={() => handleDeleteService(s.id)}
                              >
                                Delete
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {/* TAB: BLOG POSTS */}
              {activeTab === "blogs" && (
                <div className="adm-card">
                  <div className="adm-card-header">
                    <h3 className="adm-card-title">Engineering Blog Posts ({blogs.length})</h3>
                    <button className="adm-btn adm-btn-primary" onClick={() => openBlogModal()}>
                      + Write New Post
                    </button>
                  </div>

                  <table className="adm-table">
                    <thead>
                      <tr>
                        <th>Title &amp; Slug</th>
                        <th>Category</th>
                        <th>Status</th>
                        <th style={{ width: "160px" }}>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {blogs.map((b) => (
                        <tr key={b.id}>
                          <td>
                            <div style={{ fontWeight: 600, color: "#fff" }}>{b.title}</div>
                            <div style={{ fontSize: "12px", color: "var(--adm-text-muted)" }}>
                              /blog/{b.slug} &bull; {b.read_time}
                            </div>
                          </td>
                          <td>
                            <span className="adm-badge adm-badge-blue">{b.category}</span>
                          </td>
                          <td>
                            <span className={`adm-badge ${b.is_published ? "adm-badge-green" : "adm-badge-gray"}`}>
                              {b.is_published ? "Published" : "Draft"}
                            </span>
                          </td>
                          <td>
                            <div style={{ display: "flex", gap: "8px" }}>
                              <button
                                className="adm-btn adm-btn-secondary adm-btn-sm"
                                onClick={() => openBlogModal(b)}
                              >
                                Edit
                              </button>
                              <button
                                className="adm-btn adm-btn-danger adm-btn-sm"
                                onClick={() => handleDeleteBlog(b.id)}
                              >
                                Delete
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {/* TAB 5: WORK PROCESS */}
              {activeTab === "process" && (
                <div className="adm-card">
                  <div className="adm-card-header">
                    <h3 className="adm-card-title">Work Process Steps ({processSteps.length})</h3>
                    <button className="adm-btn adm-btn-primary" onClick={() => openProcessModal()}>
                      + Add Step
                    </button>
                  </div>

                  <table className="adm-table">
                    <thead>
                      <tr>
                        <th style={{ width: "60px" }}>Step</th>
                        <th>Title</th>
                        <th>Description</th>
                        <th style={{ width: "140px", textAlign: "right" }}>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {processSteps.map((st) => (
                        <tr key={st.id}>
                          <td>
                            <span className="adm-badge adm-badge-blue">{st.stepNumber}</span>
                          </td>
                          <td style={{ fontWeight: "600", color: "#fff" }}>{st.title}</td>
                          <td style={{ color: "var(--adm-text-muted)", maxWidth: "450px" }}>
                            {st.description}
                          </td>
                          <td style={{ textAlign: "right" }}>
                            <div style={{ display: "inline-flex", gap: "8px" }}>
                              <button
                                className="adm-btn adm-btn-secondary adm-btn-sm"
                                onClick={() => openProcessModal(st)}
                              >
                                Edit
                              </button>
                              <button
                                className="adm-btn adm-btn-danger adm-btn-sm"
                                onClick={() => handleDeleteProcess(st.id)}
                              >
                                Delete
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {/* TAB 6: TESTIMONIALS */}
              {activeTab === "testimonials" && (
                <div className="adm-card">
                  <div className="adm-card-header">
                    <h3 className="adm-card-title">Testimonials ({testimonials.length})</h3>
                    <button className="adm-btn adm-btn-primary" onClick={() => openTestimonialModal()}>
                      + Add Testimonial
                    </button>
                  </div>

                  <table className="adm-table">
                    <thead>
                      <tr>
                        <th>Author</th>
                        <th>Role / Company</th>
                        <th>Quote</th>
                        <th style={{ width: "140px", textAlign: "right" }}>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {testimonials.map((t) => (
                        <tr key={t.id}>
                          <td style={{ fontWeight: "600", color: "#fff" }}>{t.author}</td>
                          <td style={{ color: "var(--adm-text-muted)" }}>{t.role}</td>
                          <td style={{ color: "var(--adm-text-muted)", maxWidth: "350px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                            &ldquo;{t.quote}&rdquo;
                          </td>
                          <td style={{ textAlign: "right" }}>
                            <div style={{ display: "inline-flex", gap: "8px" }}>
                              <button
                                className="adm-btn adm-btn-secondary adm-btn-sm"
                                onClick={() => openTestimonialModal(t)}
                              >
                                Edit
                              </button>
                              <button
                                className="adm-btn adm-btn-danger adm-btn-sm"
                                onClick={() => handleDeleteTestimonial(t.id)}
                              >
                                Delete
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {/* TAB 7: FAQS */}
              {activeTab === "faqs" && (
                <div className="adm-card">
                  <div className="adm-card-header">
                    <h3 className="adm-card-title">Frequently Asked Questions ({faqs.length})</h3>
                    <button className="adm-btn adm-btn-primary" onClick={() => openFaqModal()}>
                      + Add FAQ
                    </button>
                  </div>

                  <table className="adm-table">
                    <thead>
                      <tr>
                        <th style={{ width: "300px" }}>Question</th>
                        <th>Answer</th>
                        <th style={{ width: "140px", textAlign: "right" }}>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {faqs.map((f) => (
                        <tr key={f.id}>
                          <td style={{ fontWeight: "600", color: "#fff" }}>{f.question}</td>
                          <td style={{ color: "var(--adm-text-muted)", maxWidth: "450px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                            {f.answer}
                          </td>
                          <td style={{ textAlign: "right" }}>
                            <div style={{ display: "inline-flex", gap: "8px" }}>
                              <button
                                className="adm-btn adm-btn-secondary adm-btn-sm"
                                onClick={() => openFaqModal(f)}
                              >
                                Edit
                              </button>
                              <button
                                className="adm-btn adm-btn-danger adm-btn-sm"
                                onClick={() => handleDeleteFaq(f.id)}
                              >
                                Delete
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {/* TAB 8: MESSAGES */}
              {activeTab === "messages" && (
                <div className="adm-card">
                  <div className="adm-card-header">
                    <h3 className="adm-card-title">Contact Messages ({messages.length})</h3>
                  </div>

                  {messages.length === 0 ? (
                    <p style={{ color: "var(--adm-text-muted)", fontSize: "14px", margin: "20px 0" }}>
                      No messages received yet.
                    </p>
                  ) : (
                    <table className="adm-table">
                      <thead>
                        <tr>
                          <th style={{ width: "80px" }}>Status</th>
                          <th style={{ width: "200px" }}>Sender Email</th>
                          <th>Message Body</th>
                          <th style={{ width: "140px" }}>Received At</th>
                          <th style={{ width: "160px", textAlign: "right" }}>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {messages.map((m) => (
                          <tr key={m.id}>
                            <td>
                              {m.is_read ? (
                                <span className="adm-badge adm-badge-gray">Read</span>
                              ) : (
                                <span className="adm-badge adm-badge-blue">New</span>
                              )}
                            </td>
                            <td style={{ fontWeight: "600", color: "#fff" }}>
                              <a
                                href={`mailto:${m.email}`}
                                style={{ color: "var(--adm-primary)", textDecoration: "none" }}
                              >
                                {m.email}
                              </a>
                            </td>
                            <td style={{ color: "#e2e8f0", whiteSpace: "pre-wrap" }}>
                              {m.message}
                            </td>
                            <td style={{ color: "var(--adm-text-muted)", fontSize: "12px" }}>
                              {new Date(m.created_at).toLocaleString()}
                            </td>
                            <td style={{ textAlign: "right" }}>
                              <div style={{ display: "inline-flex", gap: "8px" }}>
                                <button
                                  className="adm-btn adm-btn-secondary adm-btn-sm"
                                  onClick={() => handleToggleMessageRead(m.id, m.is_read)}
                                >
                                  {m.is_read ? "Mark Unread" : "Mark Read"}
                                </button>
                                <button
                                  className="adm-btn adm-btn-danger adm-btn-sm"
                                  onClick={() => handleDeleteMessage(m.id)}
                                >
                                  Delete
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>
              )}
            </>
          )}
        </div>
      </main>

      {/* MODAL: PROJECT */}
      {projectModal.isOpen && (
        <div className="adm-modal-overlay" onClick={() => setProjectModal({ isOpen: false })}>
          <div className="adm-modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="adm-modal-header">
              <h4 className="adm-modal-title">
                {editingProject.id ? "Edit Project" : "Add New Project"}
              </h4>
              <button
                className="adm-modal-close"
                onClick={() => setProjectModal({ isOpen: false })}
              >
                &times;
              </button>
            </div>

            <form onSubmit={handleSaveProject}>
              <div className="adm-grid-2">
                <div className="adm-form-group">
                  <label className="adm-label">Project Number (e.g. 01)</label>
                  <input
                    type="text"
                    className="adm-input"
                    value={editingProject.num}
                    onChange={(e) => setEditingProject({ ...editingProject, num: e.target.value })}
                    required
                  />
                </div>
                <div className="adm-form-group">
                  <label className="adm-label">Display Order</label>
                  <input
                    type="number"
                    className="adm-input"
                    value={editingProject.display_order}
                    onChange={(e) => setEditingProject({ ...editingProject, display_order: Number(e.target.value) })}
                    required
                  />
                </div>
              </div>

              <div className="adm-form-group">
                <label className="adm-label">Project Title</label>
                <input
                  type="text"
                  className="adm-input"
                  value={editingProject.title}
                  onChange={(e) => setEditingProject({ ...editingProject, title: e.target.value })}
                  required
                />
              </div>

              <div className="adm-form-group">
                <label className="adm-label">Description</label>
                <textarea
                  className="adm-textarea"
                  rows={3}
                  value={editingProject.description}
                  onChange={(e) => setEditingProject({ ...editingProject, description: e.target.value })}
                  required
                />
              </div>

              <div className="adm-form-group">
                <label className="adm-label">Image URL / Path</label>
                <input
                  type="text"
                  className="adm-input"
                  value={editingProject.image}
                  onChange={(e) => setEditingProject({ ...editingProject, image: e.target.value })}
                  required
                />
              </div>

              <div className="adm-form-group">
                <label className="adm-label">Project / Demo Link</label>
                <input
                  type="text"
                  className="adm-input"
                  value={editingProject.href}
                  onChange={(e) => setEditingProject({ ...editingProject, href: e.target.value })}
                  required
                />
              </div>

              <div className="adm-form-group">
                <label className="adm-label">Tech Tags (comma separated)</label>
                <input
                  type="text"
                  className="adm-input"
                  placeholder="e.g. Next.js, PostgreSQL, RabbitMQ"
                  value={editingProject.tags}
                  onChange={(e) => setEditingProject({ ...editingProject, tags: e.target.value })}
                  required
                />
              </div>

              <div className="adm-modal-actions">
                <button
                  type="button"
                  className="adm-btn adm-btn-secondary"
                  onClick={() => setProjectModal({ isOpen: false })}
                >
                  Cancel
                </button>
                <button type="submit" className="adm-btn adm-btn-primary">
                  Save Project
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: SERVICE */}
      {serviceModal.isOpen && (
        <div className="adm-modal-overlay" onClick={() => setServiceModal({ isOpen: false })}>
          <div className="adm-modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="adm-modal-header">
              <h4 className="adm-modal-title">
                {editingService.id ? "Edit Service" : "Add New Service"}
              </h4>
              <button
                className="adm-modal-close"
                onClick={() => setServiceModal({ isOpen: false })}
              >
                &times;
              </button>
            </div>

            <form onSubmit={handleSaveService}>
              <div className="adm-grid-2">
                <div className="adm-form-group">
                  <label className="adm-label">Service Number</label>
                  <input
                    type="text"
                    className="adm-input"
                    value={editingService.num}
                    onChange={(e) => setEditingService({ ...editingService, num: e.target.value })}
                    required
                  />
                </div>
                <div className="adm-form-group">
                  <label className="adm-label">Display Order</label>
                  <input
                    type="number"
                    className="adm-input"
                    value={editingService.display_order}
                    onChange={(e) => setEditingService({ ...editingService, display_order: Number(e.target.value) })}
                    required
                  />
                </div>
              </div>

              <div className="adm-form-group">
                <label className="adm-label">Service Title</label>
                <input
                  type="text"
                  className="adm-input"
                  value={editingService.title}
                  onChange={(e) => setEditingService({ ...editingService, title: e.target.value })}
                  required
                />
              </div>

              <div className="adm-form-group">
                <label className="adm-label">Description</label>
                <textarea
                  className="adm-textarea"
                  rows={3}
                  value={editingService.description}
                  onChange={(e) => setEditingService({ ...editingService, description: e.target.value })}
                  required
                />
              </div>

              <div className="adm-form-group">
                <label className="adm-label">Service Link</label>
                <input
                  type="text"
                  className="adm-input"
                  value={editingService.href}
                  onChange={(e) => setEditingService({ ...editingService, href: e.target.value })}
                  required
                />
              </div>

              <div className="adm-form-group">
                <label className="adm-label">Tags (comma separated)</label>
                <input
                  type="text"
                  className="adm-input"
                  value={editingService.tags}
                  onChange={(e) => setEditingService({ ...editingService, tags: e.target.value })}
                  required
                />
              </div>

              <div className="adm-form-group">
                <label style={{ display: "flex", alignItems: "center", gap: "8px", cursor: "pointer", color: "#cbd5e1", fontSize: "14px" }}>
                  <input
                    type="checkbox"
                    checked={editingService.is_filled_icon}
                    onChange={(e) => setEditingService({ ...editingService, is_filled_icon: e.target.checked })}
                  />
                  Highlight Service with Filled Accent Icon
                </label>
              </div>

              <div className="adm-modal-actions">
                <button
                  type="button"
                  className="adm-btn adm-btn-secondary"
                  onClick={() => setServiceModal({ isOpen: false })}
                >
                  Cancel
                </button>
                <button type="submit" className="adm-btn adm-btn-primary">
                  Save Service
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: PROCESS STEP */}
      {processModal.isOpen && (
        <div className="adm-modal-overlay" onClick={() => setProcessModal({ isOpen: false })}>
          <div className="adm-modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="adm-modal-header">
              <h4 className="adm-modal-title">
                {editingProcess.id ? "Edit Process Step" : "Add Process Step"}
              </h4>
              <button
                className="adm-modal-close"
                onClick={() => setProcessModal({ isOpen: false })}
              >
                &times;
              </button>
            </div>

            <form onSubmit={handleSaveProcess}>
              <div className="adm-grid-2">
                <div className="adm-form-group">
                  <label className="adm-label">Step Number (e.g. 01)</label>
                  <input
                    type="text"
                    className="adm-input"
                    value={editingProcess.step_number}
                    onChange={(e) => setEditingProcess({ ...editingProcess, step_number: e.target.value })}
                    required
                  />
                </div>
                <div className="adm-form-group">
                  <label className="adm-label">Display Order</label>
                  <input
                    type="number"
                    className="adm-input"
                    value={editingProcess.display_order}
                    onChange={(e) => setEditingProcess({ ...editingProcess, display_order: Number(e.target.value) })}
                    required
                  />
                </div>
              </div>

              <div className="adm-form-group">
                <label className="adm-label">Step Title</label>
                <input
                  type="text"
                  className="adm-input"
                  value={editingProcess.title}
                  onChange={(e) => setEditingProcess({ ...editingProcess, title: e.target.value })}
                  required
                />
              </div>

              <div className="adm-form-group">
                <label className="adm-label">Description</label>
                <textarea
                  className="adm-textarea"
                  rows={3}
                  value={editingProcess.description}
                  onChange={(e) => setEditingProcess({ ...editingProcess, description: e.target.value })}
                  required
                />
              </div>

              <div className="adm-form-group">
                <label className="adm-label">Image URL / Path</label>
                <input
                  type="text"
                  className="adm-input"
                  value={editingProcess.image}
                  onChange={(e) => setEditingProcess({ ...editingProcess, image: e.target.value })}
                  required
                />
              </div>

              <div className="adm-modal-actions">
                <button
                  type="button"
                  className="adm-btn adm-btn-secondary"
                  onClick={() => setProcessModal({ isOpen: false })}
                >
                  Cancel
                </button>
                <button type="submit" className="adm-btn adm-btn-primary">
                  Save Step
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: TESTIMONIAL */}
      {testimonialModal.isOpen && (
        <div className="adm-modal-overlay" onClick={() => setTestimonialModal({ isOpen: false })}>
          <div className="adm-modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="adm-modal-header">
              <h4 className="adm-modal-title">
                {editingTestimonial.id ? "Edit Testimonial" : "Add Testimonial"}
              </h4>
              <button
                className="adm-modal-close"
                onClick={() => setTestimonialModal({ isOpen: false })}
              >
                &times;
              </button>
            </div>

            <form onSubmit={handleSaveTestimonial}>
              <div className="adm-grid-2">
                <div className="adm-form-group">
                  <label className="adm-label">Author Name</label>
                  <input
                    type="text"
                    className="adm-input"
                    value={editingTestimonial.author}
                    onChange={(e) => setEditingTestimonial({ ...editingTestimonial, author: e.target.value })}
                    required
                  />
                </div>
                <div className="adm-form-group">
                  <label className="adm-label">Role / Company</label>
                  <input
                    type="text"
                    className="adm-input"
                    value={editingTestimonial.role}
                    onChange={(e) => setEditingTestimonial({ ...editingTestimonial, role: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="adm-form-group">
                <label className="adm-label">Testimonial Quote</label>
                <textarea
                  className="adm-textarea"
                  rows={4}
                  value={editingTestimonial.quote}
                  onChange={(e) => setEditingTestimonial({ ...editingTestimonial, quote: e.target.value })}
                  required
                />
              </div>

              <div className="adm-grid-2">
                <div className="adm-form-group">
                  <label className="adm-label">Avatar Image URL</label>
                  <input
                    type="text"
                    className="adm-input"
                    value={editingTestimonial.avatar}
                    onChange={(e) => setEditingTestimonial({ ...editingTestimonial, avatar: e.target.value })}
                    required
                  />
                </div>
                <div className="adm-form-group">
                  <label className="adm-label">Display Order</label>
                  <input
                    type="number"
                    className="adm-input"
                    value={editingTestimonial.display_order}
                    onChange={(e) => setEditingTestimonial({ ...editingTestimonial, display_order: Number(e.target.value) })}
                    required
                  />
                </div>
              </div>

              <div className="adm-form-group">
                <label style={{ display: "flex", alignItems: "center", gap: "8px", cursor: "pointer", color: "#cbd5e1", fontSize: "14px" }}>
                  <input
                    type="checkbox"
                    checked={editingTestimonial.is_dark}
                    onChange={(e) => setEditingTestimonial({ ...editingTestimonial, is_dark: e.target.checked })}
                  />
                  Dark Card Theme Highlight
                </label>
              </div>

              <div className="adm-modal-actions">
                <button
                  type="button"
                  className="adm-btn adm-btn-secondary"
                  onClick={() => setTestimonialModal({ isOpen: false })}
                >
                  Cancel
                </button>
                <button type="submit" className="adm-btn adm-btn-primary">
                  Save Testimonial
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: FAQ */}
      {faqModal.isOpen && (
        <div className="adm-modal-overlay" onClick={() => setFaqModal({ isOpen: false })}>
          <div className="adm-modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="adm-modal-header">
              <h4 className="adm-modal-title">
                {editingFaq.id ? "Edit FAQ" : "Add FAQ Item"}
              </h4>
              <button
                className="adm-modal-close"
                onClick={() => setFaqModal({ isOpen: false })}
              >
                &times;
              </button>
            </div>

            <form onSubmit={handleSaveFaq}>
              <div className="adm-grid-2">
                <div className="adm-form-group">
                  <label className="adm-label">Display Order</label>
                  <input
                    type="number"
                    className="adm-input"
                    value={editingFaq.display_order}
                    onChange={(e) => setEditingFaq({ ...editingFaq, display_order: Number(e.target.value) })}
                    required
                  />
                </div>
              </div>

              <div className="adm-form-group">
                <label className="adm-label">Question</label>
                <input
                  type="text"
                  className="adm-input"
                  value={editingFaq.question}
                  onChange={(e) => setEditingFaq({ ...editingFaq, question: e.target.value })}
                  required
                />
              </div>

              <div className="adm-form-group">
                <label className="adm-label">Answer</label>
                <textarea
                  className="adm-textarea"
                  rows={4}
                  value={editingFaq.answer}
                  onChange={(e) => setEditingFaq({ ...editingFaq, answer: e.target.value })}
                  required
                />
              </div>

              <div className="adm-modal-actions">
                <button
                  type="button"
                  className="adm-btn adm-btn-secondary"
                  onClick={() => setFaqModal({ isOpen: false })}
                >
                  Cancel
                </button>
                <button type="submit" className="adm-btn adm-btn-primary">
                  Save FAQ
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: BLOG POST */}
      {blogModal.isOpen && (
        <div className="adm-modal-overlay" onClick={() => setBlogModal({ isOpen: false })}>
          <div className="adm-modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: "680px" }}>
            <div className="adm-modal-header">
              <h4 className="adm-modal-title">
                {editingBlog.id ? "Edit Blog Post" : "Write New Blog Post"}
              </h4>
              <button
                className="adm-modal-close"
                onClick={() => setBlogModal({ isOpen: false })}
              >
                &times;
              </button>
            </div>

            <form onSubmit={handleSaveBlog}>
              <div className="adm-form-group">
                <label className="adm-label">Article Title</label>
                <input
                  type="text"
                  className="adm-input"
                  value={editingBlog.title}
                  onChange={(e) => setEditingBlog({ ...editingBlog, title: e.target.value })}
                  required
                />
              </div>

              <div className="adm-grid-2">
                <div className="adm-form-group">
                  <label className="adm-label">URL Slug (auto-generated if blank)</label>
                  <input
                    type="text"
                    className="adm-input"
                    value={editingBlog.slug}
                    onChange={(e) => setEditingBlog({ ...editingBlog, slug: e.target.value })}
                    placeholder="e.g. scaling-rabbitmq-workers"
                  />
                </div>
                <div className="adm-form-group">
                  <label className="adm-label">Category</label>
                  <input
                    type="text"
                    className="adm-input"
                    value={editingBlog.category}
                    onChange={(e) => setEditingBlog({ ...editingBlog, category: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="adm-grid-2">
                <div className="adm-form-group">
                  <label className="adm-label">Read Time</label>
                  <input
                    type="text"
                    className="adm-input"
                    value={editingBlog.read_time}
                    onChange={(e) => setEditingBlog({ ...editingBlog, read_time: e.target.value })}
                    placeholder="5 min read"
                    required
                  />
                </div>
                <div className="adm-form-group">
                  <label className="adm-label">Display Order</label>
                  <input
                    type="number"
                    className="adm-input"
                    value={editingBlog.display_order}
                    onChange={(e) => setEditingBlog({ ...editingBlog, display_order: Number(e.target.value) })}
                    required
                  />
                </div>
              </div>

              <div className="adm-form-group">
                <label className="adm-label">Short Excerpt</label>
                <textarea
                  className="adm-textarea"
                  rows={2}
                  value={editingBlog.excerpt}
                  onChange={(e) => setEditingBlog({ ...editingBlog, excerpt: e.target.value })}
                  required
                />
              </div>

              <div className="adm-form-group">
                <label className="adm-label">Article Content (supports ## Headings, - Bullets, `code`, **bold**)</label>
                <textarea
                  className="adm-textarea"
                  rows={8}
                  value={editingBlog.content}
                  onChange={(e) => setEditingBlog({ ...editingBlog, content: e.target.value })}
                  required
                />
              </div>

              <div className="adm-grid-2">
                <div className="adm-form-group">
                  <label className="adm-label">Tags (comma separated)</label>
                  <input
                    type="text"
                    className="adm-input"
                    value={editingBlog.tags}
                    onChange={(e) => setEditingBlog({ ...editingBlog, tags: e.target.value })}
                    placeholder="RabbitMQ, PostgreSQL, Next.js"
                  />
                </div>
                <div className="adm-form-group" style={{ display: "flex", alignItems: "center", gap: "10px", paddingTop: "24px" }}>
                  <input
                    type="checkbox"
                    id="blog-published-chk"
                    checked={editingBlog.is_published}
                    onChange={(e) => setEditingBlog({ ...editingBlog, is_published: e.target.checked })}
                  />
                  <label htmlFor="blog-published-chk" className="adm-label" style={{ marginBottom: 0 }}>
                    Published on live portfolio
                  </label>
                </div>
              </div>

              <div className="adm-modal-actions">
                <button
                  type="button"
                  className="adm-btn adm-btn-secondary"
                  onClick={() => setBlogModal({ isOpen: false })}
                >
                  Cancel
                </button>
                <button type="submit" className="adm-btn adm-btn-primary">
                  Save Blog Post
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
