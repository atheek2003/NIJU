import { useCart } from '../../context/CartContext';
import { formatCurrency } from '../../utils/formatCurrency';
import './CartSummary.css';

/**
 * CartSummary Component
 * Displays cart totals and checkout actions
 */
const CartSummary = () => {
  const { totalPrice, itemCount, clearCart } = useCart();

  const handleClearCart = async () => {
    if (window.confirm('Are you sure you want to clear your cart?')) {
      const result = await clearCart();
      if (result.success) {
        alert(result.message);
      } else {
        alert(result.message || 'Failed to clear cart');
      }
    }
  };

  const handleCheckout = () => {
    alert('Checkout functionality will be implemented in the next phase');
  };

  return (
    <div className="cart-summary">
      <h2 className="summary-title">Order Summary</h2>
      
      <div className="summary-row">
        <span className="summary-label">Items:</span>
        <span className="summary-value">{itemCount}</span>
      </div>

      <div className="summary-row">
        <span className="summary-label">Subtotal:</span>
        <span className="summary-value">{formatCurrency(totalPrice)}</span>
      </div>

      <div className="summary-row">
        <span className="summary-label">Shipping:</span>
        <span className="summary-value">Free</span>
      </div>

      <div className="summary-row">
        <span className="summary-label">Tax:</span>
        <span className="summary-value">{formatCurrency(totalPrice * 0.1)}</span>
      </div>

      <div className="summary-divider"></div>

      <div className="summary-row summary-total">
        <span className="summary-label">Total:</span>
        <span className="summary-value">{formatCurrency(totalPrice * 1.1)}</span>
      </div>

      <div className="summary-actions">
        <button className="checkout-btn" onClick={handleCheckout}>
          Proceed to Checkout
        </button>
        <button className="clear-cart-btn" onClick={handleClearCart}>
          Clear Cart
        </button>
      </div>
    </div>
  );
};

export default CartSummary;
