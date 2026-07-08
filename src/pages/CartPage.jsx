import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Trash2,
  Plus,
  Minus,
  Tag,
  ShieldCheck,
  RefreshCw,
  Lock,
  ArrowLeft,
} from "lucide-react";
import { useCart } from "../context/CartContext";
import Button from "../components/Button";
import productsData from "../data/products.json";

export const CartPage = () => {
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

  const crossSellProducts = productsData
    .filter((p) => !cart.some((item) => item.product.id === p.id))
    .slice(0, 3);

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

  return (
    <div className="pt-36 pb-24 font-body min-h-[80vh]">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <h1 className="text-3xl font-heading text-text-dark text-left mb-8">
          Shopping Cart
        </h1>

        {cart.length === 0 ? (
          <div className="text-center py-20 bg-card-white border border-border-light rounded-[20px] shadow-soft max-w-lg mx-auto space-y-4">
            <h2 className="text-lg font-heading text-text-dark font-medium">
              Your cart is empty
            </h2>
            <p className="text-xs text-muted-gray max-w-xs mx-auto leading-relaxed">
              Before checking out, you must add some clinically backed skincare
              formulations to your shopping cart.
            </p>
            <Link to="/products" className="inline-block pt-2">
              <Button variant="secondary" size="md">
                Continue Shopping
              </Button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Left Column: Cart Items & Cross Sell */}
            <div className="lg:col-span-8 space-y-8">
              {/* Free Shipping Alert */}
              <div className="bg-accent-light/35 border border-primary/20 p-4 rounded-[12px] text-left text-xs text-text-dark leading-relaxed">
                {remainingForFreeShipping > 0 ? (
                  <span>
                    🎉 Add{" "}
                    <strong className="font-semibold text-secondary">
                      ${remainingForFreeShipping.toFixed(2)}
                    </strong>{" "}
                    more to your order for{" "}
                    <strong className="font-semibold">
                      FREE standard delivery
                    </strong>
                    .
                  </span>
                ) : (
                  <span>
                    🎉 Your order qualifies for{" "}
                    <strong>FREE standard delivery</strong>!
                  </span>
                )}
              </div>

              {/* Items List */}
              <div className="bg-card-white border border-border-light rounded-[16px] overflow-hidden shadow-soft divide-y divide-border-light">
                {cart.map((item) => {
                  const discountPrice =
                    item.product.discount > 0
                      ? item.product.price * (1 - item.product.discount / 100)
                      : item.product.price;

                  return (
                    <div
                      key={`${item.product.id}-${item.size}`}
                      className="p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-left"
                    >
                      <div className="flex items-center space-x-4">
                        <Link
                          to={`/product/${item.product.id}`}
                          className="w-16 h-20 bg-bg-light rounded-[8px] overflow-hidden flex-shrink-0 border border-border-light"
                        >
                          <img
                            src={item.product.images[0]}
                            alt={item.product.name}
                            className="w-full h-full object-cover"
                          />
                        </Link>
                        <div>
                          <Link
                            to={`/product/${item.product.id}`}
                            className="hover:text-primary transition-colors"
                          >
                            <h3 className="text-sm font-semibold font-body text-text-dark line-clamp-1">
                              {item.product.name}
                            </h3>
                          </Link>
                          <span className="text-[14px] text-muted-gray uppercase tracking-wider block mt-1">
                            Size: {item.size}
                          </span>
                        </div>
                      </div>

                      {/* Quantity & Total */}
                      <div className="flex items-center justify-between sm:justify-end w-full sm:w-auto gap-8">
                        <div className="flex items-center space-x-2 border border-borders rounded-[8px] px-2.5 py-1.5 bg-card-white">
                          <button
                            onClick={() =>
                              updateQuantity(
                                item.product.id,
                                item.size,
                                item.quantity - 1,
                              )
                            }
                            className="text-muted-gray hover:text-text-dark w-5 h-5 flex items-center justify-center"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-xs font-semibold w-5 text-center">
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
                            className="text-muted-gray hover:text-text-dark w-5 h-5 flex items-center justify-center"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <div className="text-right min-w-[70px]">
                          {item.product.discount > 0 ? (
                            <div className="flex flex-col">
                              <span className="text-sm font-bold text-[#7A3E30]">
                                ${(discountPrice * item.quantity).toFixed(2)}
                              </span>
                              <span className="text-xs text-muted-gray line-through">
                                $
                                {(item.product.price * item.quantity).toFixed(
                                  2,
                                )}
                              </span>
                            </div>
                          ) : (
                            <span className="text-sm font-bold text-text-dark">
                              ${(item.product.price * item.quantity).toFixed(2)}
                            </span>
                          )}
                        </div>

                        <button
                          onClick={() =>
                            removeFromCart(item.product.id, item.size)
                          }
                          className="text-muted-gray hover:text-red-500 transition-colors p-1"
                          aria-label="Remove item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Cross Sell */}
              {crossSellProducts.length > 0 && (
                <div className="text-left space-y-4">
                  <h3 className="text-sm uppercase tracking-wider font-semibold text-text-dark">
                    Complete Your Clinical Ritual
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {crossSellProducts.map((p) => (
                      <div
                        key={p.id}
                        className="bg-card-white border border-border-light rounded-[16px] p-4 flex flex-col justify-between shadow-soft"
                      >
                        <div className="space-y-3">
                          <div className="aspect-[4/5] bg-bg-light rounded-[8px] overflow-hidden">
                            <img
                              src={p.images[0]}
                              alt={p.name}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div>
                            <h4 className="text-xs font-semibold text-text-dark line-clamp-1">
                              {p.name}
                            </h4>
                            <span className="text-xs font-bold text-secondary font-body mt-0.5 block">
                              ${p.price}
                            </span>
                          </div>
                        </div>
                        <button
                          onClick={() => addToCart(p, 1, p.sizes[0])}
                          className="w-full mt-3 py-2 bg-bg-light hover:bg-accent-light text-[14px] uppercase font-bold tracking-wider rounded-[8px] border border-borders hover:border-text-dark transition-all cursor-pointer"
                        >
                          Add to Bag
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Right Column: Totals Sidebar */}
            <div className="lg:col-span-4 space-y-6">
              <div className="bg-card-white border border-border-light rounded-[16px] p-6 shadow-soft text-left space-y-6">
                <h2 className="text-base font-heading font-medium text-text-dark">
                  Order Summary
                </h2>

                {/* Coupon form */}
                {!coupon ? (
                  <form onSubmit={handleApplyCoupon} className="space-y-2">
                    <div className="relative">
                      <Tag className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-gray" />
                      <input
                        type="text"
                        placeholder="Promo code (e.g. GLOW20)"
                        value={couponCode}
                        onChange={(e) => setCouponCode(e.target.value)}
                        className="w-full pl-9 pr-3 py-2.5 text-xs border border-borders rounded-[8px] focus:outline-none focus:border-primary font-body uppercase"
                      />
                    </div>
                    {couponError && (
                      <p className="text-[14px] text-red-500 mt-1">
                        {couponError}
                      </p>
                    )}
                    <button
                      type="submit"
                      className="w-full py-2 bg-bg-light border border-borders rounded-[8px] hover:border-text-dark text-xs font-semibold transition-all cursor-pointer"
                    >
                      Apply Code
                    </button>
                  </form>
                ) : (
                  <div className="flex items-center justify-between p-3 bg-accent-light/35 border border-primary/20 rounded-[8px] text-xs">
                    <span className="text-secondary font-medium">
                      Code <strong className="uppercase">{coupon.code}</strong>{" "}
                      active
                    </span>
                    <button
                      onClick={removeCoupon}
                      className="text-muted-gray hover:text-red-500 font-semibold cursor-pointer"
                    >
                      Remove
                    </button>
                  </div>
                )}

                {couponSuccess && (
                  <p className="text-[14px] text-secondary mt-1">
                    {couponSuccess}
                  </p>
                )}

                {/* Calculation values */}
                <div className="space-y-3 pt-2 border-t border-border-light">
                  <div className="flex justify-between text-xs text-muted-gray">
                    <span>Cart Subtotal</span>
                    <span>${calculations.subtotal.toFixed(2)}</span>
                  </div>
                  {calculations.discount > 0 && (
                    <div className="flex justify-between text-xs text-[#7A3E30]">
                      <span>Discount ({coupon.code})</span>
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
                    <span>Sales Tax (8%)</span>
                    <span>${calculations.tax.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm font-semibold text-text-dark pt-3 border-t border-border-light">
                    <span>Estimated Total</span>
                    <span>${calculations.total.toFixed(2)}</span>
                  </div>
                </div>

                <div className="space-y-3">
                  <Button
                    variant="secondary"
                    size="lg"
                    onClick={() => navigate("/checkout")}
                    className="w-full font-semibold"
                  >
                    Checkout Securely
                  </Button>
                  <Link
                    to="/products"
                    className="flex items-center justify-center text-xs text-muted-gray hover:text-text-dark transition-colors font-medium"
                  >
                    <ArrowLeft className="w-3.5 h-3.5 mr-1" />
                    <span>Continue Shopping</span>
                  </Link>
                </div>
              </div>

              {/* Secure checkout badges */}
              <div className="bg-bg-light border border-border-light rounded-[12px] p-4 text-left space-y-3">
                <div className="flex items-center space-x-2 text-xs text-text-dark font-medium">
                  <Lock className="w-4 h-4 text-secondary" />
                  <span>100% Secure SSL Checkout</span>
                </div>
                <div className="flex items-center space-x-2 text-xs text-text-dark font-medium">
                  <RefreshCw className="w-4 h-4 text-secondary" />
                  <span>Free Returns within 30 Days</span>
                </div>
                <div className="flex items-center space-x-2 text-xs text-text-dark font-medium">
                  <ShieldCheck className="w-4 h-4 text-secondary" />
                  <span>Carbon Neutral Climate Delivery</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartPage;
