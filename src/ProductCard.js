import React from 'react';
import './ProductCard.css';

function ProductCard({ name, price, weight, image, description }) {
  return (
    <div className="product-card">
      <img src={image} alt={name} />
      <h3>{name}</h3>
      <p className="product-info">{price} • {weight}</p>
      <p className="product-description">{description}</p>
    </div>
  );
}

export default ProductCard;
