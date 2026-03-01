import Image from "next/image";
import Link from "next/link";
import { Article } from "@/lib/data";

function timeAgo(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime();
  const min = Math.floor(diff / 60000);
  if (min < 60) return `${min}m ago`;
  const hrs = Math.floor(min / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  return `${days}d ago`;
}

/* ---------- Hero Card (featured article) ---------- */
export function HeroCard({ article }: { article: Article }) {
  return (
    <Link href={`/article/${article.id}`} style={{ textDecoration: "none", display: "block" }}>
      <div
        style={{
          position: "relative",
          borderRadius: "3px",
          overflow: "hidden",
          cursor: "pointer",
        }}
      >
        <div style={{ position: "relative", width: "100%", aspectRatio: "16/9" }}>
          <Image
            src={article.imageUrl}
            alt={article.title}
            fill
            style={{ objectFit: "cover" }}
            priority
          />
          <div
            className="image-overlay"
            style={{
              position: "absolute",
              inset: 0,
            }}
          />
        </div>

        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            padding: "2rem 1.75rem 1.5rem",
          }}
        >
          <span className="category-label" style={{ color: "#ff6b6b", marginBottom: "0.5rem", display: "block" }}>
            {article.category}
          </span>
          <h1
            style={{
              fontFamily: "var(--font-merriweather), Georgia, serif",
              fontSize: "clamp(1.4rem, 3vw, 2rem)",
              fontWeight: "700",
              color: "#fff",
              lineHeight: "1.3",
              marginBottom: "0.75rem",
            }}
          >
            {article.title}
          </h1>
          <p
            style={{
              color: "rgba(255,255,255,0.8)",
              fontSize: "0.9rem",
              lineHeight: "1.5",
              display: "-webkit-box",
              WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
              marginBottom: "0.75rem",
            }}
          >
            {article.excerpt}
          </p>
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", fontSize: "0.75rem", color: "rgba(255,255,255,0.6)" }}>
            <span>By {article.author}</span>
            <span>·</span>
            <span>{timeAgo(article.publishedAt)}</span>
          </div>
        </div>
      </div>
    </Link>
  );
}

/* ---------- Standard Article Card ---------- */
export function ArticleCard({ article, horizontal = false }: { article: Article; horizontal?: boolean }) {
  if (horizontal) {
    return (
      <Link href={`/article/${article.id}`} style={{ textDecoration: "none" }}>
        <div
          className="news-card"
          style={{
            display: "flex",
            gap: "1rem",
            padding: "1rem 0",
            borderBottom: "1px solid #e8e8e8",
            cursor: "pointer",
          }}
        >
          <div
            style={{
              position: "relative",
              width: "110px",
              height: "75px",
              flexShrink: 0,
              borderRadius: "2px",
              overflow: "hidden",
            }}
          >
            <Image src={article.imageUrl} alt={article.title} fill style={{ objectFit: "cover" }} />
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <span className="category-label" style={{ display: "block", marginBottom: "4px" }}>
              {article.category}
            </span>
            <h3
              style={{
                fontFamily: "var(--font-merriweather), Georgia, serif",
                fontSize: "0.88rem",
                fontWeight: "700",
                color: "#1a1a1a",
                lineHeight: "1.35",
                display: "-webkit-box",
                WebkitLineClamp: 2,
                WebkitBoxOrient: "vertical",
                overflow: "hidden",
                marginBottom: "4px",
              }}
            >
              {article.title}
            </h3>
            <span style={{ fontSize: "0.7rem", color: "#aaa" }}>{timeAgo(article.publishedAt)}</span>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link href={`/article/${article.id}`} style={{ textDecoration: "none" }}>
      <div
        className="news-card"
        style={{
          background: "#fff",
          cursor: "pointer",
        }}
      >
        <div
          style={{
            position: "relative",
            width: "100%",
            aspectRatio: "16/10",
            borderRadius: "2px",
            overflow: "hidden",
            marginBottom: "0.75rem",
          }}
        >
          <Image src={article.imageUrl} alt={article.title} fill style={{ objectFit: "cover" }} />
        </div>
        <span className="category-label" style={{ display: "block", marginBottom: "5px" }}>
          {article.category}
        </span>
        <h3
          style={{
            fontFamily: "var(--font-merriweather), Georgia, serif",
            fontSize: "1rem",
            fontWeight: "700",
            color: "#1a1a1a",
            lineHeight: "1.4",
            marginBottom: "0.5rem",
            display: "-webkit-box",
            WebkitLineClamp: 3,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
          }}
        >
          {article.title}
        </h3>
        <p
          style={{
            fontSize: "0.82rem",
            color: "#666",
            lineHeight: "1.5",
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
            marginBottom: "0.5rem",
          }}
        >
          {article.excerpt}
        </p>
        <div style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "0.72rem", color: "#aaa" }}>
          <span>By {article.author}</span>
          <span>·</span>
          <span>{timeAgo(article.publishedAt)}</span>
        </div>
      </div>
    </Link>
  );
}

/* ---------- Compact List Item ---------- */
export function ArticleListItem({ article, rank }: { article: Article; rank?: number }) {
  return (
    <Link href={`/article/${article.id}`} style={{ textDecoration: "none" }}>
      <div
        className="news-card"
        style={{
          display: "flex",
          gap: "0.75rem",
          alignItems: "flex-start",
          padding: "0.75rem 0",
          borderBottom: "1px solid #f0f0f0",
          cursor: "pointer",
        }}
      >
        {rank !== undefined && (
          <span
            style={{
              fontFamily: "var(--font-merriweather), Georgia, serif",
              fontSize: "1.5rem",
              fontWeight: "900",
              color: "#e0e0e0",
              lineHeight: "1",
              minWidth: "24px",
            }}
          >
            {rank}
          </span>
        )}
        <div>
          <span className="category-label" style={{ display: "block", marginBottom: "3px" }}>
            {article.category}
          </span>
          <h4
            style={{
              fontFamily: "var(--font-merriweather), Georgia, serif",
              fontSize: "0.85rem",
              fontWeight: "700",
              color: "#1a1a1a",
              lineHeight: "1.35",
            }}
          >
            {article.title}
          </h4>
        </div>
      </div>
    </Link>
  );
}
