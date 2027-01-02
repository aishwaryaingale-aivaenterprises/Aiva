import React from 'react';
import Link from 'next/link';

function Footer() {
  return (
    <footer className="footer hidden md:block">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <h2>AIVA</h2>
            <p>Premium Fruit Pulp & Juice Exporters.</p>
          </div>
          <div className="footer-links">
            <h3>Quick Links</h3>
            <Link href="/about">About Us</Link>
            <Link href="/products">Products</Link>
            <Link href="/guides">Export Guides</Link>
            <Link href="/crop-reports">Crop Reports</Link>
            <Link href="/why-aiva">Why AIVA</Link>
            <Link href="/case-studies">Case Studies</Link>
            <Link href="/about#certifications">Certifications</Link>
            <Link href="/contact">Contact</Link>
          </div>
          <div className="footer-social">
            <h3>Connect</h3>
            <div className="social-icons">
              <a href="https://www.linkedin.com/in/aishwarya-ingale1105/" target="_blank" rel="noopener noreferrer" aria-label="AIVA Enterprises on LinkedIn">
                <i className="ph ph-linkedin-logo"></i>
              </a>
              <a href="https://wa.me/918828177533" target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
                <i className="ph ph-whatsapp-logo"></i>
              </a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2026 AIVA Enterprises. All rights reserved.</p>
          <p style={{ fontSize: '0.85rem', opacity: 0.85 }}>
            Website Development &amp; Managed SEO by{' '}
            <a href="https://divo.co.in" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--c-mango)', textDecoration: 'underline' }}>
              divo.co.in
            </a>
            {' · '}
            SEO Software by{' '}
            <a href="https://reigel.in" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--c-mango)', textDecoration: 'underline' }}>
              reigel.in
            </a>
          </p>
          <div className="footer-legal">
            <Link href="/privacy-policy">Privacy Policy</Link>
            <Link href="/terms-of-trade">Terms of Trade</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
