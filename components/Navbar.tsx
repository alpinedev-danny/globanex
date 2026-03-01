"use client";
import Link from "next/link";
import { useState } from "react";

const CATEGORIES = [
  "World",
  "Politics",
  "Business",
  "Science",
  "Sports",
  "Technology",
  "Health",
  "Entertainment",
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const now = new Date();
  const dateStr = now.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <header>
      {/* Top utility strip */}
      <div style={{ backgroundColor: "#1a1a1a", color: "#aaa", fontSize: "0.72rem" }}>
        <div
          style={{
            maxWidth: "1280px",
            margin: "0 auto",
            padding: "6px 1.5rem",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span>{dateStr}</span>
        </div>
      </div>

      {/* Main header */}
      <div
        style={{
          borderBottom: "1px solid #e0e0e0",
          background: "#fff",
        }}
      >
        <div
          style={{
            maxWidth: "1280px",
            margin: "0 auto",
            padding: "1rem 1.5rem",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          {/* Logo */}
          <Link href="/" style={{ textDecoration: "none" }}>
            <div style={{ display: "flex", alignItems: "baseline", gap: "2px" }}>
              <span
                style={{
                  fontFamily: "var(--font-merriweather), Georgia, serif",
                  fontSize: "1.9rem",
                  fontWeight: "900",
                  color: "#c1121f",
                  letterSpacing: "-1px",
                }}
              >
                Globanex
              </span>
              <span
                style={{
                  fontFamily: "var(--font-merriweather), Georgia, serif",
                  fontSize: "1.9rem",
                  fontWeight: "900",
                  color: "#1a1a1a",
                  letterSpacing: "-1px",
                  marginLeft: "6px",
                }}
              >
                News
              </span>
            </div>
            <div
              style={{
                fontSize: "0.6rem",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "#888",
                marginTop: "-2px",
              }}
            >
              Independent Global Journalism Since 1965
            </div>
          </Link>

          {/* Right side actions */}
          <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
            {/* Search */}
            {searchOpen ? (
              <form 
                onSubmit={(e) => {
                  e.preventDefault();
                  if (searchQuery.trim()) {
                    window.location.href = `/search?q=${encodeURIComponent(searchQuery.trim())}`;
                  }
                }}
                style={{ display: "flex", alignItems: "center", gap: "6px" }}
              >
                <input
                  type="text"
                  placeholder="Search headlines..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  autoFocus
                  style={{
                    border: "1px solid #ccc",
                    borderRadius: "3px",
                    padding: "5px 10px",
                    fontSize: "0.85rem",
                    outline: "none",
                    width: "220px",
                  }}
                />
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  style={{
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    color: "#555",
                    fontSize: "1.1rem",
                  }}
                >
                  ✕
                </button>
              </form>
            ) : (
              <button
                onClick={() => setSearchOpen(true)}
                aria-label="Open search"
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  color: "#333",
                  display: "flex",
                  alignItems: "center",
                }}
              >
                <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
              </button>
            )}

            {/* Mobile hamburger */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                display: "none",
                flexDirection: "column",
                gap: "5px",
              }}
              className="mobile-menu-btn"
            >
              <span style={{ display: "block", width: "22px", height: "2px", background: "#333" }} />
              <span style={{ display: "block", width: "22px", height: "2px", background: "#333" }} />
              <span style={{ display: "block", width: "22px", height: "2px", background: "#333" }} />
            </button>
          </div>
        </div>
      </div>

      {/* Category nav bar */}
      <nav
        style={{
          borderBottom: "3px solid #c1121f",
          background: "#fff",
          overflowX: "auto",
        }}
      >
        <div
          style={{
            maxWidth: "1280px",
            margin: "0 auto",
            padding: "0 1.5rem",
            display: "flex",
            gap: "0",
          }}
        >
          <Link
            href="/"
            style={{
              padding: "10px 14px",
              fontSize: "0.78rem",
              fontWeight: "700",
              letterSpacing: "0.05em",
              textTransform: "uppercase",
              color: "#fff",
              background: "#c1121f",
              textDecoration: "none",
              whiteSpace: "nowrap",
            }}
          >
            Home
          </Link>
          {CATEGORIES.map((cat) => (
            <Link
              key={cat}
              href={`/category/${cat.toLowerCase()}`}
              style={{
                padding: "10px 14px",
                fontSize: "0.78rem",
                fontWeight: "600",
                letterSpacing: "0.05em",
                textTransform: "uppercase",
                color: "#1a1a1a",
                textDecoration: "none",
                whiteSpace: "nowrap",
                transition: "color 0.15s, background 0.15s",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.color = "#c1121f";
                (e.currentTarget as HTMLAnchorElement).style.background = "#fef2f2";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.color = "#1a1a1a";
                (e.currentTarget as HTMLAnchorElement).style.background = "transparent";
              }}
            >
              {cat}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
