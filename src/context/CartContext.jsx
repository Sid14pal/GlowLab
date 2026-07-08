import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

export const CartProvider = ({ children }) => {
  // Load state from localStorage if available
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem('glow_cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });

  const [wishlist, setWishlist] = useState(() => {
    const savedWishlist = localStorage.getItem('glow_wishlist');
    return savedWishlist ? JSON.parse(savedWishlist) : [];
  });

  const [recentlyViewed, setRecentlyViewed] = useState(() => {
    const savedRecent = localStorage.getItem('glow_recently_viewed');
    return savedRecent ? JSON.parse(savedRecent) : [];
  });

  const [coupon, setCoupon] = useState(() => {
    const savedCoupon = localStorage.getItem('glow_coupon');
    return savedCoupon ? JSON.parse(savedCoupon) : null;
  });

  const [checkoutData, setCheckoutData] = useState(() => {
    const savedCheckout = localStorage.getItem('glow_checkout');
    return savedCheckout ? JSON.parse(savedCheckout) : {
      contact: { email: '', phone: '' },
      shipping: { firstName: '', lastName: '', address: '', apartment: '', city: '', state: '', zip: '', country: 'United States', shippingMethod: 'standard' },
      billingSameAsShipping: true,
      billing: { firstName: '', lastName: '', address: '', apartment: '', city: '', state: '', zip: '', country: 'United States' },
      payment: { cardholderName: '', cardNumber: '', cardExpiry: '', cardCvc: '' }
    };
  });

  const [lastPlacedOrder, setLastPlacedOrder] = useState(() => {
    const savedOrder = localStorage.getItem('glow_last_order');
    return savedOrder ? JSON.parse(savedOrder) : null;
  });

  // Sync state to localStorage
  useEffect(() => {
    localStorage.setItem('glow_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('glow_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem('glow_recently_viewed', JSON.stringify(recentlyViewed));
  }, [recentlyViewed]);

  useEffect(() => {
    if (coupon) {
      localStorage.setItem('glow_coupon', JSON.stringify(coupon));
    } else {
      localStorage.removeItem('glow_coupon');
    }
  }, [coupon]);

  useEffect(() => {
    localStorage.setItem('glow_checkout', JSON.stringify(checkoutData));
  }, [checkoutData]);

  useEffect(() => {
    if (lastPlacedOrder) {
      localStorage.setItem('glow_last_order', JSON.stringify(lastPlacedOrder));
    } else {
      localStorage.removeItem('glow_last_order');
    }
  }, [lastPlacedOrder]);

  // Cart operations
  const addToCart = (product, quantity = 1, size = '50ml') => {
    setCart((prevCart) => {
      const existingItemIndex = prevCart.findIndex(
        (item) => item.product.id === product.id && item.size === size
      );

      if (existingItemIndex > -1) {
        const newCart = [...prevCart];
        newCart[existingItemIndex].quantity += quantity;
        return newCart;
      } else {
        return [...prevCart, { product, quantity, size }];
      }
    });
  };

  const removeFromCart = (productId, size) => {
    setCart((prevCart) => prevCart.filter(
      (item) => !(item.product.id === productId && item.size === size)
    ));
  };

  const updateQuantity = (productId, size, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId, size);
      return;
    }
    setCart((prevCart) => prevCart.map((item) => 
      item.product.id === productId && item.size === size
        ? { ...item, quantity }
        : item
    ));
  };

  const clearCart = () => {
    setCart([]);
    setCoupon(null);
  };

  // Wishlist operations
  const toggleWishlist = (productId) => {
    setWishlist((prevWishlist) => {
      if (prevWishlist.includes(productId)) {
        return prevWishlist.filter((id) => id !== productId);
      } else {
        return [...prevWishlist, productId];
      }
    });
  };

  const isInWishlist = (productId) => {
    return wishlist.includes(productId);
  };

  // Recently viewed
  const addToRecentlyViewed = (product) => {
    setRecentlyViewed((prev) => {
      const filtered = prev.filter((p) => p.id !== product.id);
      return [product, ...filtered].slice(0, 4); // Keep last 4 items
    });
  };

  // Apply Coupon (mock validation)
  // GLOW20 gives 20% discount
  // FREESHIP gives free shipping regardless of order price
  // CLINICAL gives $10 flat off
  const applyCoupon = (code) => {
    const cleanCode = code.trim().toUpperCase();
    if (cleanCode === 'GLOW20') {
      setCoupon({ code: 'GLOW20', type: 'percentage', value: 20 });
      return { success: true, message: '20% discount applied!' };
    } else if (cleanCode === 'FREESHIP') {
      setCoupon({ code: 'FREESHIP', type: 'free_shipping', value: 100 });
      return { success: true, message: 'Free shipping applied!' };
    } else if (cleanCode === 'CLINICAL') {
      setCoupon({ code: 'CLINICAL', type: 'flat', value: 10 });
      return { success: true, message: '$10 off applied!' };
    }
    return { success: false, message: 'Invalid coupon code.' };
  };

  const removeCoupon = () => {
    setCoupon(null);
  };

  // Cart Calculations
  const getSubtotal = () => {
    return cart.reduce((total, item) => {
      const activePrice = item.product.discount > 0 
        ? item.product.price * (1 - item.product.discount / 100) 
        : item.product.price;
      return total + (activePrice * item.quantity);
    }, 0);
  };

  const getDiscountAmount = () => {
    const subtotal = getSubtotal();
    if (!coupon) return 0;
    if (coupon.type === 'percentage') {
      return subtotal * (coupon.value / 100);
    } else if (coupon.type === 'flat') {
      return Math.min(subtotal, coupon.value);
    }
    return 0;
  };

  const getShippingCost = () => {
    const subtotal = getSubtotal();
    const discount = getDiscountAmount();
    const finalSubtotal = subtotal - discount;
    if (finalSubtotal <= 0) return 0;
    
    // Free shipping if using FREESHIP coupon or if final subtotal is >= $50
    if (coupon?.type === 'free_shipping' || finalSubtotal >= 50) {
      return 0;
    }
    return 5.99; // Standard shipping fee
  };

  const getTax = () => {
    const subtotal = getSubtotal();
    const discount = getDiscountAmount();
    const taxableSubtotal = Math.max(0, subtotal - discount);
    return taxableSubtotal * 0.08; // 8% sales tax
  };

  const getTotal = () => {
    const subtotal = getSubtotal();
    const discount = getDiscountAmount();
    const shipping = getShippingCost();
    const tax = getTax();
    return Math.max(0, subtotal - discount + shipping + tax);
  };

  const getCartCount = () => {
    return cart.reduce((count, item) => count + item.quantity, 0);
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        wishlist,
        recentlyViewed,
        coupon,
        checkoutData,
        lastPlacedOrder,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        toggleWishlist,
        isInWishlist,
        addToRecentlyViewed,
        applyCoupon,
        removeCoupon,
        setCheckoutData,
        setLastPlacedOrder,
        calculations: {
          subtotal: getSubtotal(),
          discount: getDiscountAmount(),
          shipping: getShippingCost(),
          tax: getTax(),
          total: getTotal(),
          count: getCartCount(),
        }
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
