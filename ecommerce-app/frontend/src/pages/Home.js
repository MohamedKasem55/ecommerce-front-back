import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { productsAPI } from '../services/api';
import ProductCard from '../components/ProductCard';
import './Home.css';

// Enhanced Image component with loading states
const EnhancedImage = ({ src, alt, className, loading = "lazy", ...props }) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  const handleLoad = () => {
    setIsLoaded(true);
  };

  const handleError = () => {
    setHasError(true);
  };

  if (hasError) {
    return (
      <div className={`image-error ${className || ''}`} {...props}>
        <div className="error-placeholder">
          <span>📷</span>
          <p>Image unavailable</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`image-container ${isLoaded ? 'loaded' : ''} ${className || ''}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        onLoad={handleLoad}
        onError={handleError}
        className={isLoaded ? 'loaded' : ''}
        {...props}
      />
    </div>
  );
};

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchHomeData = async () => {
      try {
        setLoading(true);
        const [featuredResponse, categoriesResponse] = await Promise.all([
          productsAPI.getFeaturedProducts(),
          productsAPI.getCategories()
        ]);

        setFeaturedProducts(featuredResponse.data);
        setCategories(categoriesResponse.data);
      } catch (error) {
        console.error('Error fetching home data:', error);
        setError('Failed to load home page data');
      } finally {
        setLoading(false);
      }
    };

    fetchHomeData();
  }, []);

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <h2>Oops! Something went wrong</h2>
        <p>{error}</p>
        <button onClick={() => window.location.reload()} className="retry-button">
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <div className="hero-badge">🎉 New Collection</div>
          <h1>Discover Your Perfect Style</h1>
          <p>Shop the latest trends with up to 50% off on selected items. Free shipping on orders over $75!</p>
          <div className="hero-actions">
            <Link to="/products" className="cta-button primary">
              Shop Now
            </Link>
            <Link to="/products?category=sale" className="cta-button secondary">
              View Sale Items
            </Link>
          </div>
          <div className="hero-stats">
            <div className="stat">
              <span className="stat-number">10K+</span>
              <span className="stat-label">Happy Customers</span>
            </div>
            <div className="stat">
              <span className="stat-number">500+</span>
              <span className="stat-label">Products</span>
            </div>
            <div className="stat">
              <span className="stat-number">4.8★</span>
              <span className="stat-label">Rating</span>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="categories-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Shop by Category</h2>
            <p className="section-subtitle">Explore our wide range of premium products</p>
          </div>
          <div className="categories-grid">
            {categories.map((category, index) => (
              <Link 
                key={category._id} 
                to={`/products?category=${category.slug}`} 
                className={`category-card ${index === 0 ? 'featured' : ''}`}
              >
                <div className="category-background"></div>
                <div className="category-content">
                  <div className="category-icon">
                    <img src={category.image || 'https://via.placeholder.com/100x100/f0f0f0/999999?text=Category'} alt={category.name} />
                  </div>
                  <h3>{category.name}</h3>
                  <p>{category.description}</p>
                  <span className="item-count">Items available</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Promotional Banner */}
      <section className="promo-banner">
        <div className="container">
          <div className="promo-content">
            <div className="promo-text">
              <h3>🔥 Summer Sale</h3>
              <p>Up to 70% off on selected items</p>
              <span className="promo-code">Use code: SUMMER70</span>
            </div>
            <div className="promo-timer">
              <div className="timer-item">
                <span className="timer-number">2</span>
                <span className="timer-label">Days</span>
              </div>
              <div className="timer-item">
                <span className="timer-number">14</span>
                <span className="timer-label">Hours</span>
              </div>
              <div className="timer-item">
                <span className="timer-number">35</span>
                <span className="timer-label">Min</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="featured-products">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Trending Now</h2>
            <p className="section-subtitle">Most popular items this week</p>
            <Link to="/products" className="view-all-link">
              View All Products →
            </Link>
          </div>
          
          <div className="products-grid">
            <div className="product-card">
              <div className="product-badge">Best Seller</div>
              <div className="product-image">
                <img 
                  src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=240&fit=crop&q=80" 
                  alt="Premium Wireless Headphones - Noise Cancelling"
                  loading="lazy"
                />
              </div>
              <div className="product-info">
                <h4>Premium Wireless Headphones</h4>
                <p className="product-description">Noise-cancelling, 30hr battery, premium sound quality</p>
                <div className="product-rating">
                  <span className="stars">★★★★★</span>
                  <span className="rating-count">(124 reviews)</span>
                </div>
                <div className="product-price">
                  <span className="current-price">$149.99</span>
                  <span className="original-price">$199.99</span>
                </div>
              </div>
            </div>

            <div className="product-card">
              <div className="product-badge sale">25% Off</div>
              <div className="product-image">
                <img 
                  src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&h=240&fit=crop&q=80" 
                  alt="Fitness Smartwatch - Health Tracking GPS Waterproof"
                  loading="lazy"
                />
              </div>
              <div className="product-info">
                <h4>Fitness Smartwatch</h4>
                <p className="product-description">Health tracking, GPS, waterproof, 7-day battery</p>
                <div className="product-rating">
                  <span className="stars">★★★★☆</span>
                  <span className="rating-count">(89 reviews)</span>
                </div>
                <div className="product-price">
                  <span className="current-price">$199.99</span>
                  <span className="original-price">$249.99</span>
                </div>
              </div>
            </div>

            <div className="product-card">
              <div className="product-badge new">New</div>
              <div className="product-image">
                <img 
                  src="https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=300&h=240&fit=crop&q=80" 
                  alt="Ergonomic Laptop Stand - Adjustable Aluminum"
                  loading="lazy"
                />
              </div>
              <div className="product-info">
                <h4>Ergonomic Laptop Stand</h4>
                <p className="product-description">Adjustable height, premium aluminum, cooling design</p>
                <div className="product-rating">
                  <span className="stars">★★★★★</span>
                  <span className="rating-count">(67 reviews)</span>
                </div>
                <div className="product-price">
                  <span className="current-price">$79.99</span>
                </div>
              </div>
            </div>

            <div className="product-card">
              <div className="product-image">
                <img 
                  src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=300&h=240&fit=crop&q=80" 
                  alt="Smart Coffee Maker - App Control Auto Scheduling"
                  loading="lazy"
                />
              </div>
              <div className="product-info">
                <h4>Smart Coffee Maker</h4>
                <p className="product-description">App control, auto-scheduling, perfect brew every time</p>
                <div className="product-rating">
                  <span className="stars">★★★★☆</span>
                  <span className="rating-count">(156 reviews)</span>
                </div>
                <div className="product-price">
                  <span className="current-price">$129.99</span>
                </div>
              </div>
            </div>

            <div className="product-card">
              <div className="product-badge">Limited Edition</div>
              <div className="product-image">
                <img 
                  src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&h=240&fit=crop&q=80" 
                  alt="Limited Edition Running Shoes"
                  loading="lazy"
                />
              </div>
              <div className="product-info">
                <h4>Premium Running Shoes</h4>
                <p className="product-description">Breathable mesh, cushioned sole, limited colorway</p>
                <div className="product-rating">
                  <span className="stars">★★★★★</span>
                  <span className="rating-count">(201 reviews)</span>
                </div>
                <div className="product-price">
                  <span className="current-price">$159.99</span>
                </div>
              </div>
            </div>

            <div className="product-card">
              <div className="product-badge sale">40% Off</div>
              <div className="product-image">
                <img 
                  src="https://images.unsplash.com/photo-1588099768523-f4e6a5679d88?w=300&h=240&fit=crop&q=80" 
                  alt="Minimalist Backpack - Travel Ready"
                  loading="lazy"
                />
              </div>
              <div className="product-info">
                <h4>Minimalist Travel Backpack</h4>
                <p className="product-description">Water-resistant, laptop compartment, TSA-friendly</p>
                <div className="product-rating">
                  <span className="stars">★★★★☆</span>
                  <span className="rating-count">(93 reviews)</span>
                </div>
                <div className="product-price">
                  <span className="current-price">$89.99</span>
                  <span className="original-price">$149.99</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">What Our Customers Say</h2>
            <p className="section-subtitle">Join thousands of happy customers</p>
          </div>
          <div className="testimonials-grid">
            <div className="testimonial-card">
              <div className="testimonial-content">
                <div className="stars">★★★★★</div>
                <p>"Amazing quality products and super fast delivery! I've been shopping here for months and never disappointed."</p>
              </div>
              <div className="testimonial-author">
                <img 
                  src="https://images.unsplash.com/photo-1494790108755-2616c2e85e7a?w=100&h=100&fit=crop&q=80" 
                  alt="Jessica Davis - Verified Customer"
                  loading="lazy"
                />
                <div>
                  <h4>Jessica Davis</h4>
                  <span>Verified Buyer</span>
                </div>
              </div>
            </div>
            <div className="testimonial-card">
              <div className="testimonial-content">
                <div className="stars">★★★★★</div>
                <p>"Best customer service I've experienced. They helped me find exactly what I needed and the return process was seamless."</p>
              </div>
              <div className="testimonial-author">
                <img 
                  src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&q=80" 
                  alt="Mike Stevens - Verified Customer"
                  loading="lazy"
                />
                <div>
                  <h4>Mike Stevens</h4>
                  <span>Verified Buyer</span>
                </div>
              </div>
            </div>
            <div className="testimonial-card">
              <div className="testimonial-content">
                <div className="stars">★★★★★</div>
                <p>"Great prices and excellent quality. The website is easy to navigate and checkout is quick. Highly recommended!"</p>
              </div>
              <div className="testimonial-author">
                <img 
                  src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&q=80" 
                  alt="Amanda Liu - Verified Customer"
                  loading="lazy"
                />
                <div>
                  <h4>Amanda Liu</h4>
                  <span>Verified Buyer</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="newsletter">
        <div className="container">
          <div className="newsletter-content">
            <div className="newsletter-text">
              <h3>Stay in the Loop</h3>
              <p>Get exclusive deals, new product updates, and style tips delivered to your inbox</p>
              <div className="newsletter-benefits">
                <span>✨ Exclusive deals</span>
                <span>📦 Early access to new products</span>
                <span>💡 Style & trend insights</span>
              </div>
            </div>
            <div className="newsletter-form">
              <div className="email-input-group">
                <input type="email" placeholder="Enter your email address" />
                <button className="subscribe-btn">Subscribe</button>
              </div>
              <p className="newsletter-privacy">We respect your privacy. Unsubscribe anytime.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Lifestyle Gallery Section */}
      <section className="lifestyle-gallery">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Shop The Look</h2>
            <p className="section-subtitle">Get inspired by real customers</p>
          </div>
          <div className="gallery-grid">
            <div className="gallery-item large">
              <img 
                src="https://images.unsplash.com/photo-1445205170230-053b83016050?w=400&h=500&fit=crop&q=80" 
                alt="Fashion lifestyle - Modern wardrobe essentials"
                loading="lazy"
              />
              <div className="gallery-overlay">
                <h4>Modern Essentials</h4>
                <p>Curated wardrobe basics</p>
                <button className="shop-look-btn">Shop This Look</button>
              </div>
            </div>
            <div className="gallery-item">
              <img 
                src="https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=300&h=300&fit=crop&q=80" 
                alt="Tech workspace setup"
                loading="lazy"
              />
              <div className="gallery-overlay">
                <h4>Tech Setup</h4>
                <button className="shop-look-btn">Shop Now</button>
              </div>
            </div>
            <div className="gallery-item">
              <img 
                src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=300&fit=crop&q=80" 
                alt="Home fitness equipment"
                loading="lazy"
              />
              <div className="gallery-overlay">
                <h4>Fitness</h4>
                <button className="shop-look-btn">Shop Now</button>
              </div>
            </div>
            <div className="gallery-item">
              <img 
                src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=300&h=300&fit=crop&q=80" 
                alt="Beauty and skincare products"
                loading="lazy"
              />
              <div className="gallery-overlay">
                <h4>Beauty</h4>
                <button className="shop-look-btn">Shop Now</button>
              </div>
            </div>
            <div className="gallery-item">
              <img 
                src="https://images.unsplash.com/photo-1484154218962-a197022b5858?w=300&h=300&fit=crop&q=80" 
                alt="Home decor and living space"
                loading="lazy"
              />
              <div className="gallery-overlay">
                <h4>Home Decor</h4>
                <button className="shop-look-btn">Shop Now</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats & Benefits Section */}
      <section className="stats-benefits">
        <div className="container">
          <div className="stats-section">
            <h3>Trusted by Thousands</h3>
            <div className="stats-grid">
              <div className="stat-item">
                <span className="stat-number">50,000+</span>
                <span className="stat-label">Orders Delivered</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">15,000+</span>
                <span className="stat-label">Happy Customers</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">500+</span>
                <span className="stat-label">Products Available</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">99.5%</span>
                <span className="stat-label">Satisfaction Rate</span>
              </div>
            </div>
          </div>
          
          <div className="benefits-section">
            <div className="benefits-grid">
              <div className="benefit-card">
                <div className="benefit-icon">🚚</div>
                <h4>Free Shipping</h4>
                <p>Free shipping on orders over $75 worldwide</p>
              </div>
              <div className="benefit-card">
                <div className="benefit-icon">🔒</div>
                <h4>Secure Payment</h4>
                <p>SSL encrypted checkout with multiple payment options</p>
              </div>
              <div className="benefit-card">
                <div className="benefit-icon">↩️</div>
                <h4>Easy Returns</h4>
                <p>30-day hassle-free returns with free return shipping</p>
              </div>
              <div className="benefit-card">
                <div className="benefit-icon">🏆</div>
                <h4>Quality Guarantee</h4>
                <p>100% authentic products with manufacturer warranty</p>
              </div>
              <div className="benefit-card">
                <div className="benefit-icon">📞</div>
                <h4>24/7 Support</h4>
                <p>Round-the-clock customer service via chat, email & phone</p>
              </div>
              <div className="benefit-card">
                <div className="benefit-icon">⚡</div>
                <h4>Fast Delivery</h4>
                <p>Express shipping available with same-day delivery options</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;