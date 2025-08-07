import React from "react";
import "./ProductCardAll.css";
import { useNavigate } from 'react-router-dom';


const ProductCardAll = ({ product }) => {
  const navigate = useNavigate();

  // Navigate to product detail
  const handleCardClick = () => {
    navigate(`/product/${product.id}`);
  };

  // Navigate from button without triggering card click
  const handleAddToCartClick = (e) => {
    e.stopPropagation(); // Prevents card click
    navigate(`/product/${product.id}`); // You can change this to cart logic if needed
  };

  return (
    <div
      className="product-card-all"
      onClick={handleCardClick}
      style={{ cursor: 'pointer' }}
    >
      <img src={product.image} alt={product.name} />
      <div className="product-details">
      <h3>{product.name}</h3>
      <p className="price">${product.new_price}</p>
      <button onClick={handleAddToCartClick} className="add-to-cart-btn">Add to Cart</button>
      </div>
    </div>
  );
};

export default ProductCardAll;
