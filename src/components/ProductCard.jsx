import { useState } from "react";
import { useCart } from "../context/CartContext";

function ProductCard({ product }) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  return (
    <div className="product-card">
      <div className="product-img">
        {product.badge && (
          <span
            className={`product-badge ${
              product.badge === "New"
                ? "new"
                : product.badge === "Sale"
                ? "sale"
                : ""
            }`}
          >
            {product.badge}
          </span>
        )}
        <span>{product.emoji}</span>
      </div>

      <div className="product-info">
        <p className="product-category">{product.category}</p>
        <h3 className="product-name">{product.name}</h3>
        <p className="product-desc">{product.desc}</p>

        <div className="product-footer">
          <div className="product-price">
            ₹{product.price}
            {product.original && (
              <span className="original">₹{product.original}</span>
            )}
          </div>
          <button
            className={`add-btn ${added ? "added" : ""}`}
            onClick={handleAdd}
          >
            {added ? "✓ Added" : "+ Cart"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
