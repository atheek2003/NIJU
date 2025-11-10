import { createContext, useContext, useState, useEffect } from 'react';
import * as cartService from '../services/cartService';
import { DEFAULT_USER_ID, MESSAGES } from '../utils/constants';

/**
 * Cart Context
 * Provides cart state and operations throughout the application
 */
const CartContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within CartProvider');
  }
  return context;
};

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(null);
  const [cartItems, setCartItems] = useState([]);
  const [itemCount, setItemCount] = useState(0);
  const [totalPrice, setTotalPrice] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const userId = DEFAULT_USER_ID; // In production, get from auth

  // Fetch cart on mount
  useEffect(() => {
    fetchCart();
  }, []);

  // Fetch cart from API
  const fetchCart = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await cartService.getCart(userId);
      if (response.success) {
        setCart(response.data.cart);
        setCartItems(response.data.cart.items || []);
        setItemCount(response.data.itemCount || 0);
        setTotalPrice(response.data.totalPrice || 0);
      }
    } catch (err) {
      setError(err.message || MESSAGES.ERROR_GENERIC);
      console.error('Error fetching cart:', err);
    } finally {
      setLoading(false);
    }
  };

  // Add item to cart
  const addToCart = async (productId, quantity = 1) => {
    try {
      setError(null);
      const response = await cartService.addItemToCart(userId, productId, quantity);
      if (response.success) {
        setCart(response.data.cart);
        setCartItems(response.data.cart.items || []);
        setItemCount(response.data.itemCount || 0);
        setTotalPrice(response.data.cart.totalPrice || 0);
        return { success: true, message: MESSAGES.PRODUCT_ADDED };
      }
    } catch (err) {
      const errorMessage = err.message || MESSAGES.ERROR_GENERIC;
      setError(errorMessage);
      return { success: false, message: errorMessage };
    }
  };

  // Update item quantity
  const updateQuantity = async (productId, quantity) => {
    try {
      setError(null);
      const response = await cartService.updateCartItem(userId, productId, quantity);
      if (response.success) {
        setCart(response.data.cart);
        setCartItems(response.data.cart.items || []);
        setItemCount(response.data.itemCount || 0);
        setTotalPrice(response.data.cart.totalPrice || 0);
        return { success: true };
      }
    } catch (err) {
      const errorMessage = err.message || MESSAGES.ERROR_GENERIC;
      setError(errorMessage);
      return { success: false, message: errorMessage };
    }
  };

  // Remove item from cart
  const removeFromCart = async (productId) => {
    try {
      setError(null);
      const response = await cartService.removeCartItem(userId, productId);
      if (response.success) {
        setCart(response.data.cart);
        setCartItems(response.data.cart.items || []);
        setItemCount(response.data.itemCount || 0);
        setTotalPrice(response.data.cart.totalPrice || 0);
        return { success: true, message: MESSAGES.PRODUCT_REMOVED };
      }
    } catch (err) {
      const errorMessage = err.message || MESSAGES.ERROR_GENERIC;
      setError(errorMessage);
      return { success: false, message: errorMessage };
    }
  };

  // Clear entire cart
  const clearCart = async () => {
    try {
      setError(null);
      const response = await cartService.clearCart(userId);
      if (response.success) {
        setCart(null);
        setCartItems([]);
        setItemCount(0);
        setTotalPrice(0);
        return { success: true, message: MESSAGES.CART_CLEARED };
      }
    } catch (err) {
      const errorMessage = err.message || MESSAGES.ERROR_GENERIC;
      setError(errorMessage);
      return { success: false, message: errorMessage };
    }
  };

  const value = {
    cart,
    cartItems,
    itemCount,
    totalPrice,
    loading,
    error,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    refreshCart: fetchCart
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};
