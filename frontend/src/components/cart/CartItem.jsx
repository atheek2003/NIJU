import { useCart } from '../../context/CartContext';
import { formatCurrency } from '../../utils/formatCurrency';
import './CartItem.css';

/**
 * CartItem Component
 * Displays individual cart item with quantity controls
 */
const CartItem = ({ item }) => {
  const { updateQuantity, removeFromCart } = useCart();

  const handleQuantityChange = async (newQuantity) => {
    if (newQuantity < 1) return;
    const result = await updateQuantity(item.productId, newQuantity);
    if (!result.success) {
      alert(result.message || 'Failed to update quantity');
    }
  };

  const handleRemove = async () => {
    if (window.confirm('Are you sure you want to remove this item?')) {
      const result = await removeFromCart(item.productId);
      if (result.success) {
        alert(result.message);
      } else {
        alert(result.message || 'Failed to remove item');
      }
    }
  };

  const subtotal = item.price * item.quantity;

  return (
    <div className="cart-item">
      <img src={item.imageUrl} alt={item.name} className="cart-item-image" />
      
      <div className="cart-item-details">
        <h3 className="cart-item-name">{item.name}</h3>
        <p className="cart-item-price">{formatCurrency(item.price)}</p>
      </div>

      <div className="cart-item-quantity">
        <button
          className="quantity-btn"
          onClick={() => handleQuantityChange(item.quantity - 1)}
          disabled={item.quantity <= 1}
        >
          -
        </button>
        <span className="quantity-value">{item.quantity}</span>
        <button
          className="quantity-btn"
          onClick={() => handleQuantityChange(item.quantity + 1)}
        >
          +
        </button>
      </div>

      <div className="cart-item-subtotal">
        <p className="subtotal-label">Subtotal:</p>
        <p className="subtotal-value">{formatCurrency(subtotal)}</p>
      </div>

      <button className="remove-btn" onClick={handleRemove} title="Remove item">
        🗑️
      </button>
    </div>
  );
};

export default CartItem;
