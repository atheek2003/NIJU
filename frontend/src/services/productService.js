import api from './api';

/**
 * Product Service
 * Contains all API calls related to products
 */

/**
 * Fetch all products with optional filters
 * @param {Object} params - Query parameters (category, page, limit, sort, order)
 * @returns {Promise} - API response with products array
 */
export const getProducts = async (params = {}) => {
  try {
    const response = await api.get('/products', { params });
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};

/**
 * Fetch single product by ID
 * @param {string} productId - Product ID
 * @returns {Promise} - API response with product object
 */
export const getProductById = async (productId) => {
  try {
    const response = await api.get(`/products/${productId}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};

/**
 * Fetch products by category
 * @param {string} category - Category name
 * @returns {Promise} - API response with filtered products
 */
export const getProductsByCategory = async (category) => {
  try {
    const response = await api.get(`/products/category/${category}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};

/**
 * Create new product (Admin function)
 * @param {Object} productData - Product details
 * @returns {Promise} - API response with created product
 */
export const createProduct = async (productData) => {
  try {
    const response = await api.post('/products', productData);
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};

/**
 * Update existing product (Admin function)
 * @param {string} productId - Product ID
 * @param {Object} productData - Updated product details
 * @returns {Promise} - API response with updated product
 */
export const updateProduct = async (productId, productData) => {
  try {
    const response = await api.put(`/products/${productId}`, productData);
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};

/**
 * Delete product (Admin function)
 * @param {string} productId - Product ID
 * @returns {Promise} - API response
 */
export const deleteProduct = async (productId) => {
  try {
    const response = await api.delete(`/products/${productId}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};
