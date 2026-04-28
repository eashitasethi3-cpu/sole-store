import { useNavigate } from "react-router-dom";
import Hero from "../components/Hero";
import ProductCard from "../components/ProductCard";
import { PRODUCTS } from "../data/products";

function Home() {
  const navigate = useNavigate();
  const featured = PRODUCTS.filter((p) => p.badge === "New").slice(0, 4);

  return (
    <>
      <Hero onShopClick={() => navigate("/collections")} />

      {/* Featured */}
      <section className="section">
        <div className="section-header">
          <h2 className="section-title">New <span>Arrivals</span></h2>
          <button className="view-all-btn" onClick={() => navigate("/collections")}>
            View All →
          </button>
        </div>
        <div className="products-grid">
          {featured.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* Banner */}
      <section className="banner-section">
        <div className="banner-content">
          <p className="hero-tag">✦ Limited Edition Drop</p>
          <h2>Crafted for the <span>Bold</span></h2>
          <p>Premium materials. Uncompromising design. Built to last a lifetime.</p>
          <button className="btn-primary" onClick={() => navigate("/collections")}>
            Shop Collection
          </button>
        </div>
      </section>

      {/* Categories */}
      <section className="section">
        <div className="section-header">
          <h2 className="section-title">Shop by <span>Category</span></h2>
        </div>
        <div className="category-grid">
          {["Running", "Casual", "Boots", "Sandals"].map((cat) => (
            <div
              key={cat}
              className="category-card"
              onClick={() => navigate(`/collections?category=${cat}`)}
            >
              <div className="category-emoji">
                {cat === "Running" ? "👟" : cat === "Casual" ? "👞" : cat === "Boots" ? "🥾" : "🩴"}
              </div>
              <p className="category-name">{cat}</p>
              <p className="category-count">
                {PRODUCTS.filter((p) => p.category === cat).length} styles
              </p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

export default Home;
