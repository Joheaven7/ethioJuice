import React, { useState } from 'react';
import { juiceData, categories } from '../data/juiceData';

const Flavors = ({ onAddToCart }) => {
  const [filter, setFilter] = useState('all');
  const [hoveredId, setHoveredId] = useState(null);
  const [addingToCart, setAddingToCart] = useState(null);

  const filteredFlavors = filter === 'all' 
    ? juiceData 
    : juiceData.filter(flavor => flavor.category === filter);

  const handleAddToCart = (flavor) => {
    setAddingToCart(flavor.id);
    onAddToCart(flavor);
    setTimeout(() => setAddingToCart(null), 1000);
  };

  return (
    <section id="flavors" className="flavors">
      <div className="container">
        <div className="section-title">
          <h2>Our Flavors</h2>
          <p>Choose from our wide variety of delicious Ethiopian flavors</p>
        </div>

        <div className="category-filter">
          {categories.map(cat => (
            <button
              key={cat}
              className={`filter-btn ${filter === cat ? 'active' : ''}`}
              onClick={() => setFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flavors-grid">
          {filteredFlavors.map(flavor => (
            <div 
              className={`flavor-card ${!flavor.inStock ? 'sold-out' : ''}`}
              key={flavor.id}
              onMouseEnter={() => setHoveredId(flavor.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              {!flavor.inStock && <span className="sold-out-badge">Sold Out</span>}
              
              <div 
                className="flavor-color"
                style={{ backgroundColor: flavor.color }}
              >
                <span className="flavor-icon">{flavor.icon}</span>
              </div>
              
              <h3>{flavor.name}</h3>
              <p>${flavor.price.toFixed(2)}</p>
              <p className="flavor-description">{flavor.description}</p>
              
              <button 
                className="add-to-cart-btn"
                onClick={() => handleAddToCart(flavor)}
                disabled={!flavor.inStock || addingToCart === flavor.id}
              >
                {addingToCart === flavor.id ? (
                  <i className="fas fa-spinner fa-spin"></i>
                ) : (
                  <>
                    <i className="fas fa-cart-plus"></i> Add to Cart
                  </>
                )}
              </button>

              {hoveredId === flavor.id && (
                <div className="flavor-tooltip">
                  <span>⭐ {flavor.rating}/5</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Flavors;