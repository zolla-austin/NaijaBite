import React from "react";

const Footer = () => {
  return (
    <footer id="contact" className="footer">
      <div className="container footer-content">
        <p>© {new Date().getFullYear()} NaijaBite. All rights reserved.</p>
        <div className="social-links">
          <a href="https://instagram.com" target="_blank" rel="noreferrer">
            Instagram
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
