import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../redux/hooks';
// import { useAuth } from '../hooks/useAuth'; // Commented out as not currently used
import './ProductCard.css';

const ProductCard = ({ product }) => {
  const { add: addToCart, getCount: getCartItemCount } = useCart();
  // const { user } = useAuth(); // Commented out as user is not currently used
  
  const cartCount = getCartItemCount(product._id);
  const isOutOfStock = product.countInStock === 0;

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isOutOfStock) {
      addToCart(product);
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(price);
  };

  const renderRating = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(<span key={i} className="star filled">★</span>);
    }

    if (hasHalfStar) {
      stars.push(<span key="half" className="star half">★</span>);
    }

    const remainingStars = 5 - Math.ceil(rating);
    for (let i = 0; i < remainingStars; i++) {
      stars.push(<span key={`empty-${i}`} className="star">☆</span>);
    }

    return stars;
  };

  return (
    <div className="product-card">
      <Link to={`/products/${product._id}`} className="product-link">
        <div className="product-image-container">
          <img 
            src={product.image || 'https://via.placeholder.com/300x300/f0f0f0/999999?text=No+Image'} 
            alt={product.name}
            className="product-image"
            loading="lazy"
          />
          {isOutOfStock && (
            <div className="out-of-stock-overlay">
              <span>Out of Stock</span>
            </div>
          )}
          {product.featured && (
            <div className="featured-badge">Featured</div>
          )}
        </div>

        <div className="product-info">
          <div className="product-brand">{product.brand}</div>
          <h3 className="product-name">{product.name}</h3>
          
          <div className="product-rating">
            <div className="stars">
              {renderRating(product.rating)}
            </div>
            <span className="review-count">({product.numReviews} reviews)</span>
          </div>

          <div className="product-price">
            <span className="current-price">{formatPrice(product.price)}</span>
          </div>

          <div className="product-stock">
            {isOutOfStock ? (
              <span className="stock-status out-of-stock">Out of Stock</span>
            ) : product.countInStock <= 10 ? (
              <span className="stock-status low-stock">
                Only {product.countInStock} left!
              </span>
            ) : (
              <span className="stock-status in-stock">In Stock</span>
            )}
          </div>
        </div>
      </Link>

      <div className="product-actions">
        <button
          className={`add-to-cart-btn ${isOutOfStock ? 'disabled' : ''}`}
          onClick={handleAddToCart}
          disabled={isOutOfStock}
        >
          {isOutOfStock ? 'Out of Stock' : cartCount > 0 ? `Add More (${cartCount} in cart)` : 'Add to Cart'}
        </button>
      </div>
    </div>
  );
};

export default ProductCard;