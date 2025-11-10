import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { formatCurrency } from '../../utils/formatCurrency';
import './ProductCard.css';

/**
 * ProductCard Component
 * Displays individual product information with add to cart functionality
 */
const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  const handleAddToCart = async (e) => {
    e.preventDefault();
    const result = await addToCart(product._id, 1);
    if (result.success) {
      alert(result.message);
    } else {
      alert(result.message || 'Failed to add product to cart');
    }
  };

  return (
    <div className="product-card">
      <Link to={`/product/${product._id}`} className="product-link">
        <div className="product-image-container">
          <img
            src={product.imageUrl}
            alt={product.name}
            className="product-image"
            loading="lazy"
          />
          {product.stock === 0 && (
            <div className="out-of-stock-badge">Out of Stock</div>
          )}
        </div>
        <div className="product-info">
          <h3 className="product-name">{product.name}</h3>
          <p className="product-category">{product.category}</p>
          <div className="product-rating">
            <span className="stars">{'⭐'.repeat(Math.round(product.rating || 0))}</span>
            <span className="rating-value">
              {product.rating ? product.rating.toFixed(1) : '0.0'}
            </span>
            <span className="review-count">({product.reviews || 0})</span>
          </div>
          <div className="product-footer">
            <span className="product-price">{formatCurrency(product.price)}</span>
            {product.stock > 0 && product.stock <= 10 && (
              <span className="low-stock">Only {product.stock} left</span>
            )}
          </div>
        </div>
      </Link>
      <button
        className="add-to-cart-btn"
        onClick={handleAddToCart}
        disabled={product.stock === 0}
      >
        {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
      </button>
    </div>
  );
};

export default ProductCard;
