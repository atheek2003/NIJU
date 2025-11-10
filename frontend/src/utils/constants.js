/**
 * Application Constants
 * Centralized location for all constant values used throughout the app
 */

// Product categories
export const PRODUCT_CATEGORIES = [
  'Electronics',
  'Clothing',
  'Books',
  'Home & Kitchen',
  'Sports',
  'Toys',
  'Beauty',
  'Other'
];

// Pagination
export const PRODUCTS_PER_PAGE = 12;

// Sort options
export const SORT_OPTIONS = [
  { value: 'createdAt', label: 'Newest First', order: 'desc' },
  { value: 'createdAt', label: 'Oldest First', order: 'asc' },
  { value: 'price', label: 'Price: Low to High', order: 'asc' },
  { value: 'price', label: 'Price: High to Low', order: 'desc' },
  { value: 'name', label: 'Name: A to Z', order: 'asc' },
  { value: 'name', label: 'Name: Z to A', order: 'desc' },
  { value: 'rating', label: 'Highest Rated', order: 'desc' }
];

// API endpoints
export const API_ENDPOINTS = {
  PRODUCTS: '/products',
  CART: '/cart',
  HEALTH: '/health'
};

// Local storage keys
export const STORAGE_KEYS = {
  USER_ID: 'ecommerce_user_id',
  CART: 'ecommerce_cart'
};

// Messages
export const MESSAGES = {
  PRODUCT_ADDED: 'Product added to cart successfully',
  PRODUCT_REMOVED: 'Product removed from cart',
  CART_CLEARED: 'Cart cleared successfully',
  ERROR_GENERIC: 'Something went wrong. Please try again.',
  ERROR_NETWORK: 'Network error. Please check your connection.',
  LOADING: 'Loading...',
  NO_PRODUCTS: 'No products found',
  EMPTY_CART: 'Your cart is empty'
};

// Default user ID (In production, this would come from authentication)
export const DEFAULT_USER_ID = 'guest_user_001';
