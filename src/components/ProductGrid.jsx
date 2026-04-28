import { useMemo } from "react";
import ProductCard from "./ProductCard";
import { CATEGORIES } from "../data/products";

function ProductGrid({ products, filter, setFilter, search, sectionRef }) {
  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchCat = filter === "All" || p.category === filter;
      const matchSearch =
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.category.toLowerCase().includes(search.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [products, filter, search]);

  return (
    <section className="section" ref={sectionRef}>
      <div className="section-header">
        <h2 className="section-title">
          Our <span>Collection</span>
        </h2>
        <p className="product-count">{filtered.length} products</p>
      </div>

      <div className="filters">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            className={`filter-btn ${filter === cat ? "active" : ""}`}
            onClick={() => setFilter(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="no-results">
          <p>No shoes found. Try a different search.</p>
        </div>
      ) : (
        <div className="products-grid">
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </section>
  );
}

export default ProductGrid;
