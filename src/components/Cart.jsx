import { useCart } from "../context/CartContext";

function Cart({ isOpen, onClose }) {
  const { cart, increment, decrement, removeItem, cartTotal } = useCart();

  return (
    <div
      className={`cart-overlay ${isOpen ? "open" : ""}`}
      onClick={(e) => {
        if (e.target.classList.contains("cart-overlay")) onClose();
      }}
    >
      <div className="cart-panel">
        <div className="cart-header">
          <h2>Your Cart</h2>
          <button className="close-btn" onClick={onClose}>
            ×
          </button>
        </div>

        <div className="cart-items">
          {cart.length === 0 ? (
            <div className="cart-empty">
              <p>Your cart is empty.</p>
            </div>
          ) : (
            cart.map((item) => (
              <div className="cart-item" key={item.id}>
                <div className="cart-item-img">{item.emoji}</div>
                <div className="cart-item-info">
                  <p className="cart-item-name">{item.name}</p>
                  <p className="cart-item-price">₹{item.price}</p>
                  <div className="qty-ctrl">
                    <button
                      className="qty-btn"
                      onClick={() => decrement(item.id)}
                    >
                      −
                    </button>
                    <span className="qty-num">{item.qty}</span>
                    <button
                      className="qty-btn"
                      onClick={() => increment(item.id)}
                    >
                      +
                    </button>
                  </div>
                </div>
                <button
                  className="remove-btn"
                  onClick={() => removeItem(item.id)}
                >
                  ✕
                </button>
              </div>
            ))
          )}
        </div>

        <div className="cart-footer">
          <div className="cart-total-row">
            <span className="cart-total-label">Total</span>
            <span className="cart-total-val">₹{cartTotal}</span>
          </div>
          <button className="checkout-btn">Proceed to Checkout</button>
        </div>
      </div>
    </div>
  );
}

export default Cart;
