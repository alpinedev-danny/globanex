import { getAllArticles, getFeaturedArticle, getMostReadArticles } from "@/lib/data";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { HeroCard, ArticleCard, ArticleListItem } from "@/components/ArticleCard";

const CATEGORIES = ["Politics", "Business", "Science", "Sports", "World"];

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const allArticles = await getAllArticles();
  const featured = await getFeaturedArticle();
  const latestArticles = allArticles.slice(0, 8);

  const byCategory: Record<string, typeof allArticles> = {};
  for (const cat of CATEGORIES) {
    byCategory[cat] = allArticles.filter(
      (a) => a.category === cat && a.id !== featured?.id
    ).slice(0, 3);
  }

  const mostRead = await getMostReadArticles(5);

  return (
    <>
      {/* Injecting responsive overrides */}
      <style>{`
        .responsive-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1.5rem;
        }
        @media (min-width: 1024px) {
          .hero-grid { grid-template-columns: 2fr 1fr !important; }
          .main-layout { grid-template-columns: 1fr 300px !important; }
        }
        .category-grid {
          display: grid;
          gap: 1.25rem;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
        }
        .ticker-container {
          background: #c1121f;
          color: #fff;
          padding: 7px 0;
          overflow: hidden;
        }
      `}</style>

      <Navbar />

      {/* Breaking news ticker */}
      <div className="ticker-container">
        <div style={{ display: "flex", alignItems: "center" }}>
          <div
            style={{
              flexShrink: 0,
              background: "#8b0000",
              padding: "0 14px",
              fontSize: "0.65rem",
              fontWeight: "800",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              display: "flex",
              alignItems: "center",
              marginRight: "8px",
              whiteSpace: "nowrap",
            }}
          >
            Breaking
          </div>
          <div style={{ overflow: "hidden", flex: 1 }}>
            <div className="ticker-content" style={{ display: "inline-block", whiteSpace: "nowrap" }}>
              {[...latestArticles, ...latestArticles].map((article, i) => (
                <span key={i} style={{ marginRight: "3rem", fontSize: "0.8rem" }}>
                  {article.title} &nbsp;|
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <main style={{ maxWidth: "1280px", margin: "0 auto", padding: "1rem" }}>
        {/* Hero section */}
        {featured && (
          <section style={{ marginBottom: "2.5rem" }}>
            <div className="responsive-grid hero-grid">
              {/* Left: Hero article */}
              <HeroCard article={featured} />

              {/* Right: Latest 4 articles */}
              <div>
                <div className="section-divider" />
                <h2
                  style={{
                    fontSize: "0.7rem",
                    fontWeight: "800",
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                    color: "#1a1a1a",
                    marginBottom: "0.5rem",
                  }}
                >
                  Latest News
                </h2>
                <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                  {allArticles
                    .filter((a) => a.id !== featured.id)
                    .slice(0, 4)
                    .map((article) => (
                      <ArticleCard key={article.id} article={article} horizontal />
                    ))}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Main content + sidebar */}
        <div className="responsive-grid main-layout" style={{ gap: "2.5rem" }}>
          {/* Left: Category sections */}
          <div>
            {CATEGORIES.map((category) => {
              const articles = byCategory[category];
              if (!articles || articles.length === 0) return null;
              return (
                <section key={category} style={{ marginBottom: "2.5rem" }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1rem" }}>
                    <div>
                      <div className="section-divider" style={{ marginBottom: "0.5rem" }} />
                      <h2
                        style={{
                          fontSize: "1.1rem",
                          fontWeight: "800",
                          letterSpacing: "0.04em",
                          color: "#1a1a1a",
                        }}
                      >
                        {category}
                      </h2>
                    </div>
                    <a href={`/category/${category.toLowerCase()}`} className="section-more-link">
                      More →
                    </a>
                  </div>
                  <div className="category-grid">
                    {articles.map((article) => (
                      <ArticleCard key={article.id} article={article} />
                    ))}
                  </div>
                </section>
              );
            })}
          </div>

          {/* Right sidebar */}
          <aside>
            {/* Most Read */}
            <div
              style={{
                background: "#fff",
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
                  marginBottom: "0.25rem",
                }}
              >
                Most Read
              </h3>
              {mostRead.map((article, i) => (
                <ArticleListItem key={article.id} article={article} rank={i + 1} />
              ))}
            </div>

            {/* Newsletter box */}
            <div
              style={{
                background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)",
                borderRadius: "3px",
                padding: "1.5rem",
                color: "#fff",
                marginBottom: "1.5rem",
              }}
            >
              <div
                style={{
                  fontSize: "0.6rem",
                  fontWeight: "700",
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                  color: "#c1121f",
                  marginBottom: "0.5rem",
                }}
              >
                Newsletter
              </div>
              <h4 style={{ fontSize: "1rem", fontWeight: "700", marginBottom: "0.5rem" }}>
                Get the Morning Briefing
              </h4>
              <p style={{ fontSize: "0.78rem", color: "#aaa", marginBottom: "1rem" }}>
                Top stories delivered to your inbox every morning.
              </p>
              <input
                type="email"
                placeholder="Email address"
                style={{
                  width: "100%",
                  padding: "8px",
                  background: "rgba(255,255,255,0.1)",
                  border: "1px solid rgba(255,255,255,0.2)",
                  color: "#fff",
                  marginBottom: "8px",
                }}
              />
              <button
                style={{
                  width: "100%",
                  padding: "9px",
                  background: "#c1121f",
                  color: "#fff",
                  border: "none",
                  fontWeight: "700",
                  cursor: "pointer",
                }}
              >
                Subscribe Free
              </button>
            </div>

            {/* Topics */}
            <div style={{ border: "1px solid #e8e8e8", borderTop: "3px solid #1a1a1a", padding: "1.25rem" }}>
              <h3 style={{ fontSize: "0.7rem", fontWeight: "800", textTransform: "uppercase", marginBottom: "0.75rem" }}>
                Browse by Topic
              </h3>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                {["Economy", "Climate", "Elections", "AI", "Healthcare", "Conflict", "Space", "Tech"].map((tag) => (
                  <Link 
                    key={tag} 
                    href={`/search?q=${encodeURIComponent(tag)}`}
                    style={{ 
                      fontSize: "0.7rem", 
                      padding: "4px 8px", 
                      background: "#f5f5f5", 
                      color: "#333", 
                      textDecoration: "none",
                      border: "1px solid #ddd"
                    }}
                  >
                    {tag}
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </main>

      <Footer />
    </>
  );
}