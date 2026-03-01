import Link from "next/link";
import { getAllArticles } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function AdminDashboard() {
  const articles = await getAllArticles();
  
  // Data processing
  const categoryCount: Record<string, number> = {};
  for (const a of articles) {
    categoryCount[a.category] = (categoryCount[a.category] || 0) + 1;
  }
  
  const totalViews = articles.reduce((sum, a) => sum + (a.views || 0), 0);
  const featuredCount = articles.filter((a) => a.featured).length;
  const recentArticles = articles.filter(
    (a) => Date.now() - new Date(a.publishedAt).getTime() < 7 * 86400000
  ).length;

  return (
    <div className="dashboard-wrapper">
      <style>{`
        .dashboard-wrapper {
          max-width: 1200px;
          margin: 0 auto;
          padding: 1rem;
        }

        /* Stats Grid - Responsive */
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(1, 1fr);
          gap: 1rem;
          margin-bottom: 2rem;
        }

        @media (min-width: 640px) { .stats-grid { grid-template-columns: repeat(2, 1fr); } }
        @media (min-width: 1024px) { .stats-grid { grid-template-columns: repeat(4, 1fr); } }

        /* Main Content Grid */
        .main-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1.5rem;
        }

        @media (min-width: 1024px) { .main-grid { grid-template-columns: 2fr 1fr; } }

        /* Table Responsiveness */
        .table-container {
          background: #fff;
          border: 1px solid #e8e8e8;
          border-radius: 6px;
          overflow-x: auto;
        }

        .admin-table {
          width: 100%;
          border-collapse: collapse;
          min-width: 600px; /* Ensures table doesn't collapse too much */
        }

        .admin-table-row:hover {
          background-color: #fafafa;
        }

        .btn-primary:hover { opacity: 0.9; transform: translateY(-1px); }
        .btn-secondary:hover { background: #eeeeee !important; }
      `}</style>

      {/* Page header */}
      <div style={{ marginBottom: "1.5rem" }}>
        <h1 style={{ fontSize: "1.6rem", fontWeight: "900", color: "#1a1a1a", marginBottom: "0.25rem" }}>
          Dashboard
        </h1>
        <p style={{ color: "#666", fontSize: "0.85rem" }}>
          Welcome back. Here is what's happening with <strong>Globanex News</strong> today.
        </p>
      </div>

      {/* Stats cards */}
      <div className="stats-grid">
        {[
          { label: "Total Articles", value: articles.length, icon: "📰", color: "#c1121f" },
          { label: "Total Views", value: totalViews.toLocaleString(), icon: "📈", color: "#8b5cf6" },
          { label: "Featured Stories", value: featuredCount, icon: "⭐", color: "#d97706" },
          { label: "Published 7d", value: recentArticles, icon: "📅", color: "#16a34a" },
        ].map((stat) => (
          <div key={stat.label} style={{ background: "#fff", border: "1px solid #e8e8e8", borderRadius: "8px", padding: "1.25rem", display: "flex", alignItems: "center", gap: "1rem" }}>
            <div style={{ width: "48px", height: "48px", borderRadius: "10px", background: `${stat.color}12`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.4rem" }}>
              {stat.icon}
            </div>
            <div>
              <div style={{ fontSize: "1.5rem", fontWeight: "800", color: "#1a1a1a", lineHeight: "1.1" }}>{stat.value}</div>
              <div style={{ fontSize: "0.75rem", color: "#888", fontWeight: "500", marginTop: "4px", textTransform: "uppercase", letterSpacing: "0.02em" }}>{stat.label}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="main-grid">
        {/* Recent articles */}
        <div className="table-container">
          <div style={{ padding: "1.25rem", borderBottom: "1px solid #f0f0f0", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <h2 style={{ fontSize: "1rem", fontWeight: "800", color: "#1a1a1a" }}>Recent Articles</h2>
            <Link href="/admin/new" className="btn-primary" style={{ background: "#c1121f", color: "#fff", padding: "8px 16px", borderRadius: "6px", fontSize: "0.75rem", fontWeight: "700", textDecoration: "none", transition: "all 0.2s" }}>
              + Write Article
            </Link>
          </div>

          <table className="admin-table">
            <thead>
              <tr style={{ background: "#fafafa" }}>
                {["Title", "Category", "Author", "Date", "Actions"].map((h) => (
                  <th key={h} style={{ padding: "12px 1rem", textAlign: "left", fontSize: "0.65rem", fontWeight: "700", letterSpacing: "0.08em", textTransform: "uppercase", color: "#999", borderBottom: "1px solid #f0f0f0" }}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {articles.slice(0, 8).map((article) => (
                <tr key={article.id} className="admin-table-row" style={{ borderBottom: "1px solid #f8f8f8" }}>
                  <td style={{ padding: "12px 1rem", maxWidth: "280px" }}>
                    <div style={{ fontSize: "0.85rem", fontWeight: "600", color: "#1a1a1a", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                      {article.featured && (
                        <span style={{ background: "#fff7ed", color: "#c2410c", fontSize: "0.6rem", fontWeight: "800", padding: "2px 5px", borderRadius: "4px", marginRight: "8px", border: "1px solid #ffedd5" }}>
                          FEATURED
                        </span>
                      )}
                      {article.title}
                    </div>
                  </td>
                  <td style={{ padding: "12px 1rem" }}>
                    <span style={{ background: "#f1f5f9", color: "#475569", fontSize: "0.7rem", fontWeight: "700", padding: "3px 8px", borderRadius: "4px", textTransform: "uppercase" }}>
                      {article.category}
                    </span>
                  </td>
                  <td style={{ padding: "12px 1rem", fontSize: "0.8rem", color: "#555" }}>{article.author}</td>
                  <td style={{ padding: "12px 1rem", fontSize: "0.75rem", color: "#999" }}>
                    {new Date(article.publishedAt).toLocaleDateString()}
                  </td>
                  <td style={{ padding: "12px 1rem" }}>
                    <div style={{ display: "flex", gap: "10px" }}>
                      <Link href={`/article/${article.id}`} target="_blank" style={{ fontSize: "0.75rem", color: "#2563eb", textDecoration: "none", fontWeight: "700" }}>View</Link>
                      <Link href={`/admin/edit/${article.id}`} style={{ fontSize: "0.75rem", color: "#16a34a", textDecoration: "none", fontWeight: "700" }}>Edit</Link>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div style={{ padding: "1rem", borderTop: "1px solid #f0f0f0", textAlign: "center" }}>
            <Link href="/admin/articles" style={{ fontSize: "0.8rem", color: "#c1121f", textDecoration: "none", fontWeight: "700" }}>
              View All Articles ({articles.length}) →
            </Link>
          </div>
        </div>

        {/* Sidebar */}
        <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
          <div style={{ background: "#fff", border: "1px solid #e8e8e8", borderRadius: "8px", padding: "1.25rem" }}>
            <h2 style={{ fontSize: "0.9rem", fontWeight: "800", color: "#1a1a1a", marginBottom: "1.25rem" }}>Distribution</h2>
            {Object.entries(categoryCount)
              .sort((a, b) => b[1] - a[1])
              .map(([cat, count]) => {
                const max = Math.max(...Object.values(categoryCount));
                const pct = (count / max) * 100;
                return (
                  <div key={cat} style={{ marginBottom: "1rem" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px", alignItems: "flex-end" }}>
                      <span style={{ fontSize: "0.8rem", fontWeight: "700", color: "#333" }}>{cat}</span>
                      <span style={{ fontSize: "0.75rem", color: "#999", fontWeight: "600" }}>{count}</span>
                    </div>
                    <div style={{ height: "6px", background: "#f0f0f0", borderRadius: "10px", overflow: "hidden" }}>
                      <div style={{ height: "100%", width: `${pct}%`, background: "#c1121f", borderRadius: "10px" }} />
                    </div>
                  </div>
                );
              })}
          </div>

          <div style={{ background: "#1a1a1a", borderRadius: "8px", padding: "1.25rem", color: "#fff" }}>
            <h2 style={{ fontSize: "0.9rem", fontWeight: "800", marginBottom: "1rem" }}>Quick Actions</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              <Link href="/admin/new" className="btn-primary" style={{ background: "#c1121f", color: "#fff", padding: "12px", borderRadius: "6px", fontSize: "0.8rem", fontWeight: "700", textDecoration: "none", textAlign: "center", display: "block" }}>
                Create New Post
              </Link>
              <Link href="/" target="_blank" className="btn-secondary" style={{ background: "#333", color: "#fff", padding: "12px", borderRadius: "6px", fontSize: "0.8rem", fontWeight: "700", textDecoration: "none", textAlign: "center", display: "block" }}>
                View Live Site
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}