// components/ProductCard.jsx
import React, { useState } from "react";
import "./product.css";

const ProductCard = ({ product, onAddToCart }) => {
  const [showReviews, setShowReviews] = useState(false);

  const toggleReviews = () => {
    setShowReviews(!showReviews);
  };

  const overallStars = Array(5)
    .fill("☆")
    .map((_, i) => (i < Math.round(product.rating) ? "★" : "☆"));

  return (
    <>
      <div className="flip-card">
  <div className={`flip-card-inner ${showReviews ? "flipped" : ""}`}>
    {/* Front Side */}
    <div className="flip-card-front">
      <div className="product-card">
        <img src={product.thumbnail} alt={product.title} className="product-img" />
        <div className="product-details">
          <h3 className="product-title">{product.title}</h3>
          <p className="product-brand">by {product.brand}</p>
          <div className="stars">{overallStars.join("")}</div>
          <p className="price">${product.price.toFixed(2)}</p>
        </div>
        <div className="button-group">
          <button className="view-btn" onClick={toggleReviews}>
            Show Reviews
          </button>
          <button className="add-cart-btn" onClick={onAddToCart}>
            Add to Cart
          </button>
        </div>
      </div>
    </div>

    {/* Back Side */}
    <div className="flip-card-back">
      <div className="product-card">
        <button className="close-review-btn" onClick={toggleReviews}>×</button>
        <h4 className="review-heading">Customer Reviews</h4>
        {product.reviews.slice(0, 3).map((review, index) => {
          const reviewStars = Array(5)
            .fill("☆")
            .map((_, i) => (i < review.rating ? "★" : "☆"));
          return (
            <div key={index} className="review-box">
              <div className="review-stars">{reviewStars.join("")}</div>
              <p className="review-comment">“{review.comment}”</p>
              <span className="reviewer-name">– {review.reviewerName}</span>
            </div>
          );
        })}
      </div>
    </div>
  </div>
</div>

    </>
  );
};

export default ProductCard;