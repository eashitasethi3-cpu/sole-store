import { useCart } from "../context/CartContext";
import { NavLink } from "react-router-dom";

function Navbar({ onCartOpen }) {
  const { cartCount } = useCart();

  return (
    <nav className="navbar">
      <NavLink to="/" className="nav-logo">STRYDE</NavLink>

      <div className="nav-links">
        {[
          { label: "Home", path: "/" },
          { label: "Collections", path: "/collections" },
          { label: "About", path: "/about" },
          { label: "Contact", path: "/contact" },
        ].map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            end={link.path === "/"}
            className={({ isActive }) => isActive ? "active" : ""}
          >
            {link.label}
          </NavLink>
        ))}
      </div>

      <div className="nav-right">
        <button className="cart-btn" onClick={onCartOpen}>
          🛍 Cart
          {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
