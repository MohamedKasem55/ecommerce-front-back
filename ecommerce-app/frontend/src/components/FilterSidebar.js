import React, { useState, useEffect } from 'react';
import { productsAPI } from '../services/api';
import './FilterSidebar.css';

const FilterSidebar = ({ filters, onFilterChange, onResetFilters }) => {
  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);
  const [priceRange, setPriceRange] = useState({
    min: filters.minPrice || '',
    max: filters.maxPrice || ''
  });

  // Fetch categories on component mount
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await productsAPI.getCategories();
        setCategories(response.data || []);
      } catch (error) {
        console.error('Error fetching categories:', error);
      }
    };

    fetchCategories();
  }, []);

  // Fetch brands
  useEffect(() => {
    const fetchBrands = async () => {
      try {
        const response = await productsAPI.getBrands();
        setBrands(response.data || []);
      } catch (error) {
        console.error('Error fetching brands:', error);
        // Fallback to mock data
        setBrands(['Apple', 'Samsung', 'Sony', 'Nike', 'Adidas', 'Canon', 'Dell', 'HP']);
      }
    };

    fetchBrands();
  }, []);

  const handleCategoryChange = (category) => {
    onFilterChange({ 
      ...filters, 
      category: filters.category === category ? '' : category,
      page: 1 
    });
  };

  const handleBrandChange = (brand) => {
    onFilterChange({ 
      ...filters, 
      brand: filters.brand === brand ? '' : brand,
      page: 1 
    });
  };

  const handlePriceRangeChange = (field, value) => {
    const newPriceRange = { ...priceRange, [field]: value };
    setPriceRange(newPriceRange);

    // Apply price filter with debounce effect
    const numericValue = value === '' ? undefined : Number(value);
    onFilterChange({
      ...filters,
      [field === 'min' ? 'minPrice' : 'maxPrice']: numericValue,
      page: 1
    });
  };

  const handleSortChange = (sortBy) => {
    const newSortOrder = filters.sortBy === sortBy && filters.sortOrder === 'asc' ? 'desc' : 'asc';
    onFilterChange({
      ...filters,
      sortBy,
      sortOrder: newSortOrder,
      page: 1
    });
  };

  return (
    <div className="filter-sidebar">
      <div className="filter-header">
        <h3>Filters</h3>
        <button className="reset-filters-btn" onClick={onResetFilters}>
          Reset All
        </button>
      </div>

      {/* Search */}
      <div className="filter-section">
        <h4>Search</h4>
        <input
          type="text"
          placeholder="Search products..."
          value={filters.search || ''}
          onChange={(e) => onFilterChange({ 
            ...filters, 
            search: e.target.value,
            page: 1 
          })}
          className="search-input"
        />
      </div>

      {/* Categories */}
      <div className="filter-section">
        <h4>Categories</h4>
        <div className="filter-options">
          {categories.map((category) => (
            <label key={category._id} className="filter-option">
              <input
                type="radio"
                name="category"
                checked={filters.category === category.slug}
                onChange={() => handleCategoryChange(category.slug)}
              />
              <span className="checkmark"></span>
              {category.name}
            </label>
          ))}
        </div>
      </div>

      {/* Brands */}
      <div className="filter-section">
        <h4>Brands</h4>
        <div className="filter-options">
          {brands.map((brand) => (
            <label key={brand} className="filter-option">
              <input
                type="radio"
                name="brand"
                checked={filters.brand === brand}
                onChange={() => handleBrandChange(brand)}
              />
              <span className="checkmark"></span>
              {brand}
            </label>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div className="filter-section">
        <h4>Price Range</h4>
        <div className="price-inputs">
          <input
            type="number"
            placeholder="Min"
            value={priceRange.min}
            onChange={(e) => handlePriceRangeChange('min', e.target.value)}
            className="price-input"
          />
          <span className="price-separator">to</span>
          <input
            type="number"
            placeholder="Max"
            value={priceRange.max}
            onChange={(e) => handlePriceRangeChange('max', e.target.value)}
            className="price-input"
          />
        </div>
      </div>

      {/* Sort Options */}
      <div className="filter-section">
        <h4>Sort By</h4>
        <div className="sort-options">
          {[
            { key: 'createdAt', label: 'Newest' },
            { key: 'price', label: 'Price' },
            { key: 'rating', label: 'Rating' },
            { key: 'name', label: 'Name' }
          ].map(({ key, label }) => (
            <button
              key={key}
              className={`sort-btn ${filters.sortBy === key ? 'active' : ''}`}
              onClick={() => handleSortChange(key)}
            >
              {label}
              {filters.sortBy === key && (
                <span className="sort-direction">
                  {filters.sortOrder === 'asc' ? '↑' : '↓'}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FilterSidebar;