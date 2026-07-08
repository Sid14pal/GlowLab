import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ShoppingBag, Heart, Search } from "lucide-react";
import { useCart } from "../context/CartContext";
import CartDrawer from "../components/CartDrawer";
import Badge from "../components/Badge";

export const Navbar = () => {
  const location = useLocation();
  const { calculations, wishlist } = useCart();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Monitor scroll to apply backdrop effects
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on page transition
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  const navLinks = [
    { label: "Home", path: "/" },
    { label: "Moisturizers", path: "/products?category=Moisturizers" },
    { label: "Serums", path: "/products?category=Serums" },
    { label: "Cleansers", path: "/products?category=Cleansers" },
  ];

  return (
    <>
      <div className="fixed top-0 left-0 right-0 z-40">
        {/* Announcement Bar */}
        <div className="bg-secondary text-card-white py-2 px-4 text-center text-[9px] md:text-xs tracking-widest font-semibold font-body uppercase select-none">
          ✨ Use Code <span className="underline font-bold">GLOW20</span> for
          20% off • Free Standard Shipping on Orders Over $50 ✨
        </div>

        {/* Navbar Main */}
        <header
          className={`w-full transition-all duration-300 ${
            isScrolled
              ? "bg-card-white/95 backdrop-blur-md shadow-soft border-b border-border-light/60 py-3"
              : "bg-transparent py-5"
          }`}
        >
          <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">
            {/* Mobile Menu Icon */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-1.5 hover:bg-bg-light rounded-full text-text-dark transition-colors cursor-pointer"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>

            {/* Logo */}
            <Link
              to="/"
              className="flex items-center space-x-1.5 focus:outline-none"
            >
              <span className="font-heading font-bold text-lg md:text-2xl text-text-dark tracking-widest uppercase">
                Glow<span className="font-light text-primary">Lab</span>
              </span>
            </Link>

            {/* Desktop Nav Links */}
            <nav className="hidden md:flex items-center space-x-8">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.label}
                    to={link.path}
                    className={`text-xs uppercase tracking-widest font-semibold font-body transition-colors nav-size hover:text-primary ${
                      isActive
                        ? "text-primary border-b border-primary pb-0.5"
                        : "text-text-dark"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            {/* Icons */}
            <div className="flex items-center space-x-1">
              {/* Wishlist Link */}
              <Link
                to="/products?wishlist=true"
                className="p-2.5 hover:bg-bg-light rounded-full text-text-dark hover:text-primary transition-all relative cursor-pointer"
                aria-label="View Wishlist"
              >
                <Heart className="w-5 h-5" />
                {wishlist.length > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 inline-flex h-5 min-w-[20px] items-center justify-center rounded-full border border-card-white bg-[#31572c] px-1 text-[11px] font-bold text-card-white">
                    {wishlist.length}
                  </span>
                )}
              </Link>

              {/* Cart Toggle */}
              <button
                onClick={() => setIsCartOpen(true)}
                className="p-2.5 hover:bg-bg-light rounded-full text-text-dark hover:text-primary transition-all relative cursor-pointer"
                aria-label="Open Shopping Cart"
              >
                <ShoppingBag className="w-5 h-5" />
                {calculations.count > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 inline-flex h-5 min-w-[20px] items-center justify-center rounded-full border border-card-white bg-[#31572c] px-1 text-[11px] font-bold text-card-white">
                    {calculations.count}
                  </span>
                )}
              </button>
            </div>
          </div>
        </header>

        {/* Mobile Navigation Drawer */}
        {isMobileMenuOpen && (
          <div className="md:hidden fixed inset-0 z-30 top-[76px] bg-card-white border-t border-border-light flex flex-col justify-between p-6">
            <nav className="flex flex-col space-y-6 pt-4">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.label}
                    to={link.path}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`text-sm uppercase tracking-wider font-semibold font-body pb-2 border-b border-border-light/40 transition-colors ${
                      isActive ? "text-primary font-bold" : "text-text-dark"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>
            <div className="pt-6 mt-auto border-t border-border-light flex flex-col items-center">
              <span className="text-[10px] text-muted-gray tracking-wider uppercase mb-1">
                Clinic Backed Skincare
              </span>
              <p className="text-xs text-text-dark font-heading">
                Healthy Skin Starts With Science
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Cart Drawer */}
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
};

export default Navbar;
