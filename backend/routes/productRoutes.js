const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');

/**
 * Product Routes
 * Defines all API endpoints for product operations
 */

// Get all products with filtering, sorting, and pagination
router.get('/', productController.getAllProducts);

// Get products by category
router.get('/category/:category', productController.getProductsByCategory);

// Get single product by ID
router.get('/:id', productController.getProductById);

// Create new product
router.post('/', productController.createProduct);

// Update product by ID
router.put('/:id', productController.updateProduct);

// Delete product by ID
router.delete('/:id', productController.deleteProduct);

module.exports = router;
