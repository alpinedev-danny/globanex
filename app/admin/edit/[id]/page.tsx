"use client";
import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";

const CATEGORIES = [
  "World",
  "Politics",
  "Business",
  "Science",
  "Sports",
  "Technology",
  "Health",
  "Entertainment",
  "Lifestyle",
];

const IMAGE_OPTIONS = [
  { label: "City / World", value: "/news_hero_1.png" },
  { label: "Politics / Capitol", value: "/news_politics.png" },
  { label: "Business / Finance", value: "/news_business.png" },
  { label: "Science / Space", value: "/news_science.png" },
  { label: "Sports / Stadium", value: "/news_sports.png" },
];

export default function EditArticlePage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const [notFound, setNotFound] = useState(false);

  const [form, setForm] = useState({
    title: "",
    excerpt: "",
    content: "",
    category: "World",
    author: "",
    imageUrl: "/news_hero_1.png",
    featured: false,
    tags: ""
  });

  useEffect(() => {
    fetch(`/api/articles/${id}`)
      .then((r) => r.json())
      .then((data) => {
        if (!data.article) { setNotFound(true); setLoading(false); return; }
        const a = data.article;
        setForm({
          title: a.title,
          excerpt: a.excerpt,
          content: a.body,
          category: a.category,
          author: a.author,
          imageUrl: a.imageUrl,
          featured: !!a.featured,
          tags: (a.tags || []).join(", "),
        });
        setLoading(false);
      })
      .catch(() => { setNotFound(true); setLoading(false); });
  }, [id]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    if (type === "checkbox") {
      setForm((f) => ({ ...f, [name]: (e.target as HTMLInputElement).checked }));
    } else {
      setForm((f) => ({ ...f, [name]: value }));
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    const tags = form.tags.split(",").map((t) => t.trim()).filter(Boolean);
    try {
      const res = await fetch(`/api/articles/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, tags }),
      });
      const data = await res.json();
      if (!res.ok) { setError(data.error || "Failed to save"); setSaving(false); return; }
      setSuccess(true);
      setTimeout(() => setSuccess(false), 2500);
    } catch { setError("Network error"); }
    setSaving(false);
  };

  const handleDelete = async () => {
    if (!confirm("Are you sure you want to permanently delete this article? This cannot be undone.")) return;
    setDeleting(true);
    try {
      await fetch(`/api/articles/${id}`, { method: "DELETE" });
      router.push("/admin/articles");
    } catch { setError("Failed to delete article"); setDeleting(false); }
  };

  const inputStyle: React.CSSProperties = {
    width: "100%", padding: "10px 12px", border: "1px solid #d1d5db",
    borderRadius: "4px", fontSize: "0.9rem", color: "#1a1a1a",
    outline: "none", transition: "border-color 0.15s", background: "#fff",
  };
  const labelStyle: React.CSSProperties = {
    display: "block", fontSize: "0.75rem", fontWeight: "700", color: "#374151",
    marginBottom: "5px", letterSpacing: "0.04em", textTransform: "uppercase",
  };

  if (loading) return <div style={{ padding: "3rem", textAlign: "center", color: "#888" }}>Loading article...</div>;
  if (notFound) return <div style={{ padding: "3rem", textAlign: "center", color: "#888" }}>Article not found.</div>;

  return (
    <div style={{ maxWidth: "820px" }}>
      <div style={{ marginBottom: "1.5rem", display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div>
          <h1 style={{ fontSize: "1.4rem", fontWeight: "800", color: "#1a1a1a", marginBottom: "0.25rem" }}>Edit Article</h1>
          <p style={{ color: "#888", fontSize: "0.85rem" }}>Update and republish this article.</p>
        </div>
        <button
          onClick={handleDelete}
          disabled={deleting}
          style={{
            padding: "8px 16px", background: "#fef2f2", color: "#c1121f",
            border: "1px solid #fca5a5", borderRadius: "4px", fontSize: "0.8rem",
            fontWeight: "700", cursor: deleting ? "not-allowed" : "pointer",
          }}
        >
          {deleting ? "Deleting..." : "🗑 Delete Article"}
        </button>
      </div>

      {success && (
        <div style={{ background: "#f0fdf4", border: "1px solid #86efac", borderRadius: "6px", padding: "1rem 1.25rem", marginBottom: "1.5rem", color: "#166534", fontSize: "0.9rem", fontWeight: "600" }}>
          ✅ Article updated successfully!
        </div>
      )}
      {error && (
        <div style={{ background: "#fef2f2", border: "1px solid #fca5a5", borderRadius: "6px", padding: "1rem 1.25rem", marginBottom: "1.5rem", color: "#991b1b", fontSize: "0.85rem" }}>
          ❌ {error}
        </div>
      )}

      <form onSubmit={handleSave}>
        <div style={{ background: "#fff", border: "1px solid #e8e8e8", borderRadius: "6px", overflow: "hidden" }}>
          <div style={{ padding: "1.25rem", borderBottom: "1px solid #f0f0f0" }}>
            <h2 style={{ fontSize: "0.78rem", fontWeight: "700", color: "#888", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "1rem" }}>Article Details</h2>
            <div style={{ marginBottom: "1rem" }}>
              <label htmlFor="title" style={labelStyle}>Headline *</label>
              <input id="title" name="title" type="text" required value={form.title} onChange={handleChange}
                style={{ ...inputStyle, fontSize: "1.05rem", fontFamily: "var(--font-merriweather), serif", fontWeight: "700" }}
                onFocus={(e) => (e.target.style.borderColor = "#c1121f")} onBlur={(e) => (e.target.style.borderColor = "#d1d5db")} />
            </div>
            <div style={{ marginBottom: "1rem" }}>
              <label htmlFor="excerpt" style={labelStyle}>Summary / Lead Paragraph *</label>
              <textarea id="excerpt" name="excerpt" required value={form.excerpt} onChange={handleChange} rows={3}
                style={{ ...inputStyle, resize: "vertical" }}
                onFocus={(e) => (e.target.style.borderColor = "#c1121f")} onBlur={(e) => (e.target.style.borderColor = "#d1d5db")} />
            </div>
            <div>
              <label htmlFor="content" style={labelStyle}>Article Body *</label>
              <textarea id="content" name="content" required value={form.content} onChange={handleChange} rows={16}
                style={{ ...inputStyle, resize: "vertical", lineHeight: "1.7" }}
                onFocus={(e) => (e.target.style.borderColor = "#c1121f")} onBlur={(e) => (e.target.style.borderColor = "#d1d5db")} />
            </div>
          </div>

          <div style={{ padding: "1.25rem", borderBottom: "1px solid #f0f0f0" }}>
            <h2 style={{ fontSize: "0.78rem", fontWeight: "700", color: "#888", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "1rem" }}>Metadata</h2>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginBottom: "1rem" }}>
              <div>
                <label htmlFor="author" style={labelStyle}>Author Name *</label>
                <input id="author" name="author" type="text" required value={form.author} onChange={handleChange}
                  style={inputStyle} onFocus={(e) => (e.target.style.borderColor = "#c1121f")} onBlur={(e) => (e.target.style.borderColor = "#d1d5db")} />
              </div>
              <div>
                <label htmlFor="category" style={labelStyle}>Category *</label>
                <select id="category" name="category" value={form.category} onChange={handleChange}
                  style={{ ...inputStyle, cursor: "pointer" }}
                  onFocus={(e) => (e.target.style.borderColor = "#c1121f")} onBlur={(e) => (e.target.style.borderColor = "#d1d5db")}>
                  {CATEGORIES.map((cat) => <option key={cat} value={cat}>{cat}</option>)}
                </select>
              </div>
            </div>
            <div style={{ marginBottom: "1rem" }}>
              <label style={labelStyle}>Cover Image</label>
              <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
                {IMAGE_OPTIONS.map((opt) => (
                  <label key={opt.value} style={{
                    display: "flex", alignItems: "center", gap: "6px", padding: "7px 12px",
                    border: `2px solid ${form.imageUrl === opt.value ? "#c1121f" : "#e0e0e0"}`,
                    borderRadius: "4px", cursor: "pointer", fontSize: "0.78rem", fontWeight: "600",
                    color: form.imageUrl === opt.value ? "#c1121f" : "#555",
                    background: form.imageUrl === opt.value ? "#fef2f2" : "#fff", transition: "all 0.15s",
                  }}>
                    <input type="radio" name="imageUrl" value={opt.value} checked={form.imageUrl === opt.value} onChange={handleChange} style={{ display: "none" }} />
                    {opt.label}
                  </label>
                ))}
              </div>
            </div>
            <div style={{ marginBottom: "1rem" }}>
              <label htmlFor="tags" style={labelStyle}>Tags (comma-separated)</label>
              <input id="tags" name="tags" type="text" value={form.tags} onChange={handleChange} placeholder="e.g. politics, economy"
                style={inputStyle} onFocus={(e) => (e.target.style.borderColor = "#c1121f")} onBlur={(e) => (e.target.style.borderColor = "#d1d5db")} />
            </div>
            <label style={{ display: "flex", alignItems: "center", gap: "0.75rem", cursor: "pointer" }}>
              <input type="checkbox" name="featured" checked={form.featured} onChange={handleChange}
                style={{ width: "16px", height: "16px", accentColor: "#c1121f" }} />
              <div>
                <span style={{ fontSize: "0.85rem", fontWeight: "600", color: "#333" }}>Set as Featured Article</span>
                <p style={{ fontSize: "0.75rem", color: "#888", marginTop: "1px" }}>Displays as the hero story on the homepage.</p>
              </div>
            </label>
          </div>

          <div style={{ padding: "1.25rem", background: "#fafafa", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <a href={`/article/${id}`} target="_blank" style={{ fontSize: "0.8rem", color: "#2563eb", fontWeight: "600" }}>
              View live article →
            </a>
            <div style={{ display: "flex", gap: "0.75rem" }}>
              <button type="button" onClick={() => router.push("/admin/articles")}
                style={{ padding: "10px 20px", background: "#fff", border: "1px solid #d1d5db", borderRadius: "4px", fontSize: "0.85rem", fontWeight: "600", color: "#555", cursor: "pointer" }}>
                Cancel
              </button>
              <button type="submit" disabled={saving}
                style={{
                  padding: "10px 24px", background: saving ? "#e0e0e0" : "#c1121f", color: saving ? "#888" : "#fff",
                  border: "none", borderRadius: "4px", fontSize: "0.85rem", fontWeight: "700",
                  cursor: saving ? "not-allowed" : "pointer",
                }}>
                {saving ? "Saving..." : "Save Changes"}
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
