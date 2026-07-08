import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import {
  Heart,
  ShoppingBag,
  Check,
  ShieldCheck,
  RefreshCw,
  Droplet,
  Star,
  MessageSquare,
} from "lucide-react";
import { useCart } from "../context/CartContext";
import productsData from "../data/products.json";
import Rating from "../components/Rating";
import Badge from "../components/Badge";
import Accordion from "../components/Accordion";
import ReviewCard from "../components/ReviewCard";
import Button from "../components/Button";
import ProductCard from "../components/ProductCard";

export const ProductDetailPage = () => {
  const { id } = useParams();
  const productId = Number(id);

  const {
    addToCart,
    toggleWishlist,
    isInWishlist,
    addToRecentlyViewed,
    recentlyViewed,
  } = useCart();

  // Find current product
  const product = productsData.find((p) => p.id === productId);

  if (!product) {
    return (
      <div className="pt-40 pb-20 text-center font-body">
        <h2 className="text-xl font-heading font-medium">Product Not Found</h2>
        <Link
          to="/products"
          className="mt-4 inline-block text-secondary underline"
        >
          Return to Shop
        </Link>
      </div>
    );
  }

  // Gallery Active Image state
  const [activeImgIndex, setActiveImgIndex] = useState(0);
  const [isImageHovered, setIsImageHovered] = useState(false);
  const [zoomStyle, setZoomStyle] = useState({
    backgroundPosition: "0% 0%",
    display: "none",
  });

  // Options states
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] || "50ml");
  const [quantity, setQuantity] = useState(1);
  const [isAdded, setIsAdded] = useState(false);

  // Add to recently viewed on load
  useEffect(() => {
    addToRecentlyViewed(product);
    setActiveImgIndex(0); // Reset image gallery on product change
    setSelectedSize(product.sizes[0] || "50ml");
    setQuantity(1);
    setIsImageHovered(false);
    setZoomStyle({ backgroundPosition: "0% 0%", display: "none" });
  }, [productId]);

  const discountPrice =
    product.discount > 0
      ? product.price * (1 - product.discount / 100)
      : product.price;

  // Add size pricing multiplier slightly if 100ml selected
  const getAdjustedPrice = () => {
    let base = discountPrice;
    if (selectedSize === "100ml") base += 12;
    if (selectedSize === "150ml") base += 18;
    if (selectedSize === "200ml") base += 22;
    return base;
  };

  const currentPrice = getAdjustedPrice();
  const isFavorite = isInWishlist(product.id);

  // Hover Zoom logic
  const handleMouseEnter = () => {
    setIsImageHovered(true);
    setZoomStyle((prev) => ({
      ...prev,
      backgroundImage: `url(${product.images[activeImgIndex]})`,
      display: "block",
    }));
  };

  const handleMouseMove = (e) => {
    if (!isImageHovered) return;

    const container = e.currentTarget;
    const { left, top, width, height } = container.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;

    setZoomStyle({
      backgroundPosition: `${x}% ${y}%`,
      backgroundImage: `url(${product.images[activeImgIndex]})`,
      display: "block",
    });
  };

  const handleMouseLeave = () => {
    setIsImageHovered(false);
    setZoomStyle({ backgroundPosition: "0% 0%", display: "none" });
  };

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedSize);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  // Recommendations (same category excluding current product)
  const relatedProducts = productsData
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  // Tab accordion items
  const detailsItems = [
    {
      title: "Key Benefits",
      content: (
        <ul className="list-disc pl-4 space-y-1">
          {product.benefits.map((b, idx) => (
            <li key={idx}>{b}</li>
          ))}
        </ul>
      ),
    },
    {
      title: "Active Ingredients",
      content: (
        <p className="leading-relaxed">
          <strong className="text-text-dark">Formulated with:</strong>{" "}
          {product.ingredients.join(", ")}. <br />
          <br />
          Our clinical formula isolates pure active molecules and packages them
          alongside moisture binding lipids to prevent dermal barrier
          disruption.
        </p>
      ),
    },
    {
      title: "Dermatology & Clinical Facts",
      content: (
        <p className="leading-relaxed text-xs">
          • Dermatologist tested & approved for sensitive skin profiles.
          <br />
          • Non-comedogenic: formulated without heavy waxes that clog pores.
          <br />
          • Cruelty-free & certified vegan.
          <br />• Free from parabens, synthetic colors, phthalates, and drying
          alcohols.
        </p>
      ),
    },
    {
      title: "Usage Directions",
      content: (
        <p className="leading-relaxed">
          Apply 2-3 drops or a pea-sized amount onto dry, cleansed skin. Massage
          gently over face and neck. For daytime, always follow up with a
          broad-spectrum mineral sunscreen like our Mineral SPF 50+. Can be used
          both morning and night.
        </p>
      ),
    },
  ];

  // Mock specific reviews for the product
  const mockReviews = [
    {
      author: "Jennifer A.",
      rating: 5,
      date: "May 2026",
      title: "Incredible clinical change",
      text: `After integrating this ${product.name} into my daily regime, I've noticed an immediate lock in hydration and plumpness. Fine dry flakes around my nose disappeared completely.`,
      verified: true,
    },
    {
      author: "Dr. Austin Miller",
      rating: 5,
      date: "April 2026",
      title: "Clean formulation, high performance",
      text: "The combination of biocompatible lipids in this formulation provides standard protection without cellular sensitization. I regularly recommend this to patients with reactive barriers.",
      verified: true,
    },
  ];

  return (
    <div className="pt-32 pb-24 font-body min-h-screen">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Breadcrumb */}
        <div className="text-left text-xs text-muted-gray mb-8 flex items-center space-x-1.5 font-medium uppercase tracking-wider">
          <Link to="/" className="hover:text-primary transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link to="/products" className="hover:text-primary transition-colors">
            Shop
          </Link>
          <span>/</span>
          <Link
            to={`/products?category=${product.category}`}
            className="hover:text-primary transition-colors"
          >
            {product.category}
          </Link>
          <span>/</span>
          <span className="text-text-dark font-semibold">{product.name}</span>
        </div>

        {/* Primary Product Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20">
          {/* Left Gallery Column */}
          <div className="lg:col-span-7 flex flex-col md:flex-row-reverse gap-4">
            {/* Main Image Container */}
            <div
              className="relative flex-1 aspect-[4/5] bg-bg-light rounded-[20px] overflow-hidden border border-border-light cursor-zoom-in"
              onMouseEnter={handleMouseEnter}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
            >
              <img
                src={product.images[activeImgIndex]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              {/* Zoom Preview Layer */}
              <div
                className="absolute inset-0 pointer-events-none hidden lg:block bg-no-repeat bg-cover transition-none z-10"
                style={{
                  ...zoomStyle,
                  backgroundSize: "200%",
                }}
              />
              {product.discount > 0 && (
                <Badge variant="sale" className="absolute top-4 left-4">
                  {product.discount}% OFF
                </Badge>
              )}
            </div>

            {/* Thumbnails Sidebar */}
            <div className="flex md:flex-col flex-row gap-3 overflow-x-auto md:overflow-x-visible pb-2 md:pb-0">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImgIndex(idx)}
                  className={`w-16 h-20 md:w-20 md:h-24 flex-shrink-0 bg-bg-light rounded-[10px] overflow-hidden border transition-all cursor-pointer ${
                    activeImgIndex === idx
                      ? "border-primary ring-2 ring-accent-light"
                      : "border-border-light hover:border-text-dark"
                  }`}
                  aria-label={`View image ${idx + 1}`}
                >
                  <img
                    src={img}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Right Product Details Column */}
          <div className="lg:col-span-5 text-left flex flex-col justify-between">
            <div>
              <span className="text-xs text-secondary font-bold tracking-widest uppercase block mb-1">
                {product.category}
              </span>
              <h1 className="text-3xl md:text-4xl font-heading text-text-dark mb-2 leading-tight">
                {product.name}
              </h1>

              {/* Rating and Reviews header */}
              <div className="flex items-center space-x-3 mb-6">
                <Rating
                  value={product.rating}
                  count={product.reviews}
                  showText={true}
                />
                <span className="text-xs text-borders">|</span>
                <span className="text-xs text-secondary flex items-center font-medium">
                  <MessageSquare className="w-3.5 h-3.5 mr-1" />
                  98% Recommendations
                </span>
              </div>

              {/* Price display */}
              <div className="mb-6 p-4 bg-bg-light rounded-[12px] border border-border-light flex justify-between items-center">
                <div>
                  {product.discount > 0 ? (
                    <div className="flex items-baseline space-x-2">
                      <span className="text-2xl font-bold font-body text-[#7A3E30]">
                        ${currentPrice.toFixed(2)}
                      </span>
                      <span className="text-sm text-muted-gray line-through font-body">
                        $
                        {(
                          product.price * (selectedSize === "100ml" ? 1.35 : 1)
                        ).toFixed(2)}
                      </span>
                    </div>
                  ) : (
                    <span className="text-2xl font-bold font-body text-text-dark">
                      ${currentPrice.toFixed(2)}
                    </span>
                  )}
                  <span className="text-[16px] text-muted-gray block mt-1">
                    Estimated Sales tax included (8%)
                  </span>
                </div>
                <Badge variant="primary " className="text-[12px]">
                  In Stock
                </Badge>
              </div>

              {/* Size Switcher */}
              <div className="mb-6">
                <div className="flex justify-between items-baseline mb-2">
                  <span className="text-xs font-semibold text-text-dark uppercase tracking-wider font-body">
                    Size
                  </span>
                  <span className="text-[14px] text-muted-gray">
                    Selected: {selectedSize}
                  </span>
                </div>
                <div className="flex space-x-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-4 py-2 text-xs font-semibold rounded-[8px] transition-all cursor-pointer ${
                        selectedSize === size
                          ? "bg-secondary text-card-white border border-secondary shadow-soft"
                          : "bg-transparent text-text-dark border border-borders hover:border-text-dark"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity Selector */}
              <div className="mb-8">
                <span className="block text-xs font-semibold text-text-dark uppercase tracking-wider mb-2 font-body">
                  Quantity
                </span>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-10 h-10 flex items-center justify-center border border-borders rounded-[8px] hover:border-text-dark font-semibold text-sm cursor-pointer"
                  >
                    -
                  </button>
                  <span className="w-10 text-center font-semibold text-sm">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-10 h-10 flex items-center justify-center border border-borders rounded-[8px] hover:border-text-dark font-semibold text-sm cursor-pointer"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Add to Cart Actions */}
              <div className="flex gap-4 mb-8">
                <Button
                  variant="secondary"
                  size="lg"
                  onClick={handleAddToCart}
                  className="flex-grow font-semibold"
                  iconLeft={
                    isAdded ? (
                      <Check className="w-5 h-5" />
                    ) : (
                      <ShoppingBag className="w-5 h-5" />
                    )
                  }
                >
                  {isAdded ? "Added to Cart" : "Add to Bag"}
                </Button>
                <button
                  onClick={() => toggleWishlist(product.id)}
                  className={`p-4 border rounded-[12px] shadow-soft hover:scale-105 active:scale-95 transition-all cursor-pointer ${
                    isFavorite
                      ? "border-red-500 bg-red-50/20 text-red-500"
                      : "border-borders hover:border-text-dark text-text-dark bg-card-white"
                  }`}
                  aria-label={
                    isFavorite ? "Remove from wishlist" : "Add to wishlist"
                  }
                >
                  <Heart
                    className={`w-5 h-5 ${isFavorite ? "fill-red-500" : ""}`}
                  />
                </button>
              </div>

              {/* Guarantee bar */}
              <div className="grid grid-cols-3 gap-3 text-center border-t border-border-light pt-6">
                <div className="flex flex-col items-center">
                  <ShieldCheck className="w-5 h-5 text-secondary mb-1.5" />
                  <span className="text-[14px] font-semibold text-muted-gray uppercase tracking-wider">
                    Secure Payment
                  </span>
                </div>
                <div className="flex flex-col items-center border-x border-border-light">
                  <RefreshCw className="w-5 h-5 text-secondary mb-1.5" />
                  <span className="text-[14px] font-semibold text-muted-gray uppercase tracking-wider">
                    Free Returns
                  </span>
                </div>
                <div className="flex flex-col items-center">
                  <Droplet className="w-5 h-5 text-secondary mb-1.5" />
                  <span className="text-[14px] font-semibold text-muted-gray uppercase tracking-wider">
                    Eco-Friendly
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="border-t border-border-light pt-6 mt-8 text-left bg-card-white shadow-soft p-5 rounded-[16px] ">
          <h3 className="text-xl font-heading text-text-dark font-semibold mb-2">
            Product Details
          </h3>
          <Accordion items={detailsItems} />
        </div>

        {/* Product Reviews */}
        <section className="border-t border-border-light pt-16 mb-20 text-left">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Left star rating breakdown */}
            <div className="lg:col-span-4 space-y-4">
              <h3 className="text-xl font-heading text-text-dark font-semibold">
                Customer Reviews
              </h3>
              <div className="flex items-baseline space-x-3">
                <span className="text-4xl font-bold font-body text-text-dark">
                  {product.rating}
                </span>
                <span className="text-sm text-muted-gray">out of 5 stars</span>
              </div>
              <Rating
                value={product.rating}
                count={product.reviews}
                showText={true}
              />

              {/* Star breakdown bar */}
              <div className="space-y-2 pt-4">
                {[
                  { star: 5, percent: 84 },
                  { star: 4, percent: 12 },
                  { star: 3, percent: 3 },
                  { star: 2, percent: 1 },
                  { star: 1, percent: 0 },
                ].map((row) => (
                  <div
                    key={row.star}
                    className="flex items-center text-xs text-muted-gray"
                  >
                    <span className="w-12">{row.star} stars</span>
                    <div className="flex-1 bg-borders h-2 rounded-full overflow-hidden mx-3">
                      <div
                        className="bg-secondary h-full"
                        style={{ width: `${row.percent}%` }}
                      />
                    </div>
                    <span className="w-8 text-right font-body">
                      {row.percent}%
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right reviews list */}
            <div className="lg:col-span-8 space-y-4">
              {mockReviews.map((rev, idx) => (
                <ReviewCard key={idx} review={rev} />
              ))}
            </div>
          </div>
        </section>

        {/* Related Products Recommendations */}
        {relatedProducts.length > 0 && (
          <section className="border-t border-border-light pt-16 mb-20 text-left">
            <h3 className="text-xl font-heading text-text-dark font-medium mb-8">
              Related Formulations
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}

        {/* Recently Viewed shelf */}
        {recentlyViewed.length > 1 && (
          <section className="border-t border-border-light pt-16 text-left">
            <h3 className="text-sm uppercase tracking-wider font-semibold text-text-dark/80 mb-6">
              Recently Viewed
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
              {recentlyViewed
                .filter((p) => p.id !== product.id)
                .map((p) => (
                  <Link
                    key={p.id}
                    to={`/product/${p.id}`}
                    className="group space-y-2"
                  >
                    <div className="aspect-[4/5] bg-bg-light rounded-[12px] overflow-hidden border border-border-light">
                      <img
                        src={p.images[0]}
                        alt=""
                        className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-300"
                      />
                    </div>
                    <h4 className="text-xs font-semibold text-text-dark group-hover:text-primary transition-colors line-clamp-1">
                      {p.name}
                    </h4>
                    <span className="text-xs font-bold text-secondary font-body">
                      ${p.price}
                    </span>
                  </Link>
                ))}
            </div>
          </section>
        )}
      </div>

      {/* Sticky Bottom Mobile Bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-30 bg-card-white border-t border-border-light shadow-luxury p-4 flex items-center justify-between">
        <div className="text-left">
          <p className="text-xs font-bold text-text-dark line-clamp-1">
            {product.name}
          </p>
          <span className="text-xs font-semibold text-secondary">
            ${currentPrice.toFixed(2)}
          </span>
        </div>
        <Button
          variant="secondary"
          size="sm"
          onClick={handleAddToCart}
          className="font-semibold"
          iconLeft={
            isAdded ? (
              <Check className="w-4 h-4" />
            ) : (
              <ShoppingBag className="w-4 h-4" />
            )
          }
        >
          {isAdded ? "Added" : "Add to Bag"}
        </Button>
      </div>
    </div>
  );
};

export default ProductDetailPage;
