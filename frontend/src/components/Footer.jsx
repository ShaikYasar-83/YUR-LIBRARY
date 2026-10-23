import React from 'react';

const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-socials">
          <a
            href="https://www.linkedin.com/company/yur-library/posts/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Follow YUR LIBRARY on LinkedIn"
            className="social-linkedin"
          >
            <i className="bi bi-linkedin"></i>
          </a>
          <a
            href="https://www.instagram.com/yur_library/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Follow YUR LIBRARY on Instagram"
            className="social-instagram"
          >
            <i className="bi bi-instagram"></i>
          </a>
          <a
            href="mailto:yurlibrary@gmail.com"
            aria-label="Send email to YUR LIBRARY"
            className="social-email"
          >
            <i className="bi bi-envelope-fill"></i>
          </a>
        </div>
        <p className="footer-copy">&copy; {new Date().getFullYear()} YUR LIBRARY. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
