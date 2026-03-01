"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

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

export default function NewArticlePage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const [charCount, setCharCount] = useState(0);

  const [form, setForm] = useState({
    title: "",
    excerpt: "",
    content: "",
    category: "World",
    author: "",
    imageUrl: "/news_hero_1.png",
    featured: false,
    tags: "",
    createdBy: "admin",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    if (type === "checkbox") {
      setForm((f) => ({ ...f, [name]: (e.target as HTMLInputElement).checked }));
    } else {
      if (name === "content") setCharCount(value.length);
      setForm((f) => ({ ...f, [name]: value }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const tags = form.tags
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);

    try {
      const res = await fetch("/api/articles", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, tags }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to create article");
        setLoading(false);
        return;
      }

      setSuccess(true);
      setTimeout(() => {
        router.push(`/article/${data.article.id}`);
      }, 1500);
    } catch {
      setError("Network error. Please try again.");
      setLoading(false);
    }
  };

  const inputStyle: React.CSSProperties = {
    width: "100%",
    padding: "10px 12px",
    border: "1px solid #d1d5db",
    borderRadius: "4px",
    fontSize: "0.9rem",
    color: "#1a1a1a",
    outline: "none",
    transition: "border-color 0.15s",
    background: "#fff",
  };

  const labelStyle: React.CSSProperties = {
    display: "block",
    fontSize: "0.75rem",
    fontWeight: "700",
    color: "#374151",
    marginBottom: "5px",
    letterSpacing: "0.04em",
    textTransform: "uppercase",
  };

  return (
    <div style={{ maxWidth: "820px" }}>
      {/* Header */}
      <div style={{ marginBottom: "1.5rem", display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div>
          <h1 style={{ fontSize: "1.4rem", fontWeight: "800", color: "#1a1a1a", marginBottom: "0.25rem" }}>
            New Article
          </h1>
          <p style={{ color: "#888", fontSize: "0.85rem" }}>
            Create and publish a new news article to Globanex News.
          </p>
        </div>
      </div>

      {success && (
        <div
          style={{
            background: "#f0fdf4",
            border: "1px solid #86efac",
            borderRadius: "6px",
            padding: "1rem 1.25rem",
            marginBottom: "1.5rem",
            color: "#166534",
            fontSize: "0.9rem",
            fontWeight: "600",
            display: "flex",
            alignItems: "center",
            gap: "0.5rem",
          }}
        >
          ✅ Article published successfully! Redirecting to article page...
        </div>
      )}

      {error && (
        <div
          style={{
            background: "#fef2f2",
            border: "1px solid #fca5a5",
            borderRadius: "6px",
            padding: "1rem 1.25rem",
            marginBottom: "1.5rem",
            color: "#991b1b",
            fontSize: "0.85rem",
          }}
        >
          ❌ {error}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div
          style={{
            background: "#fff",
            border: "1px solid #e8e8e8",
            borderRadius: "6px",
            overflow: "hidden",
          }}
        >
          {/* Article details section */}
          <div
            style={{
              padding: "1.25rem",
              borderBottom: "1px solid #f0f0f0",
            }}
          >
            <h2 style={{ fontSize: "0.78rem", fontWeight: "700", color: "#888", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "1rem" }}>
              Article Details
            </h2>

            <div style={{ marginBottom: "1rem" }}>
              <label htmlFor="title" style={labelStyle}>
                Headline *
              </label>
              <input
                id="title"
                name="title"
                type="text"
                required
                value={form.title}
                onChange={handleChange}
                placeholder="Write a compelling headline..."
                style={{
                  ...inputStyle,
                  fontSize: "1.05rem",
                  fontFamily: "var(--font-merriweather), serif",
                  fontWeight: "700",
                }}
                onFocus={(e) => (e.target.style.borderColor = "#c1121f")}
                onBlur={(e) => (e.target.style.borderColor = "#d1d5db")}
              />
            </div>

            <div style={{ marginBottom: "1rem" }}>
              <label htmlFor="excerpt" style={labelStyle}>
                Summary / Lead Paragraph *
              </label>
              <textarea
                id="excerpt"
                name="excerpt"
                required
                value={form.excerpt}
                onChange={handleChange}
                rows={3}
                placeholder="A concise summary that appears in article listings and previews..."
                style={{ ...inputStyle, resize: "vertical" }}
                onFocus={(e) => (e.target.style.borderColor = "#c1121f")}
                onBlur={(e) => (e.target.style.borderColor = "#d1d5db")}
              />
            </div>

            <div style={{ marginBottom: "0" }}>
              <label htmlFor="content" style={labelStyle}>
                Article Body *{" "}
                <span style={{ color: "#aaa", fontWeight: "400", textTransform: "none", letterSpacing: 0 }}>
                  (Supports ## Heading for section headers)
                </span>
              </label>
              <textarea
                id="content"
                name="content"
                required
                value={form.content}
                onChange={handleChange}
                rows={16}
                placeholder={`Write the full article body here...

## Section Heading

Start your paragraphs here. Each double line break creates a new paragraph.

## Another Section

Continue writing...`}
                style={{
                  ...inputStyle,
                  resize: "vertical",
                  fontFamily: "var(--font-inter), sans-serif",
                  lineHeight: "1.7",
                }}
                onFocus={(e) => (e.target.style.borderColor = "#c1121f")}
                onBlur={(e) => (e.target.style.borderColor = "#d1d5db")}
              />
              <div style={{ textAlign: "right", fontSize: "0.72rem", color: "#aaa", marginTop: "3px" }}>
                {charCount} characters
              </div>
            </div>
          </div>

          {/* Metadata section */}
          <div style={{ padding: "1.25rem", borderBottom: "1px solid #f0f0f0" }}>
            <h2 style={{ fontSize: "0.78rem", fontWeight: "700", color: "#888", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "1rem" }}>
              Metadata
            </h2>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginBottom: "1rem" }}>
              <div>
                <label htmlFor="author" style={labelStyle}>
                  Author Name *
                </label>
                <input
                  id="author"
                  name="author"
                  type="text"
                  required
                  value={form.author}
                  onChange={handleChange}
                  placeholder="e.g. Jane Smith"
                  style={inputStyle}
                  onFocus={(e) => (e.target.style.borderColor = "#c1121f")}
                  onBlur={(e) => (e.target.style.borderColor = "#d1d5db")}
                />
              </div>

              <div>
                <label htmlFor="category" style={labelStyle}>
                  Category *
                </label>
                <select
                  id="category"
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                  style={{ ...inputStyle, cursor: "pointer" }}
                  onFocus={(e) => (e.target.style.borderColor = "#c1121f")}
                  onBlur={(e) => (e.target.style.borderColor = "#d1d5db")}
                >
                  {CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Cover Image */}
<div style={{ marginBottom: "1rem" }}>
  <label style={labelStyle}>Cover Image</label>
  <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
    {IMAGE_OPTIONS.map((opt) => (
      <label
        key={opt.value}
        style={{
          display: "flex",
          alignItems: "center",
          gap: "6px",
          padding: "7px 12px",
          border: `2px solid ${form.imageUrl === opt.value ? "#c1121f" : "#e0e0e0"}`,
          borderRadius: "4px",
          cursor: "pointer",
          fontSize: "0.78rem",
          fontWeight: "600",
          color: form.imageUrl === opt.value ? "#c1121f" : "#555",
          background: form.imageUrl === opt.value ? "#fef2f2" : "#fff",
          transition: "all 0.15s",
        }}
      >
        <input
          type="radio"
          name="imageUrl"
          value={opt.value}
          checked={form.imageUrl === opt.value}
          onChange={handleChange}
          style={{ display: "none" }}
        />
        {opt.label}
      </label>
    ))}
  </div>
</div>

{/* Manual Image URL Input */}
<div style={{ marginBottom: "1rem" }}>
  <label htmlFor="imageUrl" style={labelStyle}>
    Image URL
  </label>
  <input
    id="imageUrl"
    name="imageUrl"
    type="url"
    value={form.imageUrl}
    onChange={handleChange}
    placeholder="https://example.com/image.jpg"
    style={inputStyle}
    onFocus={(e) => (e.target.style.borderColor = "#c1121f")}
    onBlur={(e) => (e.target.style.borderColor = "#d1d5db")}
  />
  <p style={{ fontSize: "0.72rem", color: "#888", marginTop: "4px" }}>
    Paste a direct image link if you want to use your own image.
  </p>
</div>

            <div style={{ marginBottom: "1rem" }}>
              <label htmlFor="tags" style={labelStyle}>
                Tags{" "}
                <span style={{ fontWeight: "400", textTransform: "none", letterSpacing: 0 }}>
                  (comma-separated)
                </span>
              </label>
              <input
                id="tags"
                name="tags"
                type="text"
                value={form.tags}
                onChange={handleChange}
                placeholder="e.g. politics, economy, elections"
                style={inputStyle}
                onFocus={(e) => (e.target.style.borderColor = "#c1121f")}
                onBlur={(e) => (e.target.style.borderColor = "#d1d5db")}
              />
            </div>

            <label
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.75rem",
                cursor: "pointer",
                userSelect: "none",
              }}
            >
              <input
                type="checkbox"
                name="featured"
                checked={form.featured}
                onChange={handleChange}
                style={{ width: "16px", height: "16px", accentColor: "#c1121f" }}
              />
              <div>
                <span style={{ fontSize: "0.85rem", fontWeight: "600", color: "#333" }}>
                  Set as Featured Article
                </span>
                <p style={{ fontSize: "0.75rem", color: "#888", marginTop: "1px" }}>
                  Featured articles appear as the hero story on the homepage. Only one article can be featured at a time.
                </p>
              </div>
            </label>
          </div>

          {/* Submit */}
          <div
            style={{
              padding: "1.25rem",
              background: "#fafafa",
              display: "flex",
              justifyContent: "flex-end",
              gap: "0.75rem",
            }}
          >
            <button
              type="button"
              onClick={() => router.back()}
              style={{
                padding: "10px 20px",
                background: "#fff",
                border: "1px solid #d1d5db",
                borderRadius: "4px",
                fontSize: "0.85rem",
                fontWeight: "600",
                color: "#555",
                cursor: "pointer",
              }}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading || success}
              style={{
                padding: "10px 24px",
                background: loading || success ? "#e0e0e0" : "#c1121f",
                color: loading || success ? "#888" : "#fff",
                border: "none",
                borderRadius: "4px",
                fontSize: "0.85rem",
                fontWeight: "700",
                cursor: loading || success ? "not-allowed" : "pointer",
                transition: "background 0.2s",
                display: "flex",
                alignItems: "center",
                gap: "6px",
              }}
            >
              {loading ? (
                <>
                  <span
                    style={{
                      display: "inline-block",
                      width: "14px",
                      height: "14px",
                      border: "2px solid #ccc",
                      borderTopColor: "#888",
                      borderRadius: "50%",
                      animation: "spin 0.8s linear infinite",
                    }}
                  />
                  Publishing...
                </>
              ) : (
                "Publish Article"
              )}
            </button>
          </div>
        </div>
      </form>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
}
