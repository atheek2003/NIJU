import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import CartItem from '../components/cart/CartItem';
import CartSummary from '../components/cart/CartSummary';
import LoadingSpinner from '../components/common/LoadingSpinner';
import './CartPage.css';

/**
 * CartPage Component
 * Displays shopping cart with items and checkout summary
 */
const CartPage = () => {
  const { cartItems, loading, itemCount } = useCart();

  if (loading) {
    return <LoadingSpinner message="Loading cart..." />;
  }

  if (itemCount === 0) {
    return (
      <div className="empty-cart">
        <div className="empty-cart-icon">🛒</div>
        <h2 className="empty-cart-title">Your cart is empty</h2>
        <p className="empty-cart-text">
          Looks like you haven't added anything to your cart yet.
        </p>
        <Link to="/" className="continue-shopping-btn">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="container">
        <h1 className="cart-title">Shopping Cart ({itemCount} items)</h1>

        <div className="cart-content">
          <div className="cart-items-section">
            {cartItems.map((item) => (
              <CartItem key={item.productId} item={item} />
            ))}
            <div className="continue-shopping-link-container">
              <Link to="/" className="continue-shopping-link">
                ← Continue Shopping
              </Link>
            </div>
          </div>

          <div className="cart-summary-section">
            <CartSummary />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
