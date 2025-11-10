import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getProductById } from '../services/productService';
import { useCart } from '../context/CartContext';
import { formatCurrency } from '../utils/formatCurrency';
import LoadingSpinner from '../components/common/LoadingSpinner';
import './ProductDetailsPage.css';

/**
 * ProductDetailsPage Component
 * Displays detailed information about a specific product
 */
const ProductDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await getProductById(id);
      
      if (response.success) {
        setProduct(response.data);
      }
    } catch (err) {
      setError(err.message || 'Failed to fetch product details');
      console.error('Error fetching product:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = async () => {
    const result = await addToCart(product._id, quantity);
    if (result.success) {
      alert(result.message);
    } else {
      alert(result.message || 'Failed to add product to cart');
    }
  };

  const handleQuantityChange = (delta) => {
    const newQuantity = quantity + delta;
    if (newQuantity >= 1 && newQuantity <= (product?.stock || 0)) {
      setQuantity(newQuantity);
    }
  };

  if (loading) {
    return <LoadingSpinner message="Loading product details..." />;
  }

  if (error) {
    return (
      <div className="error-container">
        <p className="error-message">{error}</p>
        <button onClick={() => navigate('/')} className="back-btn">
          Back to Products
        </button>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="error-container">
        <p className="error-message">Product not found</p>
        <button onClick={() => navigate('/')} className="back-btn">
          Back to Products
        </button>
      </div>
    );
  }

  return (
    <div className="product-details-page">
      <div className="container">
        <button onClick={() => navigate('/')} className="back-link">
          ← Back to Products
        </button>

        <div className="product-details">
          <div className="product-image-section">
            <img
              src={product.imageUrl}
              alt={product.name}
              className="product-detail-image"
            />
          </div>

          <div className="product-info-section">
            <div className="product-category-badge">{product.category}</div>
            <h1 className="product-detail-name">{product.name}</h1>

            <div className="product-rating-section">
              <span className="rating-stars">
                {'⭐'.repeat(Math.round(product.rating || 0))}
              </span>
              <span className="rating-text">
                {product.rating ? product.rating.toFixed(1) : '0.0'} out of 5
              </span>
              <span className="review-text">({product.reviews || 0} reviews)</span>
            </div>

            <div className="product-price-section">
              <span className="product-detail-price">
                {formatCurrency(product.price)}
              </span>
            </div>

            <div className="product-description">
              <h2 className="section-title">Description</h2>
              <p className="description-text">{product.description}</p>
            </div>

            <div className="product-stock">
              {product.stock > 0 ? (
                <span className="in-stock">
                  In Stock ({product.stock} available)
                </span>
              ) : (
                <span className="out-of-stock">Out of Stock</span>
              )}
            </div>

            {product.stock > 0 && (
              <div className="product-actions">
                <div className="quantity-selector">
                  <label className="quantity-label">Quantity:</label>
                  <div className="quantity-controls">
                    <button
                      className="quantity-btn-detail"
                      onClick={() => handleQuantityChange(-1)}
                      disabled={quantity <= 1}
                    >
                      -
                    </button>
                    <span className="quantity-display">{quantity}</span>
                    <button
                      className="quantity-btn-detail"
                      onClick={() => handleQuantityChange(1)}
                      disabled={quantity >= product.stock}
                    >
                      +
                    </button>
                  </div>
                </div>

                <button className="add-to-cart-btn-detail" onClick={handleAddToCart}>
                  Add to Cart
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailsPage;
