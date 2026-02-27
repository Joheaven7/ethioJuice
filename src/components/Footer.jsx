import React from 'react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <p>
          <i className="fas fa-glass-cheers"></i> EthioJuice - Fresh Ethiopian Juices <i className="fas fa-leaf"></i>
        </p>
        <p>
          Made with <i className="fas fa-heart"></i> in Ethiopia for juice lovers
        </p>
        <p>&copy; {currentYear} EthioJuice. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;