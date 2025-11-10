import { useState, useEffect } from 'react';
import { getProducts } from '../services/productService';
import ProductList from '../components/products/ProductList';
import ProductFilter from '../components/products/ProductFilter';
import LoadingSpinner from '../components/common/LoadingSpinner';
import { PRODUCTS_PER_PAGE } from '../utils/constants';
import './HomePage.css';

/**
 * HomePage Component
 * Main landing page displaying product catalog with filters
 */
const HomePage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({
    category: 'all',
    page: 1,
    limit: PRODUCTS_PER_PAGE,
    sort: 'createdAt',
    order: 'desc'
  });
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    totalProducts: 0
  });

  useEffect(() => {
    fetchProducts();
  }, [filters]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError(null);

      const queryParams = { ...filters };
      if (queryParams.category === 'all') {
        delete queryParams.category;
      }

      const response = await getProducts(queryParams);
      
      if (response.success) {
        setProducts(response.data.products);
        setPagination({
          currentPage: response.data.currentPage,
          totalPages: response.data.totalPages,
          totalProducts: response.data.totalProducts
        });
      }
    } catch (err) {
      setError(err.message || 'Failed to fetch products');
      console.error('Error fetching products:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
  };

  const handlePageChange = (newPage) => {
    setFilters({ ...filters, page: newPage });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (loading) {
    return <LoadingSpinner message="Loading products..." />;
  }

  if (error) {
    return (
      <div className="error-container">
        <p className="error-message">{error}</p>
        <button onClick={fetchProducts} className="retry-btn">
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="home-page">
      <div className="container">
        <header className="page-header">
          <h1 className="page-title">Shop Our Products</h1>
          <p className="page-subtitle">
            Discover amazing products at great prices
          </p>
        </header>

        <ProductFilter filters={filters} onFilterChange={handleFilterChange} />

        <div className="products-info">
          <p className="product-count">
            Showing {products.length} of {pagination.totalProducts} products
          </p>
        </div>

        <ProductList products={products} />

        {pagination.totalPages > 1 && (
          <div className="pagination">
            <button
              className="pagination-btn"
              onClick={() => handlePageChange(pagination.currentPage - 1)}
              disabled={pagination.currentPage === 1}
            >
              Previous
            </button>

            <div className="pagination-info">
              Page {pagination.currentPage} of {pagination.totalPages}
            </div>

            <button
              className="pagination-btn"
              onClick={() => handlePageChange(pagination.currentPage + 1)}
              disabled={pagination.currentPage === pagination.totalPages}
            >
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default HomePage;
