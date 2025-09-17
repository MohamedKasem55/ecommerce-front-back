import React, { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { productsAPI } from '../services/api';
import ProductCard from '../components/ProductCard';
import FilterSidebar from '../components/FilterSidebar';
import './Products.css';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [totalPages, setTotalPages] = useState(1);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalProducts, setTotalProducts] = useState(0);
  const [searchParams, setSearchParams] = useSearchParams();
  const [showFilters, setShowFilters] = useState(false);

  // Parse filters from URL params
  const getFiltersFromParams = useCallback(() => {
    const filters = {};
    
    if (searchParams.get('category')) filters.category = searchParams.get('category');
    if (searchParams.get('brand')) filters.brand = searchParams.get('brand');
    if (searchParams.get('search')) filters.search = searchParams.get('search');
    if (searchParams.get('minPrice')) filters.minPrice = Number(searchParams.get('minPrice'));
    if (searchParams.get('maxPrice')) filters.maxPrice = Number(searchParams.get('maxPrice'));
    if (searchParams.get('sortBy')) filters.sortBy = searchParams.get('sortBy');
    if (searchParams.get('sortOrder')) filters.sortOrder = searchParams.get('sortOrder');
    if (searchParams.get('page')) filters.page = Number(searchParams.get('page'));
    
    return filters;
  }, [searchParams]);

  const [filters, setFilters] = useState(getFiltersFromParams());

  // Update URL when filters change
  const updateURL = useCallback((newFilters) => {
    const params = new URLSearchParams();
    
    Object.entries(newFilters).forEach(([key, value]) => {
      if (value !== undefined && value !== '' && value !== null) {
        params.set(key, value.toString());
      }
    });
    
    setSearchParams(params);
  }, [setSearchParams]);

  // Fetch products with debouncing for search
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError(null);

        const params = {
          ...filters,
          limit: 12, // Products per page
        };

        const response = await productsAPI.getProducts(params);
        setProducts(response.data.products || []);
        setTotalPages(response.data.totalPages || 1);
        setCurrentPage(response.data.currentPage || 1);
        setTotalProducts(response.data.totalProducts || 0);
      } catch (error) {
        console.error('Error fetching products:', error);
        setError('Failed to load products. Please try again.');
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };

    // Debounce search requests
    const timeoutId = setTimeout(() => {
      fetchProducts();
    }, filters.search ? 500 : 0);

    return () => clearTimeout(timeoutId);
  }, [filters]);

  // Update filters and URL
  const handleFilterChange = useCallback((newFilters) => {
    setFilters(newFilters);
    updateURL(newFilters);
  }, [updateURL]);

  // Reset all filters
  const handleResetFilters = useCallback(() => {
    const resetFilters = { page: 1 };
    setFilters(resetFilters);
    updateURL(resetFilters);
  }, [updateURL]);

  // Handle pagination
  const handlePageChange = useCallback((page) => {
    const newFilters = { ...filters, page };
    handleFilterChange(newFilters);
    // Scroll to top when page changes
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [filters, handleFilterChange]);

  // Generate pagination buttons
  const renderPagination = () => {
    if (totalPages <= 1) return null;

    const pages = [];
    const startPage = Math.max(1, currentPage - 2);
    const endPage = Math.min(totalPages, currentPage + 2);

    // Previous button
    if (currentPage > 1) {
      pages.push(
        <button
          key="prev"
          onClick={() => handlePageChange(currentPage - 1)}
          className="pagination-btn"
        >
          ←
        </button>
      );
    }

    // Page numbers
    for (let i = startPage; i <= endPage; i++) {
      pages.push(
        <button
          key={i}
          onClick={() => handlePageChange(i)}
          className={`pagination-btn ${i === currentPage ? 'active' : ''}`}
        >
          {i}
        </button>
      );
    }

    // Next button
    if (currentPage < totalPages) {
      pages.push(
        <button
          key="next"
          onClick={() => handlePageChange(currentPage + 1)}
          className="pagination-btn"
        >
          →
        </button>
      );
    }

    return <div className="pagination">{pages}</div>;
  };

  if (error) {
    return (
      <div className="products-page">
        <div className="container">
          <div className="error-container">
            <h2>Oops! Something went wrong</h2>
            <p>{error}</p>
            <button 
              onClick={() => window.location.reload()} 
              className="retry-btn"
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="products-page">
      <div className="container">
        <div className="products-header">
          <div className="header-content">
            <h1>Products</h1>
            <div className="products-info">
              {!loading && (
                <span className="results-count">
                  {totalProducts} product{totalProducts !== 1 ? 's' : ''} found
                </span>
              )}
            </div>
          </div>
          
          <button 
            className="filter-toggle-btn"
            onClick={() => setShowFilters(!showFilters)}
          >
            {showFilters ? 'Hide Filters' : 'Show Filters'}
          </button>
        </div>

        <div className="products-content">
          {/* Mobile Filter Overlay */}
          {showFilters && (
            <div className="filter-overlay" onClick={() => setShowFilters(false)}>
              <div className="filter-modal" onClick={(e) => e.stopPropagation()}>
                <FilterSidebar 
                  filters={filters}
                  onFilterChange={handleFilterChange}
                  onResetFilters={handleResetFilters}
                />
                <button 
                  className="close-filters-btn"
                  onClick={() => setShowFilters(false)}
                >
                  Apply Filters
                </button>
              </div>
            </div>
          )}

          {/* Desktop Filter Sidebar */}
          <div className="filters-desktop">
            <FilterSidebar 
              filters={filters}
              onFilterChange={handleFilterChange}
              onResetFilters={handleResetFilters}
            />
          </div>

          <div className="products-main">
            {loading ? (
              <div className="loading-container">
                <div className="loading-spinner"></div>
                <p>Loading products...</p>
              </div>
            ) : products.length > 0 ? (
              <>
                <div className="products-grid">
                  {products.map((product) => (
                    <ProductCard key={product._id} product={product} />
                  ))}
                </div>
                
                {renderPagination()}
              </>
            ) : (
              <div className="no-products">
                <h3>No products found</h3>
                <p>Try adjusting your filters or search terms</p>
                <button onClick={handleResetFilters} className="reset-btn">
                  Clear All Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Products;