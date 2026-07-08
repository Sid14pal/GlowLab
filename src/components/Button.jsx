import React from 'react';
import { Loader2 } from 'lucide-react';

export const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  className = '',
  iconLeft,
  iconRight,
  ...props
}) => {
  const baseStyle = "inline-flex items-center justify-center font-medium transition-all duration-300 ease-out focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 active:scale-95 disabled:opacity-50 disabled:pointer-events-none disabled:active:scale-100 cursor-pointer";
  
  // Custom button radius (12px border radius -> rounded-[12px])
  const radiusStyle = "rounded-[12px]";

  const variants = {
    primary: "bg-primary text-text-dark hover:bg-opacity-95 shadow-soft hover:shadow-medium border border-transparent",
    secondary: "bg-secondary text-card-white hover:bg-opacity-95 shadow-soft hover:shadow-medium border border-transparent",
    outline: "bg-transparent text-text-dark border border-borders hover:bg-bg-light hover:border-text-dark",
    accent: "bg-accent-light text-text-dark hover:bg-opacity-90 shadow-soft border border-transparent",
    text: "bg-transparent text-text-dark hover:underline p-0 active:scale-100"
  };

  const sizes = {
    sm: "px-4 py-2 text-xs",
    md: "px-6 py-3 text-sm",
    lg: "px-8 py-4 text-base"
  };

  const selectedVariant = variants[variant] || variants.primary;
  const selectedSize = sizes[size] || sizes.md;

  return (
    <button
      disabled={disabled || loading}
      className={`${baseStyle} ${radiusStyle} ${selectedVariant} ${selectedSize} ${className}`}
      {...props}
    >
      {loading && <Loader2 className="w-4 h-4 mr-2 animate-spin text-current" />}
      {!loading && iconLeft && <span className="mr-2 inline-flex">{iconLeft}</span>}
      <span>{children}</span>
      {!loading && iconRight && <span className="ml-2 inline-flex">{iconRight}</span>}
    </button>
  );
};

export default Button;
