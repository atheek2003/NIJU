const mongoose = require('mongoose');

/**
 * Product Schema Definition
 * Defines the structure and validation rules for product documents in MongoDB
 */
const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Product name is required'],
      trim: true,
      maxlength: [200, 'Product name cannot exceed 200 characters'],
      index: true
    },
    description: {
      type: String,
      required: [true, 'Product description is required'],
      maxlength: [2000, 'Description cannot exceed 2000 characters']
    },
    price: {
      type: Number,
      required: [true, 'Product price is required'],
      min: [0, 'Price cannot be negative'],
      set: (val) => Math.round(val * 100) / 100 // Round to 2 decimal places
    },
    category: {
      type: String,
      required: [true, 'Product category is required'],
      enum: {
        values: ['Electronics', 'Clothing', 'Books', 'Home & Kitchen', 'Sports', 'Toys', 'Beauty', 'Other'],
        message: '{VALUE} is not a valid category'
      },
      index: true
    },
    imageUrl: {
      type: String,
      default: 'https://via.placeholder.com/300x300?text=No+Image'
    },
    stock: {
      type: Number,
      required: true,
      min: [0, 'Stock cannot be negative'],
      default: 0
    },
    rating: {
      type: Number,
      min: [0, 'Rating cannot be less than 0'],
      max: [5, 'Rating cannot exceed 5'],
      default: 0,
      set: (val) => Math.round(val * 10) / 10 // Round to 1 decimal place
    },
    reviews: {
      type: Number,
      default: 0,
      min: 0
    }
  },
  {
    timestamps: true, // Automatically adds createdAt and updatedAt fields
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
  }
);

// Compound index for category-based price sorting
productSchema.index({ category: 1, price: 1 });

// Virtual field to check if product is in stock
productSchema.virtual('inStock').get(function () {
  return this.stock > 0;
});

// Instance method to check if product has sufficient stock
productSchema.methods.hasStock = function (quantity) {
  return this.stock >= quantity;
};

// Static method to find products by category
productSchema.statics.findByCategory = function (category) {
  return this.find({ category });
};

const Product = mongoose.model('Product', productSchema);

module.exports = Product;
