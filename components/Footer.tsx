"use client";
import Link from "next/link";

export default function Footer() {
  const year = new Date().getFullYear();
  const categories = [
    "World",
    "Politics",
    "Business",
    "Science",
    "Sports",
    "Technology",
    "Health",
    "Entertainment",
  ];

  return (
    <footer
      style={{
        background: "#1a1a1a",
        color: "#ccc",
        marginTop: "3rem",
      }}
    >
      <style>{`
        .footer-grid {
          display: grid;
          grid-template-columns: 1fr; /* Stacked on mobile */
          gap: 2.5rem;
          padding: 2.5rem 1.5rem;
          max-width: 1280px;
          margin: 0 auto;
        }

        @media (min-width: 768px) {
          .footer-grid {
            grid-template-columns: 2fr 1fr 1fr 1fr; /* 4 columns on desktop */
            gap: 2rem;
          }
        }

        .footer-nav-link {
          color: #999;
          text-decoration: none;
          font-size: 0.82rem;
          transition: color 0.15s;
        }

        .footer-nav-link:hover {
          color: #fff !important;
        }

        .social-link {
          font-size: 0.7rem;
          font-weight: 700;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          color: #888;
          text-decoration: none;
          transition: color 0.15s;
        }

        .social-link:hover {
          color: #c1121f !important;
        }
      `}</style>

      {/* Top footer */}
      <div className="footer-grid">
        {/* Brand */}
        <div>
          <div style={{ marginBottom: "1.25rem" }}>
            <span
              style={{
                fontFamily: "var(--font-merriweather), Georgia, serif",
                fontSize: "1.5rem",
                fontWeight: "900",
                color: "#c1121f",
              }}
            >
              Globanex
            </span>
            <span
              style={{
                fontFamily: "var(--font-merriweather), Georgia, serif",
                fontSize: "1.5rem",
                fontWeight: "900",
                color: "#fff",
                marginLeft: "5px",
              }}
            >
              News
            </span>
          </div>
          <p style={{ fontSize: "0.82rem", lineHeight: "1.6", color: "#999", maxWidth: "320px" }}>
            Independent, accurate and fair journalism covering the events that shape our world. Trusted by readers since 1965.
          </p>
          <div style={{ display: "flex", gap: "0.75rem", marginTop: "1.5rem", flexWrap: "wrap" }}>
            {["Twitter", "Facebook", "Instagram", "RSS"].map((social) => (
              <a key={social} href="#" className="social-link">
                {social}
              </a>
            ))}
          </div>
        </div>

        {/* Sections */}
        <div>
          <h4
            style={{
              fontSize: "0.7rem",
              fontWeight: "700",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "#fff",
              marginBottom: "1rem",
            }}
          >
            Sections
          </h4>
          <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.6rem", padding: 0, margin: 0 }}>
            {categories.slice(0, 4).map((cat) => (
              <li key={cat}>
                <Link href={`/category/${cat.toLowerCase()}`} className="footer-nav-link">
                  {cat}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* More */}
        <div>
          <h4
            style={{
              fontSize: "0.7rem",
              fontWeight: "700",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "#fff",
              marginBottom: "1rem",
            }}
          >
            More
          </h4>
          <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.6rem", padding: 0, margin: 0 }}>
            {categories.slice(4).map((cat) => (
              <li key={cat}>
                <Link href={`/category/${cat.toLowerCase()}`} className="footer-nav-link">
                  {cat}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Company */}
        <div>
          <h4
            style={{
              fontSize: "0.7rem",
              fontWeight: "700",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "#fff",
              marginBottom: "1rem",
            }}
          >
            Company
          </h4>
          <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.6rem", padding: 0, margin: 0 }}>
            {["About Us", "Editorial Standards", "Careers", "Contact", "Privacy Policy", "Terms of Use"].map((item) => (
              <li key={item}>
                <a href="#" className="footer-nav-link">
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom strip */}
      <div
        style={{
          borderTop: "1px solid #333",
          padding: "1.5rem 1.5rem",
          textAlign: "center",
          fontSize: "0.72rem",
          color: "#666",
          lineHeight: "1.5"
        }}
      >
        © {year} Globanex News. All rights reserved. <br style={{ display: 'block' }} className="mobile-only" />
        Independent journalism for a connected world.
      </div>
    </footer>
  );
}