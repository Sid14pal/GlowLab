import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Eye, ShoppingBag, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../context/CartContext';
import Rating from './Rating';
import Badge from './Badge';
import Modal from './Modal';
import Button from './Button';

export const ProductCard = ({ product }) => {
  const { addToCart, toggleWishlist, isInWishlist } = useCart();
  const [isHovered, setIsHovered] = useState(false);
  const placeholderImage = '/images/skin-care-placeholder.svg';
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] || '50ml');
  const [quickViewQuantity, setQuickViewQuantity] = useState(1);
  const [isAdded, setIsAdded] = useState(false);

  const discountPrice = product.discount > 0
    ? product.price * (1 - product.discount / 100)
    : product.price;

  const isFavorite = isInWishlist(product.id);

  const handleQuickAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1, selectedSize);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  const handleQuickViewAdd = () => {
    addToCart(product, quickViewQuantity, selectedSize);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
    setTimeout(() => setIsQuickViewOpen(false), 800);
  };

  return (
    <>
      <motion.div
        layout
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 15 }}
        transition={{ duration: 0.4 }}
        className="group relative bg-card-white border border-border-light rounded-[16px] overflow-hidden shadow-soft hover:shadow-medium transition-all duration-300 flex flex-col justify-between"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Badges and Wishlist Button */}
        <div className="absolute top-3 left-3 right-3 z-10 flex justify-between items-start pointer-events-none">
          <div>
            {product.discount > 0 && (
              <Badge variant="sale">{product.discount}% OFF</Badge>
            )}
            {product.rating >= 4.8 && product.reviews > 400 && (
              <Badge variant="primary" className="ml-1">Best Seller</Badge>
            )}
          </div>
          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              toggleWishlist(product.id);
            }}
            className="pointer-events-auto p-2 bg-card-white/80 hover:bg-card-white rounded-full text-text-dark border border-borders shadow-soft hover:text-red-500 hover:scale-105 active:scale-95 transition-all cursor-pointer"
            aria-label={isFavorite ? "Remove from wishlist" : "Add to wishlist"}
          >
            <Heart
              className={`w-4 h-4 transition-colors ${isFavorite ? 'fill-red-500 text-red-500' : 'text-text-dark'}`}
            />
          </button>
        </div>

        {/* Product Image Link */}
        <Link to={`/product/${product.id}`} className="block relative aspect-[4/5] bg-bg-light overflow-hidden">
          {/* Main Image */}
          <img
            src={product.images[0]}
            alt={product.name}
            className={`w-full h-full object-cover transition-transform duration-700 ease-out ${isHovered && product.images[1] ? 'scale-105 opacity-0' : 'scale-100 opacity-100'}`}
            loading="lazy"
            onError={(e) => { e.currentTarget.src = placeholderImage; e.currentTarget.onerror = null; }}
          />
          {/* Secondary Image on Hover */}
          {product.images[1] && (
            <img
              src={product.images[1]}
              alt={`${product.name} detail`}
              className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-out ${isHovered ? 'scale-100 opacity-100' : 'scale-95 opacity-0'}`}
              onError={(e) => { e.currentTarget.src = placeholderImage; e.currentTarget.onerror = null; }}
            />
          )}

          {/* Quick View Button (Shows on desktop hover) */}
          <div className="absolute inset-0 bg-text-dark/5 backdrop-blur-[1px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-2">
            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setIsQuickViewOpen(true);
              }}
              className="p-3 bg-card-white/90 hover:bg-card-white text-text-dark rounded-full shadow-soft hover:scale-105 active:scale-95 transition-all cursor-pointer"
              title="Quick View"
              aria-label={`Quick view of ${product.name}`}
            >
              <Eye className="w-5 h-5" />
            </button>
          </div>
        </Link>

        {/* Details and Actions */}
        <div className="p-4 flex flex-col flex-grow justify-between">
          <div>
            <span className="text-[10px] text-muted-gray uppercase tracking-widest font-semibold font-body block mb-1">
              {product.category}
            </span>
            <Link to={`/product/${product.id}`} className="hover:text-primary transition-colors">
              <h2 className="text-sm font-heading font-medium tracking-wide text-text-dark mb-1 line-clamp-1">
                {product.name}
              </h2>
            </Link>
            <div className="mb-2">
              <Rating value={product.rating} count={product.reviews} showText={true} />
            </div>
          </div>

          <div className="mt-3 flex items-center justify-between pt-2 border-t border-border-light">
            <div className="flex flex-col">
              {product.discount > 0 ? (
                <div className="flex items-baseline space-x-1.5">
                  <span className="text-sm font-semibold font-body text-[#7A3E30]">${discountPrice.toFixed(2)}</span>
                  <span className="text-xs text-muted-gray line-through font-body">${product.price.toFixed(2)}</span>
                </div>
              ) : (
                <span className="text-sm font-semibold font-body text-text-dark">${product.price.toFixed(2)}</span>
              )}
              <span className="text-[10px] text-muted-gray mt-0.5 font-body">Size: {selectedSize}</span>
            </div>

            <button
              onClick={handleQuickAdd}
              className={`p-2.5 rounded-[10px] transition-all cursor-pointer ${isAdded
                  ? 'bg-secondary text-card-white scale-105'
                  : 'bg-accent-light text-secondary hover:bg-primary/20 hover:scale-105 active:scale-95 border border-primary/10'
                }`}
              aria-label={`Add ${product.name} to cart`}
            >
              {isAdded ? (
                <Check className="w-4 h-4 animate-bounce" />
              ) : (
                <ShoppingBag className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>
      </motion.div>

      {/* Quick View Modal */}
      <Modal
        isOpen={isQuickViewOpen}
        onClose={() => setIsQuickViewOpen(false)}
        title="Quick Shop"
        size="lg"
      >
        <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Images Gallery */}
          <div className="aspect-[4/5] bg-bg-light rounded-[12px] overflow-hidden relative">
            <img
              src={product.images[0]}
              alt={product.name}
              className="w-full h-full object-cover"
            />
            {product.discount > 0 && (
              <Badge variant="sale" className="absolute top-3 left-3">{product.discount}% OFF</Badge>
            )}
          </div>

          {/* Details */}
          <div className="flex flex-col justify-between">
            <div>
              <span className="text-xs text-muted-gray uppercase tracking-widest font-semibold font-body block mb-1">
                {product.category}
              </span>
              <h2 className="text-2xl font-heading text-text-dark mb-1">
                {product.name}
              </h2>
              <div className="mb-3">
                <Rating value={product.rating} count={product.reviews} showText={true} />
              </div>

              {/* Price */}
              <div className="mb-4">
                {product.discount > 0 ? (
                  <div className="flex items-baseline space-x-2">
                    <span className="text-xl font-bold font-body text-[#7A3E30]">${discountPrice.toFixed(2)}</span>
                    <span className="text-sm text-muted-gray line-through font-body">${product.price.toFixed(2)}</span>
                  </div>
                ) : (
                  <span className="text-xl font-bold font-body text-text-dark">${product.price.toFixed(2)}</span>
                )}
              </div>

              <p className="text-xs text-muted-gray mb-6 leading-relaxed font-body">
                {product.description}
              </p>

              {/* Sizes Selection */}
              <div className="mb-6">
                <span className="block text-xs font-semibold text-text-dark mb-2 font-body">
                  Select Size
                </span>
                <div className="flex space-x-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-[8px] transition-all cursor-pointer ${selectedSize === size
                          ? 'bg-secondary text-card-white border-secondary'
                          : 'bg-transparent text-text-dark border border-borders hover:border-text-dark'
                        }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity */}
              <div className="mb-6">
                <span className="block text-xs font-semibold text-text-dark mb-2 font-body">
                  Quantity
                </span>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => setQuickViewQuantity(Math.max(1, quickViewQuantity - 1))}
                    className="w-8 h-8 flex items-center justify-center border border-borders rounded-[8px] hover:border-text-dark font-semibold text-sm cursor-pointer"
                  >
                    -
                  </button>
                  <span className="w-8 text-center text-sm font-semibold">{quickViewQuantity}</span>
                  <button
                    onClick={() => setQuickViewQuantity(quickViewQuantity + 1)}
                    className="w-8 h-8 flex items-center justify-center border border-borders rounded-[8px] hover:border-text-dark font-semibold text-sm cursor-pointer"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              <Button
                variant="secondary"
                size="md"
                onClick={handleQuickViewAdd}
                className="flex-grow"
                iconLeft={isAdded ? <Check className="w-4 h-4" /> : <ShoppingBag className="w-4 h-4" />}
              >
                {isAdded ? 'Added to Cart!' : 'Add to Cart'}
              </Button>
              <Link to={`/product/${product.id}`} className="flex-shrink-0">
                <Button variant="outline" size="md">
                  Details
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </Modal>
    </>
  );
};

export default ProductCard;
