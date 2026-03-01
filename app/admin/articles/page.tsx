"use client";
import { useState, useEffect } from "react";
import Link from "next/link";

interface Article {
  id: string;
  title: string;
  category: string;
  author: string;
  publishedAt: string;
  featured?: boolean;
  excerpt: string;
  views?: number;
}

export default function AdminArticlesPage() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const fetchArticles = () => {
    setLoading(true);
    fetch("/api/articles")
      .then((r) => r.json())
      .then((data) => {
        setArticles(data.articles || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  };

  useEffect(() => { fetchArticles(); }, []);

  const handleDelete = async (id: string, title: string) => {
    if (!confirm(`Delete "${title}"? This cannot be undone.`)) return;
    setDeletingId(id);
    await fetch(`/api/articles/${id}`, { method: "DELETE" });
    fetchArticles();
    setDeletingId(null);
  };

  const categories = ["All", ...Array.from(new Set(articles.map((a) => a.category)))];

  const filtered = articles.filter((a) => {
    const matchCat = filter === "All" || a.category === filter;
    const matchSearch = !search || a.title.toLowerCase().includes(search.toLowerCase()) || a.author.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div>
      <div style={{ marginBottom: "1.5rem", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <h1 style={{ fontSize: "1.4rem", fontWeight: "800", color: "#1a1a1a", marginBottom: "0.25rem" }}>All Articles</h1>
          <p style={{ color: "#888", fontSize: "0.85rem" }}>{articles.length} articles total</p>
        </div>
        <Link href="/admin/new" style={{
          background: "#c1121f", color: "#fff", padding: "10px 18px", borderRadius: "4px",
          fontSize: "0.82rem", fontWeight: "700", textDecoration: "none",
        }}>
          + New Article
        </Link>
      </div>

      {/* Filters */}
      <div style={{ background: "#fff", border: "1px solid #e8e8e8", borderRadius: "6px", padding: "1rem 1.25rem", marginBottom: "1rem", display: "flex", gap: "1rem", alignItems: "center", flexWrap: "wrap" }}>
        <input
          type="text"
          placeholder="Search articles..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            padding: "8px 12px", border: "1px solid #d1d5db", borderRadius: "4px",
            fontSize: "0.85rem", outline: "none", width: "220px",
          }}
        />
        <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
          {categories.map((cat) => (
            <button key={cat} onClick={() => setFilter(cat)}
              style={{
                padding: "5px 12px", borderRadius: "20px", fontSize: "0.75rem", fontWeight: "600",
                border: `1px solid ${filter === cat ? "#c1121f" : "#e0e0e0"}`,
                background: filter === cat ? "#c1121f" : "#fff",
                color: filter === cat ? "#fff" : "#555",
                cursor: "pointer", transition: "all 0.15s",
              }}>
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div style={{ background: "#fff", border: "1px solid #e8e8e8", borderRadius: "6px", overflow: "hidden" }}>
        {loading ? (
          <div style={{ padding: "3rem", textAlign: "center", color: "#888" }}>Loading...</div>
        ) : filtered.length === 0 ? (
          <div style={{ padding: "3rem", textAlign: "center", color: "#888" }}>No articles found.</div>
        ) : (
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ background: "#fafafa" }}>
                {["Title", "Category", "Author", "Views", "Published", "Actions"].map((h) => (
                  <th key={h} style={{ padding: "10px 1rem", textAlign: h === "Views" ? "right" : "left", fontSize: "0.65rem", fontWeight: "700", letterSpacing: "0.08em", textTransform: "uppercase", color: "#888", borderBottom: "1px solid #f0f0f0" }}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((article) => (
                <tr key={article.id} className="admin-table-row" style={{ borderBottom: "1px solid #f8f8f8" }}>
                  <td style={{ padding: "12px 1rem", maxWidth: "320px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                      {article.featured && (
                        <span style={{ background: "#fef3c7", color: "#d97706", fontSize: "0.6rem", fontWeight: "700", padding: "1px 5px", borderRadius: "2px", flexShrink: 0 }}>
                          FEATURED
                        </span>
                      )}
                      <span style={{ fontSize: "0.85rem", fontWeight: "600", color: "#1a1a1a", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                        {article.title}
                      </span>
                    </div>
                    <div style={{ fontSize: "0.75rem", color: "#aaa", marginTop: "3px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                      {article.excerpt}
                    </div>
                  </td>
                  <td style={{ padding: "12px 1rem" }}>
                    <span style={{ background: "#fef2f2", color: "#c1121f", fontSize: "0.65rem", fontWeight: "700", padding: "2px 6px", borderRadius: "2px", letterSpacing: "0.05em" }}>
                      {article.category}
                    </span>
                  </td>
                  <td style={{ padding: "12px 1rem", fontSize: "0.82rem", color: "#555" }}>{article.author}</td>
                  <td style={{ padding: "12px 1rem", fontSize: "0.82rem", color: "#555", textAlign: "right", fontWeight: "600" }}>
                    {(article.views || 0).toLocaleString()}
                  </td>
                  <td style={{ padding: "12px 1rem", fontSize: "0.75rem", color: "#aaa", whiteSpace: "nowrap" }}>
                    {new Date(article.publishedAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                  </td>
                  <td style={{ padding: "12px 1rem" }}>
                    <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                      <Link href={`/article/${article.id}`} target="_blank"
                        style={{ fontSize: "0.75rem", color: "#2563eb", textDecoration: "none", fontWeight: "600" }}>
                        View
                      </Link>
                      <Link href={`/admin/edit/${article.id}`}
                        style={{ fontSize: "0.75rem", color: "#16a34a", textDecoration: "none", fontWeight: "600" }}>
                        Edit
                      </Link>
                      <button onClick={() => handleDelete(article.id, article.title)} disabled={deletingId === article.id}
                        style={{ fontSize: "0.75rem", color: "#c1121f", background: "none", border: "none", cursor: deletingId === article.id ? "not-allowed" : "pointer", fontWeight: "600", padding: 0 }}>
                        {deletingId === article.id ? "..." : "Delete"}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
