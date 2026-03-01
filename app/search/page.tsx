import { getAllArticles } from "@/lib/data";
import { ArticleCard } from "@/components/ArticleCard";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const dynamic = "force-dynamic";

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const query = q || "";
  const allArticles = await getAllArticles();

  const results = allArticles.filter((article) => {
    const searchStr = `${article.title} ${article.excerpt} ${article.author} ${article.category} ${(article.tags || []).join(" ")}`.toLowerCase();
    return searchStr.includes(query.toLowerCase());
  });

  return (
    <>
      <Navbar />
      <main style={{ maxWidth: "1280px", margin: "2rem auto", padding: "0 1.5rem", minHeight: "60vh" }}>
        <div className="section-divider" />
        <div style={{ marginBottom: "2rem" }}>
          <h1 style={{ 
            fontFamily: "var(--font-merriweather), serif", 
            fontSize: "2rem", 
            fontWeight: "900",
            marginBottom: "0.5rem" 
          }}>
            Search Results
          </h1>
          <p style={{ color: "#666", fontSize: "0.9rem" }}>
            {query ? (
              <>Showing results for <strong style={{ color: "#1a1a1a" }}>"{query}"</strong></>
            ) : (
              "Please enter a search term."
            )}
          </p>
        </div>

        {results.length > 0 ? (
          <div style={{ 
            display: "grid", 
            gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", 
            gap: "2rem" 
          }}>
            {results.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        ) : (
          <div style={{ 
            padding: "4rem 0", 
            textAlign: "center", 
            border: "1px dashed #ccc",
            borderRadius: "4px",
            background: "#f9f9f9"
          }}>
            <svg 
              width="48" 
              height="48" 
              fill="none" 
              stroke="#ccc" 
              strokeWidth="1.5" 
              viewBox="0 0 24 24" 
              style={{ marginBottom: "1rem" }}
            >
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <h2 style={{ fontSize: "1.2rem", color: "#666", fontWeight: "600" }}>No articles found</h2>
            <p style={{ color: "#888", marginTop: "0.5rem" }}>
              Try adjusting your search terms or browsing by category.
            </p>
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}
