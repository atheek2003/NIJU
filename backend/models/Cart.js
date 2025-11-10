const mongoose = require('mongoose');

/**
 * Cart Schema Definition
 * Defines the structure for shopping cart documents
 * Each user has one cart containing multiple items
 */
const cartSchema = new mongoose.Schema(
  {
    userId: {
      type: String,
      required: [true, 'User ID is required'],
      unique: true,
      index: true
    },
    items: [
      {
        productId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'Product',
          required: true,
          index: true
        },
        name: {
          type: String,
          required: true
        },
        price: {
          type: Number,
          required: true,
          min: 0
        },
        quantity: {
          type: Number,
          required: true,
          min: [1, 'Quantity must be at least 1'],
          default: 1
        },
        imageUrl: {
          type: String
        }
      }
    ],
    totalPrice: {
      type: Number,
      default: 0,
      min: 0
    }
  },
  {
    timestamps: true
  }
);

// Method to calculate total price from items
cartSchema.methods.calculateTotal = function () {
  this.totalPrice = this.items.reduce((total, item) => {
    return total + (item.price * item.quantity);
  }, 0);
  return Math.round(this.totalPrice * 100) / 100; // Round to 2 decimal places
};

// Method to get total item count
cartSchema.methods.getItemCount = function () {
  return this.items.reduce((count, item) => count + item.quantity, 0);
};

// Method to find item by product ID
cartSchema.methods.findItem = function (productId) {
  return this.items.find(item => item.productId.toString() === productId.toString());
};

// Method to add or update item in cart
cartSchema.methods.addItem = function (product, quantity) {
  const existingItem = this.findItem(product._id);
  
  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    this.items.push({
      productId: product._id,
      name: product.name,
      price: product.price,
      quantity: quantity,
      imageUrl: product.imageUrl
    });
  }
  
  this.calculateTotal();
};

// Method to remove item from cart
cartSchema.methods.removeItem = function (productId) {
  this.items = this.items.filter(item => item.productId.toString() !== productId.toString());
  this.calculateTotal();
};

// Method to update item quantity
cartSchema.methods.updateItemQuantity = function (productId, quantity) {
  const item = this.findItem(productId);
  if (item) {
    item.quantity = quantity;
    this.calculateTotal();
    return true;
  }
  return false;
};

// Method to clear all items from cart
cartSchema.methods.clearCart = function () {
  this.items = [];
  this.totalPrice = 0;
};

// Pre-save middleware to always recalculate total before saving
cartSchema.pre('save', function (next) {
  this.calculateTotal();
  next();
});

const Cart = mongoose.model('Cart', cartSchema);

module.exports = Cart;
