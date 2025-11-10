import { PRODUCT_CATEGORIES, SORT_OPTIONS } from '../../utils/constants';
import './ProductFilter.css';

/**
 * ProductFilter Component
 * Provides filtering and sorting controls for products
 */
const ProductFilter = ({ filters, onFilterChange }) => {
  const handleCategoryChange = (e) => {
    onFilterChange({ ...filters, category: e.target.value, page: 1 });
  };

  const handleSortChange = (e) => {
    const selectedOption = SORT_OPTIONS.find(opt => 
      `${opt.value}-${opt.order}` === e.target.value
    );
    if (selectedOption) {
      onFilterChange({
        ...filters,
        sort: selectedOption.value,
        order: selectedOption.order,
        page: 1
      });
    }
  };

  return (
    <div className="product-filter">
      <div className="filter-group">
        <label htmlFor="category-select" className="filter-label">
          Category:
        </label>
        <select
          id="category-select"
          value={filters.category || 'all'}
          onChange={handleCategoryChange}
          className="filter-select"
        >
          <option value="all">All Categories</option>
          {PRODUCT_CATEGORIES.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <label htmlFor="sort-select" className="filter-label">
          Sort By:
        </label>
        <select
          id="sort-select"
          value={`${filters.sort || 'createdAt'}-${filters.order || 'desc'}`}
          onChange={handleSortChange}
          className="filter-select"
        >
          {SORT_OPTIONS.map((option) => (
            <option key={`${option.value}-${option.order}`} value={`${option.value}-${option.order}`}>
              {option.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};

export default ProductFilter;
