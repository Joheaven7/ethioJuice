import React, { useState } from 'react';

const Hero = () => {
  const [imageError, setImageError] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  const scrollToFlavors = () => {
    document.getElementById('flavors')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToOrder = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const imageUrls = [
    "https://images.pexels.com/photos/96974/pexels-photo-96974.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    "https://images.unsplash.com/photo-1546173156-2b7e8a9b9c5c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    "https://images.pexels.com/photos/338713/pexels-photo-338713.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
  ];

  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const handleImageError = () => {
    if (currentImageIndex < imageUrls.length - 1) {
      setCurrentImageIndex(currentImageIndex + 1);
    } else {
      setImageError(true);
    }
  };

  const handleImageLoad = () => {
    setImageLoaded(true);
  };

  if (imageError) {
    return (
      <section id="home" className="hero">
        <div className="container">
          <div className="hero-content">
            <h1>
              Fresh <span>Juices</span><br />
              Made With Love
            </h1>
            <p>
              Discover our delicious range of freshly squeezed Ethiopian juices, 
              smoothies, and healthy blends made from the finest ingredients.
            </p>
            <div className="hero-buttons">
              <button className="btn primary" onClick={scrollToFlavors}>
                <i className="fas fa-shopping-cart"></i> Order Now
              </button>
              <button className="btn secondary" onClick={scrollToOrder}>
                <i className="fas fa-info-circle"></i> Learn More
              </button>
            </div>
          </div>
          <div className="hero-image">
            <div className="rotating-border"></div>
            <div className="emoji-fallback">
              <span>🍊</span>
              <span>🍓</span>
              <span>🍍</span>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="home" className="hero">
      <div className="container">
        <div className="hero-content">
          <h1>
            Fresh <span>Juices</span><br />
            Made With Love
          </h1>
          <p>
            Discover our delicious range of freshly squeezed Ethiopian juices, 
            smoothies, and healthy blends made from the finest ingredients.
          </p>
          <div className="hero-buttons">
            <button className="btn primary" onClick={scrollToFlavors}>
              <i className="fas fa-shopping-cart"></i> Order Now
            </button>
            <button className="btn secondary" onClick={scrollToOrder}>
              <i className="fas fa-info-circle"></i> Learn More
            </button>
          </div>
        </div>
        <div className="hero-image">
          <div className="rotating-border"></div>
          {!imageLoaded && (
            <div className="image-placeholder">
              <div className="loader"></div>
            </div>
          )}
          <img 
            src={imageUrls[currentImageIndex]}
            alt="Fresh Fruit Juices"
            onLoad={handleImageLoad}
            onError={handleImageError}
            style={{ display: imageLoaded ? 'block' : 'none' }}
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;