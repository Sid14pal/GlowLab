import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';

export const Footer = () => {
  const shopLinks = [
    { label: 'Shop All', path: '/products' },
    { label: 'Moisturizers', path: '/products?category=Moisturizers' },
    { label: 'Serums', path: '/products?category=Serums' },
    { label: 'Cleansers', path: '/products?category=Cleanser' },
  ];

  const brandLinks = [
    { label: 'Our Philosophy', path: '/' },
    { label: 'Clinical Ingredients', path: '/' },
    { label: 'Eco-Commitment', path: '/' },
  ];

  const customerLinks = [
    { label: 'Help Center & FAQs', path: '/' },
    { label: 'Shipping & Returns', path: '/' },
    { label: 'Contact Us', path: '/' },
  ];

  return (
    <footer className="bg-text-dark text-bg-light pt-16 pb-12 border-t border-border-light/10 font-body">
      <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
        {/* Brand Column */}
        <div className="lg:col-span-2 space-y-6">
          <Link to="/" className="inline-block focus:outline-none">
            <span className="font-heading font-bold text-2xl text-card-white tracking-widest uppercase">
              Glow<span className="font-light text-primary">Lab</span>
            </span>
          </Link>
          <p className="text-xs text-muted-gray leading-relaxed max-w-sm">
            Clinically backed formulations combining biocompatible actives with skin-replenishing nutrients. Dermatologist tested, 100% vegan, and cruelty-free.
          </p>
          <div className="flex space-x-4 text-muted-gray">
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors" aria-label="Follow us on Instagram">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
              </svg>
            </a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors" aria-label="Follow us on Facebook">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
              </svg>
            </a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors" aria-label="Follow us on Twitter">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path>
              </svg>
            </a>
          </div>
        </div>

        {/* Links Column 1 */}
        <div>
          <h4 className="text-xs font-semibold text-card-white uppercase tracking-widest mb-4">
            Shop
          </h4>
          <ul className="space-y-2.5 text-xs text-muted-gray">
            {shopLinks.map((link) => (
              <li key={link.label}>
                <Link to={link.path} className="hover:text-primary transition-colors">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Links Column 2 */}
        <div>
          <h4 className="text-xs font-semibold text-card-white uppercase tracking-widest mb-4">
            Science & Philosophy
          </h4>
          <ul className="space-y-2.5 text-xs text-muted-gray">
            {brandLinks.map((link) => (
              <li key={link.label}>
                <Link to={link.path} className="hover:text-primary transition-colors">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Links Column 3 */}
        <div>
          <h4 className="text-xs font-semibold text-card-white uppercase tracking-widest mb-4">
            Support
          </h4>
          <ul className="space-y-2.5 text-xs text-muted-gray">
            {customerLinks.map((link) => (
              <li key={link.label}>
                <Link to={link.path} className="hover:text-primary transition-colors">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 mt-16 pt-8 border-t border-border-light/10 flex flex-col md:flex-row items-center justify-between gap-6 text-[10px] text-muted-gray">
        <div className="flex flex-col md:flex-row items-center gap-2 md:gap-6">
          <span>&copy; {new Date().getFullYear()} GlowLab E-Commerce. All rights reserved.</span>
          <div className="flex space-x-4">
            <a href="/" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="/" className="hover:text-primary transition-colors">Terms of Service</a>
          </div>
        </div>

        <div className="flex items-center space-x-2 bg-card-white/5 border border-card-white/10 px-3 py-1.5 rounded-[8px]">
          <ShieldCheck className="w-4 h-4 text-primary" />
          <span className="text-[10px] text-card-white font-semibold">100% Encrypted SSL Checkout</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
