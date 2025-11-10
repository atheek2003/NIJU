import api from './api';

/**
 * Cart Service
 * Contains all API calls related to shopping cart operations
 */

/**
 * Get user's cart
 * @param {string} userId - User ID
 * @returns {Promise} - API response with cart data
 */
export const getCart = async (userId) => {
  try {
    const response = await api.get(`/cart/${userId}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};

/**
 * Add item to cart
 * @param {string} userId - User ID
 * @param {string} productId - Product ID
 * @param {number} quantity - Quantity to add
 * @returns {Promise} - API response with updated cart
 */
export const addItemToCart = async (userId, productId, quantity = 1) => {
  try {
    const response = await api.post(`/cart/${userId}/items`, {
      productId,
      quantity
    });
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};

/**
 * Update cart item quantity
 * @param {string} userId - User ID
 * @param {string} productId - Product ID
 * @param {number} quantity - New quantity
 * @returns {Promise} - API response with updated cart
 */
export const updateCartItem = async (userId, productId, quantity) => {
  try {
    const response = await api.put(`/cart/${userId}/items/${productId}`, {
      quantity
    });
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};

/**
 * Remove item from cart
 * @param {string} userId - User ID
 * @param {string} productId - Product ID
 * @returns {Promise} - API response with updated cart
 */
export const removeCartItem = async (userId, productId) => {
  try {
    const response = await api.delete(`/cart/${userId}/items/${productId}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};

/**
 * Clear entire cart
 * @param {string} userId - User ID
 * @returns {Promise} - API response
 */
export const clearCart = async (userId) => {
  try {
    const response = await api.delete(`/cart/${userId}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};
