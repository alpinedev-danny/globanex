import { getArticlesByCategory, CATEGORIES } from "@/lib/data";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArticleCard } from "@/components/ArticleCard";

export const dynamic = "force-dynamic";

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const matched = CATEGORIES.find((c) => c.toLowerCase() === slug.toLowerCase());
  if (!matched) notFound();

  const articles = await getArticlesByCategory(matched);

  return (
    <>
      <Navbar />

      {/* Category header */}
      <div
        style={{
          borderBottom: "3px solid #c1121f",
          background: "#fff",
          padding: "1.5rem",
        }}
      >
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <span
            style={{
              fontSize: "0.65rem",
              fontWeight: "700",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "#c1121f",
              display: "block",
              marginBottom: "0.3rem",
            }}
          >
            Section
          </span>
          <h1
            style={{
              fontFamily: "var(--font-merriweather), serif",
              fontSize: "2rem",
              fontWeight: "900",
              color: "#1a1a1a",
            }}
          >
            {matched}
          </h1>
        </div>
      </div>

      <main
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          padding: "2rem 1.5rem",
        }}
      >
        {articles.length === 0 ? (
          <div
            style={{
              textAlign: "center",
              padding: "4rem",
              color: "#888",
            }}
          >
            <p style={{ fontSize: "1.1rem", marginBottom: "0.5rem", fontWeight: "600" }}>
              No articles in this category yet.
            </p>
            <p style={{ fontSize: "0.85rem" }}>
              Check back soon or{" "}
              <a href="/admin/new" style={{ color: "#c1121f" }}>
                post one from the admin panel
              </a>
              .
            </p>
          </div>
        ) : (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
              gap: "1.75rem",
            }}
          >
            {articles.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        )}
      </main>

      <Footer />
    </>
  );
}
