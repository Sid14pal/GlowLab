import React from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  CheckCircle2,
  ArrowRight,
  Mail,
  Phone,
  MapPin,
  Truck,
  AlertTriangle,
} from "lucide-react";
import { useCart } from "../context/CartContext";
import productsData from "../data/products.json";
import Timeline from "../components/Timeline";
import Button from "../components/Button";

export const ConfirmationPage = () => {
  const navigate = useNavigate();
  const { lastPlacedOrder } = useCart();

  // If no order in memory, redirect back to products
  if (!lastPlacedOrder) {
    return (
      <div className="pt-40 pb-20 text-center font-body">
        <AlertTriangle className="w-12 h-12 text-secondary mx-auto mb-4" />
        <h2 className="text-xl font-heading font-medium">No Order Found</h2>
        <p className="text-xs text-muted-gray mt-2">
          You haven't placed an order during this session yet.
        </p>
        <Link
          to="/products"
          className="mt-4 inline-block text-secondary underline"
        >
          Go to Shop
        </Link>
      </div>
    );
  }

  const {
    orderNumber,
    items,
    calculations,
    shippingAddress,
    contact,
    date,
    deliveryDate,
  } = lastPlacedOrder;

  const trackingSteps = [
    {
      title: "Order Confirmed",
      description:
        "Your clinical skincare order has been logged and queued for extraction.",
      date,
    },
    {
      title: "Formulating & Packaging",
      description:
        "Our laboratory is batching your fresh ingredients and wrapping them securely.",
      date: "Pending Dispatch",
    },
    {
      title: "In Transit",
      description:
        "Courier scanning and carbon-neutral transit coordinates will show here.",
      date: "",
    },
    {
      title: "Delivered",
      description:
        "Delivery package will be placed on your doorstep with SMS alert.",
      date: "",
    },
  ];

  // Up-sells: recommend 3 random best sellers not included in this purchase
  const purchasedIds = items.map((item) => item.product.id);
  const recommendations = productsData
    .filter((p) => !purchasedIds.includes(p.id))
    .slice(0, 3);

  return (
    <div className="pt-36 pb-24 font-body min-h-screen bg-bg-light">
      <div className="max-w-5xl mx-auto px-4 md:px-8">
        {/* Top Success Banner */}
        <div className="text-center space-y-4 mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-secondary/10 text-secondary rounded-full animate-bounce">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          <h1 className="text-3xl font-heading text-text-dark font-semibold">
            Thank You For Your Order
          </h1>
          <p className="text-sm text-muted-gray max-w-md mx-auto leading-relaxed">
            We have confirmed receipt of order{" "}
            <strong className="text-text-dark font-semibold">
              #{orderNumber}
            </strong>
            . A copy of your details has been dispatched to {contact.email}.
          </p>
        </div>

        {/* Primary Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 text-left items-start">
          {/* Left Column: Details & Timeline */}
          <div className="lg:col-span-7 space-y-6">
            {/* Timeline Progress */}
            <div className="bg-card-white border border-border-light rounded-[16px] p-6 md:p-8 shadow-soft">
              <h2 className="text-base font-heading font-medium text-text-dark border-b border-border-light pb-4 mb-6 flex items-center space-x-2">
                <Truck className="w-5 h-5 text-secondary" />
                <span class="text-lg">Delivery Status Timeline</span>
              </h2>
              <span className="text-xl">
                <Timeline steps={trackingSteps} activeStep={1} />
              </span>
            </div>

            {/* Address & Contacts summaries */}
            <div className="bg-card-white border border-border-light rounded-[16px] p-6 md:p-8 shadow-soft grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-3">
                <h3 className="text-xs font-semibold text-text-dark uppercase tracking-wider flex items-center">
                  <MapPin className="w-4 h-4 text-secondary mr-2" />
                  <span className="text-sm">Delivery Address</span>
                </h3>
                <p className="text-xs text-muted-gray leading-relaxed font-body">
                  <strong className="text-text-dark block font-semibold">
                    {shippingAddress.firstName} {shippingAddress.lastName}
                  </strong>
                  {shippingAddress.address} <br />
                  {shippingAddress.apartment &&
                    `${shippingAddress.apartment}, `}
                  {shippingAddress.city}, {shippingAddress.state}{" "}
                  {shippingAddress.zip} <br />
                  {shippingAddress.country}
                </p>
              </div>

              <div className="space-y-3">
                <h3 className="text-xs font-semibold text-text-dark uppercase tracking-wider flex items-center">
                  <Mail className="w-4 h-4 text-secondary mr-2" />
                  <span className="text-sm">Contact Logistics</span>
                </h3>
                <p className="text-xs text-muted-gray leading-relaxed font-body">
                  <span className="block">Email: {contact.email}</span>
                  <span className="block">Phone: {contact.phone}</span>
                  <span className="block mt-2">
                    Est. Delivery:{" "}
                    <strong className="text-secondary font-semibold">
                      {deliveryDate}
                    </strong>
                  </span>
                </p>
              </div>
            </div>

            {/* Return details alert */}
            <div className="bg-[#E5EAE3] border border-primary/20 p-4 rounded-[12px] text-xs text-text-dark leading-relaxed flex items-start space-x-2">
              <CheckCircle2 className="w-4 h-4 text-secondary flex-shrink-0 mt-0.5" />
              <div>
                <strong>30-Day Hassle Free Returns:</strong> If these
                formulations do not align with your skin profile, simply return
                the bottle for a complete refund. Contact care@glowlab.com.
              </div>
            </div>
          </div>

          {/* Right Column: Ordered Items List */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-card-white border border-border-light rounded-[16px] p-6 shadow-soft space-y-6">
              <h2 className="text-base font-heading font-medium text-text-dark border-b border-border-light pb-3 text-lg">
                Items Summary
              </h2>

              {/* Ordered Items List */}
              <div className="divide-y divide-border-light max-h-[220px] overflow-y-auto pr-2">
                {items.map((item) => {
                  const discountPrice =
                    item.product.discount > 0
                      ? item.product.price * (1 - item.product.discount / 100)
                      : item.product.price;
                  return (
                    <div
                      key={`${item.product.id}-${item.size}`}
                      className="py-3 flex justify-between items-center text-xs"
                    >
                      <div className="flex items-center space-x-3">
                        <img
                          src={item.product.images[0]}
                          alt=""
                          className="w-10 h-12 object-cover rounded-[6px] border border-border-light bg-bg-light"
                        />
                        <div>
                          <h4 className="font-semibold text-text-dark line-clamp-1">
                            {item.product.name}
                          </h4>
                          <span className="text-[14px] text-muted-gray">
                            Size: {item.size} • Qty: {item.quantity}
                          </span>
                        </div>
                      </div>
                      <span className="font-semibold text-text-dark">
                        ${(discountPrice * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Final Math summary */}
              <div className="space-y-2 pt-4 border-t border-border-light text-xs">
                <div className="flex justify-between text-muted-gray">
                  <span>Subtotal</span>
                  <span>${calculations.subtotal.toFixed(2)}</span>
                </div>
                {calculations.discount > 0 && (
                  <div className="flex justify-between text-[#7A3E30]">
                    <span>Discount</span>
                    <span>-${calculations.discount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between text-muted-gray">
                  <span>Shipping</span>
                  <span>
                    {calculations.shipping === 0
                      ? "FREE"
                      : `$${calculations.shipping.toFixed(2)}`}
                  </span>
                </div>
                <div className="flex justify-between text-muted-gray">
                  <span>Taxes (8%)</span>
                  <span>${calculations.tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm font-semibold text-text-dark pt-3 border-t border-border-light">
                  <span>Charged Total</span>
                  <span>${calculations.total.toFixed(2)}</span>
                </div>
              </div>

              <div className="pt-2">
                <Link to="/products" className="block w-full">
                  <Button
                    variant="secondary"
                    size="md"
                    className="w-full font-semibold"
                  >
                    Continue Shopping
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConfirmationPage;
