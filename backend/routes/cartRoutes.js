const express = require('express');
const router = express.Router();
const cartController = require('../controllers/cartController');

/**
 * Cart Routes
 * Defines all API endpoints for shopping cart operations
 */

// Get user's cart
router.get('/:userId', cartController.getCart);

// Add item to cart
router.post('/:userId/items', cartController.addItemToCart);

// Update cart item quantity
router.put('/:userId/items/:productId', cartController.updateCartItem);

// Remove item from cart
router.delete('/:userId/items/:productId', cartController.removeCartItem);

// Clear entire cart
router.delete('/:userId', cartController.clearCart);

module.exports = router;
