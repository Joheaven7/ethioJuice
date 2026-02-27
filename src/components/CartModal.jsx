import React, { useEffect, useRef } from 'react';

const CartModal = ({ 
  isOpen, 
  onClose, 
  cart, 
  onUpdateQuantity, 
  onRemoveItem, 
  onClearCart, 
  total 
}) => {
  const modalRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (modalRef.current && !modalRef.current.contains(event.target)) {
        onClose();
      }
    };

    const handleEsc = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleEsc);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEsc);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleCheckout = () => {
    alert('Thank you for your order! We will contact you soon.');
    onClearCart();
    onClose();
  };

  return (
    <div className="cart-modal">
      <div className="cart-content" ref={modalRef}>
        <div className="cart-header">
          <h2>
            <i className="fas fa-shopping-cart"></i> Your Cart
          </h2>
          <button className="close-btn" onClick={onClose}>
            <i className="fas fa-times"></i>
          </button>
        </div>

        <div className="cart-items">
          {cart.length === 0 ? (
            <div className="empty-cart">
              <span className="empty-cart-icon">🛒</span>
              <p>Your cart is empty</p>
              <span>Add some delicious Ethiopian juices!</span>
            </div>
          ) : (
            <>
              {cart.map(item => (
                <div key={item.id} className="cart-item">
                  <div className="item-info">
                    <span className="item-name">
                      <span className="item-icon">{item.icon || '🧃'}</span>
                      {item.name}
                    </span>
                    <span className="item-price">
                      ${(item.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                  <div className="item-controls">
                    <button 
                      onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                      className="quantity-btn"
                      aria-label="Decrease quantity"
                    >
                      <i className="fas fa-minus"></i>
                    </button>
                    <span className="quantity">{item.quantity}</span>
                    <button 
                      onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                      className="quantity-btn"
                      aria-label="Increase quantity"
                    >
                      <i className="fas fa-plus"></i>
                    </button>
                    <button 
                      className="remove-btn"
                      onClick={() => onRemoveItem(item.id)}
                      aria-label="Remove item"
                    >
                      <i className="fas fa-trash"></i>
                    </button>
                  </div>
                </div>
              ))}
            </>
          )}
        </div>

        {cart.length > 0 && (
          <>
            <div className="cart-total">
              <span>Total:</span>
              <strong>${total.toFixed(2)}</strong>
            </div>

            <div className="cart-actions">
              <button className="clear-cart-btn" onClick={onClearCart}>
                <i className="fas fa-trash-alt"></i> Clear Cart
              </button>
            </div>
          </>
        )}

        <div className="cart-footer">
          <button className="continue-shopping" onClick={onClose}>
            <i className="fas fa-arrow-left"></i> Continue Shopping
          </button>
          {cart.length > 0 && (
            <button className="checkout-btn" onClick={handleCheckout}>
              <i className="fas fa-credit-card"></i> Checkout
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default CartModal;


