import { getArticleById, getAllArticles } from "@/lib/data";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArticleCard } from "@/components/ArticleCard";

export const dynamic = "force-dynamic";

function timeAgo(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime();
  const min = Math.floor(diff / 60000);
  if (min < 60) return `${min}m ago`;
  const hrs = Math.floor(min / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  return `${days}d ago`;
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default async function ArticlePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const article = await getArticleById(id);
  if (!article) notFound();

  const allArticles = await getAllArticles();
  const related = allArticles
    .filter((a) => a.id !== article.id && a.category === article.category)
    .slice(0, 3);

  // Render article body with basic markdown-like parsing
  const renderBody = (body: string, articleUrl?: string) => {
    const paragraphs = body.split(/\n\n+/);
    return paragraphs.map((para, i) => {
      if (para.startsWith("## ")) {
        return (
          <h2
            key={i}
            style={{
              fontFamily: "var(--font-merriweather), serif",
              fontSize: "1.3rem",
              fontWeight: "700",
              margin: "2rem 0 1rem",
              color: "#111",
              lineHeight: "1.4",
            }}
          >
            {para.replace("## ", "")}
          </h2>
        );
      }
      return (
        <p
          key={i}
          style={{
            marginBottom: "1.25rem",
            lineHeight: "1.85",
            fontSize: "1.05rem",
            color: "#222",
          }}
        >
          {para}
          {articleUrl && (
            <a
              href={articleUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: "#c1121f",
                textDecoration: "none",
                fontWeight: "600",
              }}
            >
              Read more
            </a>
        )}
        </p>
      );
    });
  };

  return (
    <>
      <Navbar />

      {/* Breadcrumb */}
      <div
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          padding: "0.75rem 1.5rem",
          fontSize: "0.75rem",
          color: "#888",
          borderBottom: "1px solid #f0f0f0",
        }}
      >
        <Link href="/" style={{ color: "#888", textDecoration: "none" }}>
          Home
        </Link>
        {" / "}
        <Link
          href={`/category/${article.category.toLowerCase()}`}
          style={{ color: "#888", textDecoration: "none" }}
        >
          {article.category}
        </Link>
        {" / "}
        <span style={{ color: "#333" }}>
          {article.title.slice(0, 40)}...
        </span>
      </div>

      <main
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          padding: "2rem 1.5rem",
          display: "grid",
          gridTemplateColumns: "1fr 300px",
          gap: "3rem",
          alignItems: "start",
        }}
      >
        {/* Article content */}
        <article>
          {/* Category label */}
          <div style={{ marginBottom: "0.75rem" }}>
            <Link
              href={`/category/${article.category.toLowerCase()}`}
              style={{ textDecoration: "none" }}
            >
              <span className="category-label">{article.category}</span>
            </Link>
          </div>

          {/* Title */}
          <h1
            style={{
              fontFamily: "var(--font-merriweather), Georgia, serif",
              fontSize: "clamp(1.6rem, 4vw, 2.4rem)",
              fontWeight: "900",
              color: "#0f0f0f",
              lineHeight: "1.25",
              marginBottom: "1rem",
            }}
          >
            {article.title}
          </h1>

          {/* Excerpt / lead */}
          <p
            style={{
              fontSize: "1.15rem",
              color: "#444",
              lineHeight: "1.65",
              borderLeft: "4px solid #c1121f",
              paddingLeft: "1.1rem",
              marginBottom: "1.5rem",
              fontStyle: "italic",
            }}
          >
            {article.excerpt}
          </p>

          {/* Byline */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "1rem",
              paddingBottom: "1rem",
              borderBottom: "1px solid #e8e8e8",
              marginBottom: "1.5rem",
            }}
          >
            {/* Avatar placeholder */}
            <div
              style={{
                width: "38px",
                height: "38px",
                borderRadius: "50%",
                background: "linear-gradient(135deg, #c1121f, #7b0d12)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#fff",
                fontSize: "0.9rem",
                fontWeight: "700",
                flexShrink: 0,
              }}
            >
              {article.author.charAt(0)}
            </div>
            <div>
              <div
                style={{
                  fontSize: "0.85rem",
                  fontWeight: "700",
                  color: "#1a1a1a",
                }}
              >
                By {article.author}
              </div>
              <div style={{ fontSize: "0.75rem", color: "#888" }}>
                {formatDate(article.publishedAt)} · {timeAgo(article.publishedAt)}
              </div>
            </div>

            {/* Share buttons */}
            <div style={{ marginLeft: "auto", display: "flex", gap: "0.5rem" }}>
              {["Twitter", "Facebook", "Copy Link"].map((platform) => (
                <button
                  key={platform}
                  style={{
                    padding: "5px 10px",
                    background: "#f5f5f5",
                    border: "1px solid #e0e0e0",
                    borderRadius: "2px",
                    fontSize: "0.7rem",
                    fontWeight: "600",
                    color: "#555",
                    cursor: "pointer",
                  }}
                >
                  {platform}
                </button>
              ))}
            </div>
          </div>

          {/* Hero image */}
          <div
            style={{
              position: "relative",
              width: "100%",
              aspectRatio: "16/9",
              borderRadius: "3px",
              overflow: "hidden",
              marginBottom: "0.5rem",
            }}
          >
            <Image
              src={article.imageUrl}
              alt={article.title}
              fill
              style={{ objectFit: "cover" }}
              priority
            />
          </div>
          <p
            style={{
              fontSize: "0.72rem",
              color: "#999",
              marginBottom: "1.75rem",
              fontStyle: "italic",
            }}
          >
            Photo: {article.author}'s photo
          </p>

          {/* Article body */}
          <div style={{ maxWidth: "680px" }}>
            {article.articleUrl ? (renderBody(article.body, article.articleUrl)) 
            : renderBody(article.body)}
          </div>

          {/* Tags */}
          {article.tags && article.tags.length > 0 && (
            <div
              style={{
                marginTop: "2rem",
                paddingTop: "1.5rem",
                borderTop: "1px solid #e8e8e8",
              }}
            >
              <span
                style={{
                  fontSize: "0.7rem",
                  fontWeight: "800",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: "#888",
                  marginRight: "0.75rem",
                }}
              >
                Tags:
              </span>
              {article.tags.map((tag) => (
                <span
                  key={tag}
                  style={{
                    display: "inline-block",
                    background: "#f5f5f5",
                    border: "1px solid #e0e0e0",
                    padding: "3px 10px",
                    marginRight: "6px",
                    marginBottom: "6px",
                    fontSize: "0.75rem",
                    fontWeight: "600",
                    color: "#555",
                    borderRadius: "2px",
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </article>

        {/* Sidebar */}
        <aside>
          {/* Related articles */}
          {related.length > 0 && (
            <div
              style={{
                border: "1px solid #e8e8e8",
                borderTop: "3px solid #c1121f",
                padding: "1.25rem",
                marginBottom: "1.5rem",
              }}
            >
              <h3
                style={{
                  fontSize: "0.7rem",
                  fontWeight: "800",
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  color: "#1a1a1a",
                  marginBottom: "1rem",
                }}
              >
                Related Stories
              </h3>
              {related.map((article) => (
                <ArticleCard key={article.id} article={article} horizontal />
              ))}
            </div>
          )}

          {/* More from category */}
          <div
            style={{
              background: "#f8f8f8",
              border: "1px solid #e8e8e8",
              borderTop: "3px solid #1a1a1a",
              padding: "1.25rem",
            }}
          >
            <h3
              style={{
                fontSize: "0.7rem",
                fontWeight: "800",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: "#1a1a1a",
                marginBottom: "0.5rem",
              }}
            >
              More from {article.category}
            </h3>
            <Link
              href={`/category/${article.category.toLowerCase()}`}
              style={{
                fontSize: "0.82rem",
                color: "#c1121f",
                textDecoration: "none",
                fontWeight: "600",
              }}
            >
              View all {article.category} stories →
            </Link>
          </div>
        </aside>
      </main>

      {/* Full-width related section at bottom */}
      {related.length > 0 && (
        <section
          style={{
            background: "#f8f8f8",
            padding: "2rem 0",
            borderTop: "1px solid #e8e8e8",
          }}
        >
          <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 1.5rem" }}>
            <div className="section-divider" />
            <h2
              style={{
                fontSize: "1.1rem",
                fontWeight: "800",
                marginBottom: "1.25rem",
                color: "#1a1a1a",
              }}
            >
              You May Also Like
            </h2>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: "1.5rem",
              }}
            >
              {related.map((a) => (
                <ArticleCard key={a.id} article={a} />
              ))}
            </div>
          </div>
        </section>
      )}

      <Footer />
    </>
  );
}
