import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { Check, Mail } from "lucide-react";
import Button from "./Button";

export const Newsletter = ({
  title = "Unlock Clinically Proven Glow",
  subtitle = "Subscribe to receive skin health guides, early product releases, and 15% off your first clinical order.",
  className = "",
}) => {
  const [isSubscribed, setIsSubscribed] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();

  const onSubmit = (data) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        setIsSubscribed(true);
        resolve();
      }, 1200);
    });
  };

  return (
    <div
      className={`w-full bg-[#E5EAE3] border border-primary/10 rounded-[20px] p-8 md:p-12 text-center font-body shadow-soft relative overflow-hidden ${className}`}
    >
      {/* Organic Background Shape blur */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-accent-light/40 rounded-full blur-3xl -z-10 translate-x-20 -translate-y-20 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/20 rounded-full blur-3xl -z-10 -translate-x-20 translate-y-20 pointer-events-none" />

      <div className="max-w-2xl mx-auto space-y-5">
        <span className="text-[14px] text-secondary font-bold tracking-widest uppercase">
          Newsletter Subscription
        </span>
        <h2 className="text-2xl md:text-3xl font-heading text-text-dark font-medium leading-tight">
          {title}
        </h2>
        <p className="text-xs md:text-sm text-muted-gray leading-relaxed max-w-lg mx-auto">
          {subtitle}
        </p>

        {!isSubscribed ? (
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="mt-8 flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
          >
            <div className="flex-1 relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-gray" />
              <input
                type="email"
                placeholder="Enter your email address"
                aria-label="Email address"
                aria-invalid={errors.email ? "true" : "false"}
                {...register("email", {
                  required: "Email address is required",
                  pattern: {
                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                    message: "Please enter a valid email address",
                  },
                })}
                className={`w-full pl-11 pr-4 py-3.5 text-xs bg-card-white border rounded-[12px] focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent font-body ${
                  errors.email
                    ? "border-red-500"
                    : "border-borders focus:border-primary"
                }`}
              />
              {errors.email && (
                <span className="text-[10px] text-red-500 mt-1 block text-left absolute -bottom-5 left-1">
                  {errors.email.message}
                </span>
              )}
            </div>
            <Button
              type="submit"
              variant="secondary"
              size="md"
              loading={isSubmitting}
              className="sm:w-auto w-full text-xs font-semibold cursor-pointer"
            >
              Subscribe
            </Button>
          </form>
        ) : (
          <div className="mt-8 inline-flex items-center space-x-2 bg-secondary/10 border border-secondary/20 text-secondary px-6 py-3.5 rounded-[12px] text-xs font-medium max-w-md mx-auto animate-fadeIn">
            <Check className="w-4 h-4" />
            <span>Thank you! Check your inbox for your 15% discount code.</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default Newsletter;
