"use client";
import Link from "next/link";
import { useState } from "react";

export default function AdminShell({ children }: { children: React.ReactNode }) {
    const [isExpanded, setIsExpanded] = useState(false);
  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#f4f5f7" }}>
      {/* Sidebar */}
      <aside
        style={{
          width: isExpanded ? "240px" : "40px",
          overflow: "hidden",
          background: "#1a1a2e",
          color: "#ccc",
          display: "flex",
          flexDirection: "column",
          flexShrink: 0,
          transition: "width 0.3s ease",
        }}
      >
        {/* Brand */}
        <div
          style={{
            padding: "1.5rem 1.25rem 1rem",
            borderBottom: "1px solid rgba(255,255,255,0.08)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "4px" }}>
            <div
              style={{
                width: "28px",
                height: "28px",
                background: "#c1121f",
                borderRadius: "4px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "0.75rem",
                fontWeight: "900",
                color: "#fff",
              }}
              onClick={() => setIsExpanded(!isExpanded)}
            >
              GN
            </div>
            <div>
              <div
                style={{
                  fontFamily: "var(--font-merriweather), serif",
                  fontWeight: "700",
                  fontSize: "0.9rem",
                  color: "#fff",
                }}
              >
                Globanex News
              </div>
              <div style={{ fontSize: "0.6rem", color: "#666", letterSpacing: "0.08em" }}>
                CMS ADMIN
              </div>
            </div>
          </div>
        </div>

        {/* Nav links */}
        <nav style={{ padding: "1rem 0", flex: 1 }}>
          <div
            style={{
              fontSize: "0.6rem",
              fontWeight: "700",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "#555",
              padding: "0 1.25rem",
              marginBottom: "0.5rem",
            }}
          >
            Content
          </div>
          {[
            { href: "/admin", label: "Dashboard", icon: "📊" },
            { href: "/admin/articles", label: "All Articles", icon: "📰" },
            { href: "/admin/new", label: "New Article", icon: "✏️" },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                padding: "10px 1.25rem",
                color: "#ccc",
                textDecoration: "none",
                fontSize: "0.85rem",
                fontWeight: "500",
                transition: "background 0.15s, color 0.15s",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.background = "rgba(193,18,31,0.15)";
                (e.currentTarget as HTMLAnchorElement).style.color = "#fff";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.background = "transparent";
                (e.currentTarget as HTMLAnchorElement).style.color = "#ccc";
              }}
            >
              <span style={{ fontSize: "0.9rem" }}>{item.icon}</span>
              {item.label}
            </Link>
          ))}

          <div
            style={{
              fontSize: "0.6rem",
              fontWeight: "700",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "#555",
              padding: "0 1.25rem",
              marginTop: "1.5rem",
              marginBottom: "0.5rem",
            }}
          >
            Site
          </div>
          <Link
            href="/"
            target="_blank"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              padding: "10px 1.25rem",
              color: "#ccc",
              textDecoration: "none",
              fontSize: "0.85rem",
              fontWeight: "500",
              transition: "background 0.15s, color 0.15s",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.background = "rgba(193,18,31,0.15)";
              (e.currentTarget as HTMLAnchorElement).style.color = "#fff";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.background = "transparent";
              (e.currentTarget as HTMLAnchorElement).style.color = "#ccc";
            }}
          >
            <span style={{ fontSize: "0.9rem" }}>🌐</span>
            View Website
          </Link>
        </nav>

        {/* Footer */}
        <div
          style={{
            padding: "1rem 1.25rem",
            borderTop: "1px solid rgba(255,255,255,0.08)",
            fontSize: "0.72rem",
            color: "#555",
            display: "flex",
            flexDirection: "column",
            gap: "0.5rem"
          }}
        >
          <div>Globanex News CMS v1.0</div>
          <button
            onClick={async () => {
              await fetch("/api/auth/logout", { method: "POST" });
              window.location.href = "/admin/login";
            }}
            style={{
              background: "none",
              border: "none",
              color: "#c1121f",
              cursor: "pointer",
              fontSize: "0.7rem",
              fontWeight: "700",
              textAlign: "left",
              padding: 0,
              textTransform: "uppercase",
              letterSpacing: "0.05em"
            }}
          >
            Logout session
          </button>
        </div>
      </aside>

      {/* Main content area */}
      <div style={{ flex: 1, overflow: "auto", minWidth: 0 }}>
        {/* Top bar */}
        <div
          style={{
            background: "#fff",
            borderBottom: "1px solid #e0e0e0",
            padding: "0.9rem 1.5rem",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div>
            <span style={{ fontSize: "0.85rem", color: "#888" }}>
              Content Management System
            </span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
            <div
              style={{
                width: "32px",
                height: "32px",
                borderRadius: "50%",
                background: "linear-gradient(135deg, #c1121f, #7b0d12)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#fff",
                fontSize: "0.8rem",
                fontWeight: "700",
              }}
            >
              A
            </div>
            <span style={{ fontSize: "0.82rem", fontWeight: "600", color: "#333" }}>
              Admin
            </span>
          </div>
        </div>

        {/* Page content */}
        <div style={{ padding: "1.5rem" }}>{children}</div>
      </div>
    </div>
  );
}
