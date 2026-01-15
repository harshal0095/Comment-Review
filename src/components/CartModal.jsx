
// components/CartModal.jsx
import React from "react";
import "./cart.css";

const CartModal = ({ cartItems, onClose, onRemove }) => {
  const total = cartItems.reduce((sum, item) => sum + item.price, 0).toFixed(2);

  return (
    <div className="cart-modal">
      <div className="cart-box">
        <button className="close-btn" onClick={onClose}>×</button>
        <h3 className="cart-title">🛍️ Your Shopping Cart</h3>

        {cartItems.length === 0 ? (
          <p className="empty-cart">Your cart is currently empty.</p>
        ) : (
          <ul className="cart-list">
            {cartItems.map((item, index) => (
              <li key={index} className="cart-item">
                <img src={item.thumbnail} alt="product" />
                <div className="cart-info">
                  <span className="cart-product-title">{item.title}</span>
                  <span className="cart-product-price">${item.price.toFixed(2)}</span>
                </div>
                <button className="remove-btn" onClick={() => onRemove(index)}>Remove</button>
              </li>
            ))}
          </ul>
        )}

        <div className="cart-total">Total: ${total}</div>
      </div>
    </div>
  );
};

export default CartModal;
