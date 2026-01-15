// App.jsx
import React, { useState, useEffect } from "react";
import ProductCard from "./components/Product";
import NavbarComponent from "./components/NavbarComponent";
import CartModal from "./components/CartModal";
import data from "./components/data.json";
import "./components/product.css";
import "./components/cart.css";

const App = () => {
  const [cart, setCart] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [category, setCategory] = useState("");
  const [showCart, setShowCart] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const savedCart = localStorage.getItem("cartItems");
    if (savedCart) {
      setCart(JSON.parse(savedCart));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("cartItems", JSON.stringify(cart));
  }, [cart]);

  const handleAddToCart = (product) => {
    setCart([...cart, product]);
  };

  const handleRemoveFromCart = (index) => {
    const updatedCart = [...cart];
    updatedCart.splice(index, 1);
    setCart(updatedCart);
  };

  const handleSearch = (term) => {
    setSearchTerm(term.toLowerCase());
  };

  const handleCategoryChange = (selectedCategory) => {
    setCategory(selectedCategory);
  };

  const toggleTheme = () => {
    setDarkMode(!darkMode);
  };

  const filteredProducts = data.products.filter((product) => {
    const matchesSearch =
      product.title.toLowerCase().includes(searchTerm) ||
      product.brand.toLowerCase().includes(searchTerm);
    const matchesCategory = category ? product.category === category : true;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className={darkMode ? "dark-mode" : ""}>
      <NavbarComponent
        onSearch={handleSearch}
        cartCount={cart.length}
        onCartClick={() => setShowCart(true)}
        onCategoryChange={handleCategoryChange}
        onToggleTheme={toggleTheme}
      />

      {showCart && (
        <CartModal
          cartItems={cart}
          onClose={() => setShowCart(false)}
          onRemove={handleRemoveFromCart}
        />
      )}

      <div className="product-grid">
        {filteredProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={() => handleAddToCart(product)}
          />
        ))}
      </div>
    </div>
  );
};

export default App;
