import React from 'react';

export const Badge = ({ children, variant = 'primary', className = '' }) => {
  const baseStyle = "inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-semibold tracking-wider uppercase";
  
  const variants = {
    primary: "bg-accent-light text-secondary border border-primary/20",
    secondary: "bg-secondary text-card-white",
    outline: "bg-transparent text-text-dark border border-borders",
    sale: "bg-[#E6C2B9] text-[#7A3E30] border border-[#E6C2B9]/20" // Soft terracotta color for discounts
  };

  const selectedVariant = variants[variant] || variants.primary;

  return (
    <span className={`${baseStyle} ${selectedVariant} ${className}`}>
      {children}
    </span>
  );
};

export default Badge;
