import ProductCard from './ProductCard';
import './ProductList.css';

/**
 * ProductList Component
 * Renders a grid of product cards
 */
const ProductList = ({ products }) => {
  if (!products || products.length === 0) {
    return (
      <div className="no-products">
        <p>No products found</p>
      </div>
    );
  }

  return (
    <div className="product-list">
      {products.map((product) => (
        <ProductCard key={product._id} product={product} />
      ))}
    </div>
  );
};

export default ProductList;
