import React, { useState } from 'react';

const OrderForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    juice: '',
    quantity: '',
    message: '',
    delivery: 'pickup'
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
      newErrors.email = 'Valid email is required';
    }
    if (!formData.phone.match(/^\d{10}$/)) {
      newErrors.phone = 'Valid 10-digit phone is required';
    }
    if (!formData.juice) newErrors.juice = 'Please select a juice';
    if (!formData.quantity || formData.quantity < 1) {
      newErrors.quantity = 'Valid quantity is required';
    }
    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = validateForm();
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSubmitting(false);
    setIsSuccess(true);
    setFormData({
      name: '',
      email: '',
      phone: '',
      juice: '',
      quantity: '',
      message: '',
      delivery: 'pickup'
    });

    setTimeout(() => setIsSuccess(false), 5000);
  };

  const juices = [
    'Orange Blast',
    'Berry Mix',
    'Green Detox',
    'Tropical Punch',
    'Mango Tango',
    'Watermelon Chill',
    'Apple Cider',
    'Pineapple Joy',
    'Lemon Fresh',
    'Strawberry Dream',
    'Avocado Bliss',
    'Carrot Zing'
  ];

  return (
    <section id="contact" className="order-form">
      <div className="container">
        <div className="section-title">
          <h2>Place Your Order</h2>
          <p>Fill out the form below and we'll get back to you shortly</p>
        </div>

        <div className="form-content">
          <div className="form-info">
            <h2>
              Get in <span>Touch</span>
            </h2>
            <p>
              Have a question or want to place a custom order? 
              We're here to help!
            </p>

            <div className="contact-methods">
              <div className="contact-method">
                <div className="method-icon">
                  <i className="fas fa-phone"></i>
                </div>
                <div className="method-info">
                  <h4>Call Us</h4>
                  <p>+251 911 234 567</p>
                  <p>Mon-Fri 9am-6pm</p>
                </div>
              </div>

              <div className="contact-method">
                <div className="method-icon">
                  <i className="fas fa-envelope"></i>
                </div>
                <div className="method-info">
                  <h4>Email Us</h4>
                  <p>orders@ethiojuice.com</p>
                  <p>24/7 Support</p>
                </div>
              </div>

              <div className="contact-method">
                <div className="method-icon">
                  <i className="fas fa-map-marker-alt"></i>
                </div>
                <div className="method-info">
                  <h4>Visit Us</h4>
                  <p>Bole Road, Addis Ababa</p>
                  <p>Ethiopia</p>
                </div>
              </div>
            </div>

            <div className="social-links">
              <a href="#" className="social-link">
                <i className="fab fa-facebook-f"></i>
              </a>
              <a href="#" className="social-link">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="#" className="social-link">
                <i className="fab fa-twitter"></i>
              </a>
              <a href="#" className="social-link">
                <i className="fab fa-whatsapp"></i>
              </a>
              <a href="#" className="social-link">
                <i className="fab fa-telegram"></i>
              </a>
            </div>
          </div>

          <div className="contact-form-container">
            {isSuccess ? (
              <div className="form-success">
                <i className="fas fa-check-circle"></i>
                <h4>Order Placed Successfully!</h4>
                <p>We'll contact you shortly to confirm your order.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-group">
                  <label htmlFor="name">Full Name *</label>
                  <i className="fas fa-user"></i>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    className={errors.name ? 'error' : ''}
                  />
                  {errors.name && <span className="error-message">{errors.name}</span>}
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="email">Email *</label>
                    <i className="fas fa-envelope"></i>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="john@example.com"
                      className={errors.email ? 'error' : ''}
                    />
                    {errors.email && <span className="error-message">{errors.email}</span>}
                  </div>

                  <div className="form-group">
                    <label htmlFor="phone">Phone *</label>
                    <i className="fas fa-phone"></i>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="0912345678"
                      className={errors.phone ? 'error' : ''}
                    />
                    {errors.phone && <span className="error-message">{errors.phone}</span>}
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="juice">Select Juice *</label>
                    <i className="fas fa-glass-cheers"></i>
                    <select
                      id="juice"
                      name="juice"
                      value={formData.juice}
                      onChange={handleChange}
                      className={errors.juice ? 'error' : ''}
                    >
                      <option value="">Choose a juice</option>
                      {juices.map(juice => (
                        <option key={juice} value={juice}>{juice}</option>
                      ))}
                    </select>
                    {errors.juice && <span className="error-message">{errors.juice}</span>}
                  </div>

                  <div className="form-group">
                    <label htmlFor="quantity">Quantity *</label>
                    <i className="fas fa-sort-numeric-up"></i>
                    <input
                      type="number"
                      id="quantity"
                      name="quantity"
                      value={formData.quantity}
                      onChange={handleChange}
                      min="1"
                      placeholder="1"
                      className={errors.quantity ? 'error' : ''}
                    />
                    {errors.quantity && <span className="error-message">{errors.quantity}</span>}
                  </div>
                </div>

                <div className="form-group">
                  <label>Delivery Method</label>
                  <div className="form-row">
                    <div className="form-check">
                      <input
                        type="radio"
                        id="pickup"
                        name="delivery"
                        value="pickup"
                        checked={formData.delivery === 'pickup'}
                        onChange={handleChange}
                        className="form-check-input"
                      />
                      <label htmlFor="pickup" className="form-check-label">Pickup</label>
                    </div>
                    <div className="form-check">
                      <input
                        type="radio"
                        id="delivery"
                        name="delivery"
                        value="delivery"
                        checked={formData.delivery === 'delivery'}
                        onChange={handleChange}
                        className="form-check-input"
                      />
                      <label htmlFor="delivery" className="form-check-label">Delivery</label>
                    </div>
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="message">Special Instructions</label>
                  <i className="fas fa-comment"></i>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Any special requests?"
                    rows="3"
                  />
                </div>

                <div className="form-submit">
                  <button 
                    type="submit" 
                    className={`btn ${isSubmitting ? 'loading' : ''}`}
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? 'Placing Order...' : <><i className="fas fa-paper-plane"></i> Place Order</>}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default OrderForm;