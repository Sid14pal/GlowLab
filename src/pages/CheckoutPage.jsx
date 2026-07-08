import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import {
  ShieldCheck,
  Lock,
  CreditCard,
  ChevronRight,
  Check,
} from "lucide-react";
import { useCart } from "../context/CartContext";
import Button from "../components/Button";

export const CheckoutPage = () => {
  const navigate = useNavigate();
  const {
    cart,
    calculations,
    checkoutData,
    setCheckoutData,
    setLastPlacedOrder,
    clearCart,
  } = useCart();

  // If cart is empty, redirect back to products

  // Track active checkout step (1: Info/Contact, 2: Shipping Method, 3: Payment/Billing)
  const [activeStep, setActiveStep] = useState(1);
  const [billingSameAsShipping, setBillingSameAsShipping] = useState(true);

  const {
    register,
    handleSubmit,
    formState: { errors },
    trigger,
  } = useForm({
    defaultValues: checkoutData,
  });

  const nextStep = async (step) => {
    let fieldsToValidate = [];
    if (step === 1) {
      fieldsToValidate = [
        "contact.email",
        "contact.phone",
        "shipping.firstName",
        "shipping.lastName",
        "shipping.address",
        "shipping.city",
        "shipping.state",
        "shipping.zip",
      ];
    } else if (step === 2) {
      fieldsToValidate = ["shipping.shippingMethod"];
    }

    const isValid = await trigger(fieldsToValidate);
    if (isValid) {
      setActiveStep(step + 1);
    }
  };

  const handleStepClick = (step) => {
    if (step < activeStep) {
      setActiveStep(step);
    }
  };

  const onSubmitForm = (data) => {
    // Save to context
    setCheckoutData(data);

    // Create a mock order structure
    const orderNumber = `GL-${Math.floor(100000 + Math.random() * 900000)}`;
    const mockOrder = {
      orderNumber,
      items: cart,
      calculations,
      shippingAddress: data.shipping,
      contact: data.contact,
      date: new Date().toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      }),
      deliveryDate: new Date(
        Date.now() + 4 * 24 * 60 * 60 * 1000,
      ).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      }),
    };

    setLastPlacedOrder(mockOrder);
    clearCart();
    navigate("/confirmation", {
      replace: true,
    });
  };

  return (
    <div className="pt-36 pb-24 font-body min-h-screen bg-bg-light">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Progress Tracker */}
        <div className="max-w-sm mx-auto mb-6 flex items-center justify-between gap-2 sm:gap-3 font-semibold text-[16px] sm:text-xs tracking-wider uppercase text-muted-gray">
          {[
            { label: "Information", step: 1 },
            { label: "Shipping", step: 2 },
            { label: "Payment", step: 3 },
          ].map((item, idx) => (
            <React.Fragment key={item.step}>
              <button
                type="button"
                onClick={() => handleStepClick(item.step)}
                disabled={item.step > activeStep}
                className={`flex items-center space-x-1.5 pb-1 transition-all cursor-pointer ${
                  activeStep === item.step
                    ? "text-secondary border-b-2 border-secondary font-bold"
                    : activeStep > item.step
                      ? "text-text-dark font-medium"
                      : "text-borders pointer-events-none"
                }`}
              >
                <span
                  className={`w-5 h-5 rounded-full flex items-center justify-center text-[14px] border ${
                    activeStep > item.step
                      ? "bg-secondary border-secondary text-card-white"
                      : activeStep === item.step
                        ? "border-secondary text-secondary"
                        : "border-borders text-borders"
                  }`}
                >
                  {activeStep > item.step ? (
                    <Check className="w-3 h-3" />
                  ) : (
                    item.step
                  )}
                </span>
                <span>{item.label}</span>
              </button>
              {idx < 2 && <ChevronRight className="w-3.5 h-3.5 text-borders" />}
            </React.Fragment>
          ))}
        </div>

        {/* Checkout Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 text-left items-start">
          {/* Left Side forms */}
          <form
            onSubmit={handleSubmit(onSubmitForm)}
            className="lg:col-span-7 space-y-4"
          >
            {/* Step 1: Info / Contact / Address */}
            {activeStep === 1 && (
              <div className="bg-card-white border border-border-light rounded-[16px] p-5 md:p-6 shadow-soft space-y-4 animate-fadeIn">
                <h2 className="text-lg font-heading font-medium text-text-dark border-b border-border-light pb-3">
                  Contact Information
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="flex flex-col">
                    <label className="text-[14px] font-semibold text-text-dark uppercase tracking-wider mb-1.5">
                      Email Address
                    </label>
                    <input
                      type="email"
                      placeholder="name@domain.com"
                      {...register("contact.email", {
                        required: "Email is required",
                        pattern: {
                          value: /^\S+@\S+$/i,
                          message: "Invalid email",
                        },
                      })}
                      className="border border-borders rounded-[8px] px-3.5 py-2.5 text-xs focus:outline-none focus:border-primary"
                    />
                    {errors.contact?.email && (
                      <span className="text-[14px] text-red-500 mt-1">
                        {errors.contact.email.message}
                      </span>
                    )}
                  </div>
                  <div className="flex flex-col">
                    <label className="text-[14px] font-semibold text-text-dark uppercase tracking-wider mb-1.5">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      placeholder="(555) 000-0000"
                      {...register("contact.phone", {
                        required: "Phone is required",
                      })}
                      className="border border-borders rounded-[8px] px-3.5 py-2.5 text-xs focus:outline-none focus:border-primary"
                    />
                    {errors.contact?.phone && (
                      <span className="text-[14px] text-red-500 mt-1">
                        {errors.contact.phone.message}
                      </span>
                    )}
                  </div>
                </div>

                <h2 className="text-lg font-heading font-medium text-text-dark border-b border-border-light pt-4 pb-3">
                  Shipping Address
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="flex flex-col">
                    <label className="text-[14px] font-semibold text-text-dark uppercase tracking-wider mb-1.5">
                      First Name
                    </label>
                    <input
                      placeholder="Jane"
                      {...register("shipping.firstName", {
                        required: "First name required",
                      })}
                      className="border border-borders rounded-[8px] px-3.5 py-2.5 text-xs focus:outline-none focus:border-primary"
                    />
                    {errors.shipping?.firstName && (
                      <span className="text-[14px] text-red-500 mt-1">
                        {errors.shipping.firstName.message}
                      </span>
                    )}
                  </div>
                  <div className="flex flex-col">
                    <label className="text-[14px] font-semibold text-text-dark uppercase tracking-wider mb-1.5">
                      Last Name
                    </label>
                    <input
                      placeholder="Doe"
                      {...register("shipping.lastName", {
                        required: "Last name required",
                      })}
                      className="border border-borders rounded-[8px] px-3.5 py-2.5 text-xs focus:outline-none focus:border-primary"
                    />
                    {errors.shipping?.lastName && (
                      <span className="text-[14px] text-red-500 mt-1">
                        {errors.shipping.lastName.message}
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex flex-col">
                  <label className="text-[14px] font-semibold text-text-dark uppercase tracking-wider mb-1.5">
                    Address
                  </label>
                  <input
                    placeholder="123 Clinical St"
                    {...register("shipping.address", {
                      required: "Address is required",
                    })}
                    className="border border-borders rounded-[8px] px-3.5 py-2.5 text-xs focus:outline-none focus:border-primary"
                  />
                  {errors.shipping?.address && (
                    <span className="text-[14px] text-red-500 mt-1">
                      {errors.shipping.address.message}
                    </span>
                  )}
                </div>

                <div className="flex flex-col">
                  <label className="text-[14px] font-semibold text-text-dark uppercase tracking-wider mb-1.5">
                    Apartment, suite, etc. (optional)
                  </label>
                  <input
                    placeholder="Apt 4B"
                    {...register("shipping.apartment")}
                    className="border border-borders rounded-[8px] px-3.5 py-2.5 text-xs focus:outline-none focus:border-primary"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="flex flex-col">
                    <label className="text-[14px] font-semibold text-text-dark uppercase tracking-wider mb-1.5">
                      City
                    </label>
                    <input
                      placeholder="Boston"
                      {...register("shipping.city", {
                        required: "City required",
                      })}
                      className="border border-borders rounded-[8px] px-3.5 py-2.5 text-xs focus:outline-none focus:border-primary"
                    />
                    {errors.shipping?.city && (
                      <span className="text-[14px] text-red-500 mt-1">
                        {errors.shipping.city.message}
                      </span>
                    )}
                  </div>
                  <div className="flex flex-col">
                    <label className="text-[14px] font-semibold text-text-dark uppercase tracking-wider mb-1.5">
                      State
                    </label>
                    <input
                      placeholder="MA"
                      {...register("shipping.state", {
                        required: "State required",
                      })}
                      className="border border-borders rounded-[8px] px-3.5 py-2.5 text-xs focus:outline-none focus:border-primary"
                    />
                    {errors.shipping?.state && (
                      <span className="text-[14px] text-red-500 mt-1">
                        {errors.shipping.state.message}
                      </span>
                    )}
                  </div>
                  <div className="flex flex-col">
                    <label className="text-[14px] font-semibold text-text-dark uppercase tracking-wider mb-1.5">
                      ZIP Code
                    </label>
                    <input
                      placeholder="02108"
                      {...register("shipping.zip", {
                        required: "ZIP code required",
                      })}
                      className="border border-borders rounded-[8px] px-3.5 py-2.5 text-xs focus:outline-none focus:border-primary"
                    />
                    {errors.shipping?.zip && (
                      <span className="text-[14px] text-red-500 mt-1">
                        {errors.shipping.zip.message}
                      </span>
                    )}
                  </div>
                </div>

                <Button
                  type="button"
                  variant="secondary"
                  size="md"
                  onClick={() => nextStep(1)}
                  className="w-full mt-4 font-semibold"
                >
                  Continue to Shipping
                </Button>
              </div>
            )}

            {/* Step 2: Shipping Methods */}
            {activeStep === 2 && (
              <div className="bg-card-white border border-border-light rounded-[16px] p-6 md:p-8 shadow-soft space-y-6 animate-fadeIn">
                <h2 className="text-lg font-heading font-medium text-text-dark border-b border-border-light pb-3">
                  Shipping Method
                </h2>
                <div className="space-y-3">
                  <label className="flex items-center justify-between p-4 border border-borders rounded-[12px] hover:border-primary cursor-pointer select-none">
                    <div className="flex items-center">
                      <input
                        type="radio"
                        value="standard"
                        defaultChecked
                        {...register("shipping.shippingMethod")}
                        className="w-4 h-4 text-primary focus:ring-primary mr-3 accent-primary"
                      />
                      <div className="text-xs">
                        <span className="font-semibold block text-text-dark">
                          Standard Delivery (3-5 business days)
                        </span>
                        <span className="text-muted-gray">
                          Reliable delivery straight to your door.
                        </span>
                      </div>
                    </div>
                    <span className="text-xs font-semibold text-secondary">
                      {calculations.shipping === 0
                        ? "FREE"
                        : `$${calculations.shipping.toFixed(2)}`}
                    </span>
                  </label>

                  <label className="flex items-center justify-between p-4 border border-borders rounded-[12px] hover:border-primary cursor-pointer select-none opacity-60">
                    <div className="flex items-center">
                      <input
                        type="radio"
                        value="express"
                        disabled
                        className="w-4 h-4 mr-3"
                      />
                      <div className="text-xs">
                        <span className="font-semibold block text-text-dark">
                          Express Courier (1-2 business days)
                        </span>
                        <span className="text-muted-gray">
                          Currently unavailable due to high demand.
                        </span>
                      </div>
                    </div>
                    <span className="text-xs font-semibold">$15.00</span>
                  </label>
                </div>

                <div className="flex gap-4">
                  <Button
                    type="button"
                    variant="outline"
                    size="md"
                    onClick={() => setActiveStep(1)}
                    className="flex-1"
                  >
                    Back
                  </Button>
                  <Button
                    type="button"
                    variant="secondary"
                    size="md"
                    onClick={() => nextStep(2)}
                    className="flex-1 font-semibold"
                  >
                    Continue to Payment
                  </Button>
                </div>
              </div>
            )}

            {/* Step 3: Payment / Billing */}
            {activeStep === 3 && (
              <div className="bg-card-white border border-border-light rounded-[16px] p-6 md:p-8 shadow-soft space-y-6 animate-fadeIn">
                <div className="flex justify-between items-center border-b border-border-light pb-3">
                  <h2 className="text-lg font-heading font-medium text-text-dark">
                    Payment Details
                  </h2>
                  <div className="flex items-center space-x-1 bg-bg-light border border-borders px-2 py-1 rounded-[6px]">
                    <Lock className="w-3.5 h-3.5 text-secondary" />
                    <span className="text-[14px] font-semibold text-muted-gray uppercase tracking-wider">
                      SSL Encrypted
                    </span>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex flex-col">
                    <label className="text-[14px] font-semibold text-text-dark uppercase tracking-wider mb-1.5">
                      Cardholder Name
                    </label>
                    <input
                      placeholder="JANE DOE"
                      {...register("payment.cardholderName", {
                        required: "Name on card required",
                      })}
                      className="border border-borders rounded-[8px] px-3.5 py-2.5 text-xs focus:outline-none focus:border-primary uppercase"
                    />
                    {errors.payment?.cardholderName && (
                      <span className="text-[14px] text-red-500 mt-1">
                        {errors.payment.cardholderName.message}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-col">
                    <label className="text-[14px] font-semibold text-text-dark uppercase tracking-wider mb-1.5">
                      Credit Card Number
                    </label>
                    <div className="relative">
                      <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-muted-gray" />
                      <input
                        placeholder="4111 2222 3333 4444"
                        {...register("payment.cardNumber", {
                          required: "Card number required",
                          pattern: {
                            value: /^[0-9\s]{13,19}$/,
                            message: "Invalid card format",
                          },
                        })}
                        className="w-full pl-10 pr-3.5 py-2.5 border border-borders rounded-[8px] text-xs focus:outline-none focus:border-primary font-body"
                      />
                    </div>
                    {errors.payment?.cardNumber && (
                      <span className="text-[14px] text-red-500 mt-1">
                        {errors.payment.cardNumber.message}
                      </span>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex flex-col">
                      <label className="text-[14px] font-semibold text-text-dark uppercase tracking-wider mb-1.5">
                        Expiry Date
                      </label>
                      <input
                        placeholder="MM/YY"
                        {...register("payment.cardExpiry", {
                          required: "Expiry required",
                          pattern: {
                            value: /^(0[1-9]|1[0-2])\/?([0-9]{4}|[0-9]{2})$/,
                            message: "Use MM/YY",
                          },
                        })}
                        className="border border-borders rounded-[8px] px-3.5 py-2.5 text-xs focus:outline-none focus:border-primary font-body"
                      />
                      {errors.payment?.cardExpiry && (
                        <span className="text-[14px] text-red-500 mt-1">
                          {errors.payment.cardExpiry.message}
                        </span>
                      )}
                    </div>
                    <div className="flex flex-col">
                      <label className="text-[14px] font-semibold text-text-dark uppercase tracking-wider mb-1.5">
                        Security Code (CVC)
                      </label>
                      <input
                        placeholder="123"
                        type="password"
                        maxLength="4"
                        {...register("payment.cardCvc", {
                          required: "CVC required",
                          pattern: {
                            value: /^[0-9]{3,4}$/,
                            message: "3-4 digits",
                          },
                        })}
                        className="border border-borders rounded-[8px] px-3.5 py-2.5 text-xs focus:outline-none focus:border-primary font-body"
                      />
                      {errors.payment?.cardCvc && (
                        <span className="text-[14px] text-red-500 mt-1">
                          {errors.payment.cardCvc.message}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Billing Address Toggle */}
                <div className="pt-4 border-t border-border-light space-y-4">
                  <h3 className="text-xs font-semibold text-text-dark uppercase tracking-wider">
                    Billing Address
                  </h3>
                  <label className="flex items-center text-xs text-muted-gray hover:text-text-dark cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={billingSameAsShipping}
                      onChange={() =>
                        setBillingSameAsShipping(!billingSameAsShipping)
                      }
                      className="w-4 h-4 rounded-[4px] border-borders text-primary focus:ring-primary mr-3 accent-primary"
                    />
                    <span>Billing address is same as shipping address</span>
                  </label>
                </div>

                <div className="flex gap-4 pt-4">
                  <Button
                    type="button"
                    variant="outline"
                    size="md"
                    onClick={() => setActiveStep(2)}
                    className="flex-1"
                  >
                    Back
                  </Button>
                  <Button
                    type="submit"
                    variant="secondary"
                    size="md"
                    className="flex-1 font-semibold"
                  >
                    Place Order (${calculations.total.toFixed(2)})
                  </Button>
                </div>
              </div>
            )}
          </form>

          {/* Right Side: Order summary breakdown */}
          <div className="lg:col-span-5 bg-card-white border border-border-light rounded-[16px] p-6 shadow-soft space-y-6">
            <h2 className="text-base font-heading font-medium text-text-dark border-b border-border-light pb-3">
              Order Review
            </h2>

            {/* Scrollable list of items */}
            <div className="divide-y divide-border-light max-h-[220px] overflow-y-auto pr-2">
              {cart.map((item) => {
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
                        <h4 className="font-semibold text-text-dark line-clamp-1 text-[15px]">
                          {item.product.name}
                        </h4>
                        <span className="text-[13px] text-muted-gray">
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

            {/* Calculations */}
            <div className="space-y-2.5 pt-4 border-t border-border-light text-xs">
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
                <span>Total</span>
                <span>${calculations.total.toFixed(2)}</span>
              </div>
            </div>

            {/* Trust badges footer */}
            <div className="pt-4 border-t border-border-light space-y-3">
              <div className="flex items-center text-[14px] font-semibold text-muted-gray uppercase tracking-wider space-x-2">
                <ShieldCheck className="w-4 h-4 text-primary" />
                <span>SSL Encrypted Payment Guarantee</span>
              </div>
              <div className="text-[14px] text-muted-gray leading-relaxed">
                By clicking "Place Order" you authorize this merchant to process
                payment of the selected amount. Deliveries are backed by carbon
                offset logistics.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
