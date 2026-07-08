import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Trash2,
  ShoppingBag,
  Plus,
  Minus,
  ArrowRight,
  Tag,
} from "lucide-react";
import { useCart } from "../context/CartContext";
import Button from "./Button";
import productsData from "../data/products.json";

export const CartDrawer = ({ isOpen, onClose }) => {
  const navigate = useNavigate();
  const {
    cart,
    updateQuantity,
    removeFromCart,
    coupon,
    applyCoupon,
    removeCoupon,
    calculations,
  } = useCart();

  const [couponCode, setCouponCode] = useState("");
  const [couponError, setCouponError] = useState("");
  const [couponSuccess, setCouponSuccess] = useState("");

  const freeShippingThreshold = 50;
  const currentSubtotal = calculations.subtotal - calculations.discount;
  const remainingForFreeShipping = Math.max(
    0,
    freeShippingThreshold - currentSubtotal,
  );
  const freeShippingProgress = Math.min(
    100,
    (currentSubtotal / freeShippingThreshold) * 100,
  );

  // Quick cross-sells (filter out items already in cart, get 2 products)
  const crossSellProducts = productsData
    .filter((p) => !cart.some((item) => item.product.id === p.id))
    .slice(0, 2);

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    setCouponError("");
    setCouponSuccess("");

    if (!couponCode) return;

    const res = applyCoupon(couponCode);
    if (res.success) {
      setCouponSuccess(res.message);
      setCouponCode("");
    } else {
      setCouponError(res.message);
    }
  };

  const handleCheckoutRedirect = () => {
    onClose();
    navigate("/checkout");
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden font-body">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#1D2A1D]/45 backdrop-blur-[2px]"
          />

          {/* Drawer Container */}
          <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="w-screen max-w-md bg-card-white shadow-luxury flex flex-col justify-between"
            >
              {/* Header */}
              <div className="px-6 py-5 border-b border-border-light flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <ShoppingBag className="w-5 h-5 text-secondary" />
                  <h2 className="text-lg font-heading font-medium tracking-wide text-text-dark">
                    Your Cart ({calculations.count})
                  </h2>
                </div>
                <button
                  onClick={onClose}
                  className="p-1.5 rounded-full hover:bg-bg-light text-muted-gray hover:text-text-dark transition-colors cursor-pointer"
                  aria-label="Close cart drawer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Drawer Content */}
              <div className="flex-1 overflow-y-auto px-6 py-4 space-y-6">
                {cart.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center py-20 space-y-4">
                    <div className="w-16 h-16 bg-bg-light rounded-full flex items-center justify-center text-muted-gray">
                      <ShoppingBag className="w-8 h-8" />
                    </div>
                    <h3 className="text-base font-heading text-text-dark font-medium">
                      Your cart is empty
                    </h3>
                    <p className="text-xs text-muted-gray max-w-xs leading-relaxed">
                      Looks like you haven't added any products to your cart
                      yet. Let's find your skin's perfect match!
                    </p>
                    <Link to="/products" onClick={onClose} className="pt-2">
                      <Button variant="secondary" size="sm">
                        Shop Collection
                      </Button>
                    </Link>
                  </div>
                ) : (
                  <>
                    {/* Free Shipping Progress */}
                    <div className="bg-bg-light border border-border-light p-4 rounded-[12px]">
                      {remainingForFreeShipping > 0 ? (
                        <p className="text-xs text-text-dark mb-2 leading-relaxed">
                          You are{" "}
                          <span className="font-semibold text-secondary">
                            ${remainingForFreeShipping.toFixed(2)}
                          </span>{" "}
                          away from{" "}
                          <span className="font-semibold">
                            FREE standard shipping
                          </span>
                          !
                        </p>
                      ) : (
                        <p className="text-xs text-secondary font-medium mb-2">
                          🎉 You have unlocked free standard shipping!
                        </p>
                      )}
                      <div className="w-full bg-borders h-1.5 rounded-full overflow-hidden">
                        <div
                          className="bg-primary h-full transition-all duration-500 ease-out"
                          style={{ width: `${freeShippingProgress}%` }}
                        />
                      </div>
                    </div>

                    {/* Cart Items List */}
                    <div className="divide-y divide-border-light">
                      {cart.map((item, index) => {
                        const discountPrice =
                          item.product.discount > 0
                            ? item.product.price *
                              (1 - item.product.discount / 100)
                            : item.product.price;

                        return (
                          <div
                            key={`${item.product.id}-${item.size}`}
                            className="py-4 flex space-x-4"
                          >
                            <Link
                              to={`/product/${item.product.id}`}
                              onClick={onClose}
                              className="w-16 h-20 flex-shrink-0 bg-bg-light rounded-[8px] overflow-hidden border border-border-light"
                            >
                              <img
                                src={item.product.images[0]}
                                alt={item.product.name}
                                className="w-full h-full object-cover"
                              />
                            </Link>
                            <div className="flex-1 flex flex-col justify-between">
                              <div>
                                <div className="flex justify-between">
                                  <Link
                                    to={`/product/${item.product.id}`}
                                    onClick={onClose}
                                    className="hover:text-primary transition-colors"
                                  >
                                    <h4 className="text-sm font-semibold text-text-dark line-clamp-1">
                                      {item.product.name}
                                    </h4>
                                  </Link>
                                  <button
                                    onClick={() =>
                                      removeFromCart(item.product.id, item.size)
                                    }
                                    className="text-muted-gray hover:text-red-500 transition-colors p-1"
                                    aria-label="Remove item"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                                <span className="text-[13px] text-muted-gray block mt-0.5">
                                  Size: {item.size}
                                </span>
                              </div>

                              <div className="flex justify-between items-center mt-2">
                                <div className="flex items-center space-x-2 border border-borders rounded-[8px] px-2 py-1 bg-card-white">
                                  <button
                                    onClick={() =>
                                      updateQuantity(
                                        item.product.id,
                                        item.size,
                                        item.quantity - 1,
                                      )
                                    }
                                    className="text-muted-gray hover:text-text-dark w-4 h-4 flex items-center justify-center text-xs"
                                  >
                                    <Minus className="w-2.5 h-2.5" />
                                  </button>
                                  <span className="text-xs font-semibold w-4 text-center">
                                    {item.quantity}
                                  </span>
                                  <button
                                    onClick={() =>
                                      updateQuantity(
                                        item.product.id,
                                        item.size,
                                        item.quantity + 1,
                                      )
                                    }
                                    className="text-muted-gray hover:text-text-dark w-4 h-4 flex items-center justify-center text-xs"
                                  >
                                    <Plus className="w-2.5 h-2.5" />
                                  </button>
                                </div>
                                <div className="text-right">
                                  {item.product.discount > 0 ? (
                                    <div className="flex flex-col">
                                      <span className="text-sm font-bold text-[#7A3E30]">
                                        $
                                        {(
                                          discountPrice * item.quantity
                                        ).toFixed(2)}
                                      </span>
                                      <span className="text-[10px] text-muted-gray line-through">
                                        $
                                        {(
                                          item.product.price * item.quantity
                                        ).toFixed(2)}
                                      </span>
                                    </div>
                                  ) : (
                                    <span className="text-xs font-bold text-text-dark">
                                      $
                                      {(
                                        item.product.price * item.quantity
                                      ).toFixed(2)}
                                    </span>
                                  )}
                                </div>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {/* Cross Sell Section */}
                    {crossSellProducts.length > 0 && (
                      <div className="border-t border-border-light pt-4">
                        <h4 className="text-xs font-semibold text-text-dark uppercase tracking-wider mb-3">
                          Add Travel Companion
                        </h4>
                        <div className="grid grid-cols-1 gap-3">
                          {crossSellProducts.map((p) => {
                            const pDiscountPrice =
                              p.discount > 0
                                ? p.price * (1 - p.discount / 100)
                                : p.price;
                            return (
                              <div
                                key={p.id}
                                className="flex items-center justify-between p-2.5 bg-bg-light border border-border-light rounded-[12px]"
                              >
                                <div className="flex items-center space-x-3">
                                  <img
                                    src={p.images[0]}
                                    alt={p.name}
                                    className="w-10 h-12 object-cover rounded-[6px] border border-border-light"
                                  />
                                  <div>
                                    <h5 className="text-[14px] font-semibold text-text-dark line-clamp-1">
                                      {p.name}
                                    </h5>
                                    <span className="text-[14px] text-secondary font-bold font-body">
                                      ${pDiscountPrice.toFixed(2)}
                                    </span>
                                  </div>
                                </div>
                                <button
                                  onClick={() => addToCart(p, 1, p.sizes[0])}
                                  className="px-2.5 py-1.5 bg-card-white border border-borders rounded-[8px] hover:border-text-dark text-[14px] font-semibold tracking-wide transition-all uppercase cursor-pointer"
                                >
                                  Add
                                </button>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </>
                )}
              </div>

              {/* Footer Summary (Sticky at bottom) */}
              {cart.length > 0 && (
                <div className="px-6 py-5 border-t border-border-light bg-card-white space-y-4">
                  {/* Coupon Form */}
                  {!coupon ? (
                    <form onSubmit={handleApplyCoupon} className="flex gap-2">
                      <div className="relative flex-grow">
                        <Tag className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-gray" />
                        <input
                          type="text"
                          placeholder="Promo code (e.g. GLOW20)"
                          value={couponCode}
                          onChange={(e) => setCouponCode(e.target.value)}
                          className="w-full pl-9 pr-3 py-2 text-xs border border-borders rounded-[8px] focus:outline-none focus:border-primary font-body uppercase"
                        />
                      </div>
                      <button
                        type="submit"
                        className="px-4 py-2 bg-bg-light border border-borders rounded-[8px] hover:border-text-dark text-xs font-semibold transition-all cursor-pointer"
                      >
                        Apply
                      </button>
                    </form>
                  ) : (
                    <div className="flex items-center justify-between p-2.5 bg-accent-light/35 border border-primary/20 rounded-[8px] text-xs">
                      <div className="flex items-center space-x-1.5 text-secondary font-medium">
                        <Tag className="w-3.5 h-3.5" />
                        <span>
                          Code{" "}
                          <strong className="uppercase font-semibold">
                            {coupon.code}
                          </strong>{" "}
                          Applied
                        </span>
                      </div>
                      <button
                        onClick={removeCoupon}
                        className="text-muted-gray hover:text-red-500 font-semibold cursor-pointer"
                      >
                        Remove
                      </button>
                    </div>
                  )}

                  {couponError && (
                    <p className="text-[10px] text-red-500 mt-1">
                      {couponError}
                    </p>
                  )}
                  {couponSuccess && (
                    <p className="text-[10px] text-secondary mt-1">
                      {couponSuccess}
                    </p>
                  )}

                  {/* Calculations */}
                  <div className="space-y-1.5 pt-2">
                    <div className="flex justify-between text-xs text-muted-gray">
                      <span>Subtotal</span>
                      <span>${calculations.subtotal.toFixed(2)}</span>
                    </div>
                    {calculations.discount > 0 && (
                      <div className="flex justify-between text-xs text-[#7A3E30]">
                        <span>Promo Code Discount</span>
                        <span>-${calculations.discount.toFixed(2)}</span>
                      </div>
                    )}
                    <div className="flex justify-between text-xs text-muted-gray">
                      <span>Estimated Shipping</span>
                      <span>
                        {calculations.shipping === 0
                          ? "FREE"
                          : `$${calculations.shipping.toFixed(2)}`}
                      </span>
                    </div>
                    <div className="flex justify-between text-xs text-muted-gray">
                      <span>Estimated Taxes (8%)</span>
                      <span>${calculations.tax.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-sm font-semibold text-text-dark pt-1.5 border-t border-border-light">
                      <span>Total</span>
                      <span>${calculations.total.toFixed(2)}</span>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2 pt-2">
                    <Button
                      variant="secondary"
                      size="md"
                      onClick={handleCheckoutRedirect}
                      className="w-full font-semibold"
                      iconRight={<ArrowRight className="w-4 h-4" />}
                    >
                      Secure Checkout
                    </Button>
                    <Link
                      to="/cart"
                      onClick={onClose}
                      className="w-full text-center"
                    >
                      <Button variant="outline" size="sm" className="w-full">
                        View Full Cart
                      </Button>
                    </Link>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default CartDrawer;
