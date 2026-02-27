import React, { useState, useEffect } from 'react';
import './App.css';
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import Flavors from './components/Flavors';
import OrderForm from './components/OrderForm';
import Footer from './components/Footer';
import CartModal from './components/CartModal';

function App() {
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [showNotification, setShowNotification] = useState(false);
  const [notificationMessage, setNotificationMessage] = useState('');
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('juiceCart');
    if (savedCart) {
      try {
        setCart(JSON.parse(savedCart));
      } catch (e) {
        console.error('Failed to parse cart from localStorage');
      }
    }
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('juiceCart', JSON.stringify(cart));
  }, [cart]);

  // Handle scroll to show/hide scroll to top button
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const addToCart = (juice) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === juice.id);
      if (existingItem) {
        showNotificationMessage(`Added another ${juice.name} to cart!`);
        return prevCart.map(item =>
          item.id === juice.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      showNotificationMessage(`${juice.name} added to cart!`);
      return [...prevCart, { ...juice, quantity: 1 }];
    });
  };

  const removeFromCart = (id) => {
    const item = cart.find(item => item.id === id);
    if (item) {
      setCart(prevCart => prevCart.filter(item => item.id !== id));
      showNotificationMessage(`${item.name} removed from cart`);
    }
  };

  const updateQuantity = (id, newQuantity) => {
    if (newQuantity < 1) {
      removeFromCart(id);
      return;
    }
    setCart(prevCart =>
      prevCart.map(item =>
        item.id === id ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
    showNotificationMessage('Cart cleared');
  };

  const getCartTotal = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const getCartCount = () => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  };

  const showNotificationMessage = (message) => {
    setNotificationMessage(message);
    setShowNotification(true);
    setTimeout(() => setShowNotification(false), 3000);
  };

  return (
    <div className="App">
      {showNotification && (
        <div className="notification">
          <i className="fas fa-check-circle"></i>
          <span>{notificationMessage}</span>
        </div>
      )}
      
      <Header 
        cartCount={getCartCount()}
        onCartClick={() => setIsCartOpen(true)}
      />
      
      <Hero />
      <Features />
      <Flavors onAddToCart={addToCart} />
      <OrderForm />
      <Footer />
      
      {showScrollTop && (
        <button className="scroll-top" onClick={scrollToTop}>
          <i className="fas fa-arrow-up"></i>
        </button>
      )}
      
      <CartModal
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQuantity={updateQuantity}
        onRemoveItem={removeFromCart}
        onClearCart={clearCart}
        total={getCartTotal()}
      />
    </div>
  );
}

export default App;