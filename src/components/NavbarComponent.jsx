// components/NavbarComponent.jsx
import React from "react";
import "./product.css";

const NavbarComponent = ({ cartCount, onCartClick, onToggleTheme }) => {
  return (
    <nav className="navbar">
      <h2 className="logo"> Beauty Boutique</h2>

      <button className="dark-mode-toggle" onClick={onToggleTheme}>☀</button>

      <div className="cart-icon" onClick={onCartClick}>
        🛒 <span>{cartCount}</span>
      </div>
    </nav>
  );
};

export default NavbarComponent;