import React from 'react';

/**
 * Common Layout Footer
 */
const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <p>&copy; {new Date().getFullYear()} AuraBank. Premium Digital Banking. All rights reserved.</p>
        <div className="footer-links">
          <a href="#privacy" className="footer-link">Privacy Policy</a>
          <a href="#terms" className="footer-link">Terms of Service</a>
          <a href="#support" className="footer-link">Customer Support</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
