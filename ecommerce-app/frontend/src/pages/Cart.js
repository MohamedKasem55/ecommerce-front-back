import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../redux/hooks';
import { useAuth } from '../redux/hooks';
import './Cart.css';

const Cart = () => {
  const { 
    items: cartItems, 
    totalItems, 
    totalPrice, 
    updateItem: updateQuantity, 
    remove: removeFromCart, 
    clear: clearCart 
  } = useCart();
  const { user } = useAuth();

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(price);
  };

  const handleQuantityChange = (productId, newQuantity) => {
    if (newQuantity < 1) {
      removeFromCart(productId);
    } else {
      updateQuantity(productId, newQuantity);
    }
  };

  const handleRemoveItem = (productId) => {
    removeFromCart(productId);
  };

  const handleClearCart = () => {
    if (window.confirm('Are you sure you want to clear your cart?')) {
      clearCart();
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="cart-container">
        <div className="cart-header">
          <h1>Shopping Cart</h1>
        </div>
        <div className="empty-cart">
          <div className="empty-cart-icon">🛒</div>
          <h2>Your cart is empty</h2>
          <p>Start shopping to add items to your cart</p>
          <Link to="/products" className="continue-shopping-btn">
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-container">
      <div className="cart-header">
        <h1>Shopping Cart ({totalItems} items)</h1>
        <button onClick={handleClearCart} className="clear-cart-btn">
          Clear Cart
        </button>
      </div>

      <div className="cart-content">
        <div className="cart-items">
          {cartItems.map((item) => (
            <div key={item._id} className="cart-item">
              <div className="item-image">
                <img 
                  src={item.image || 'https://via.placeholder.com/120x120/f0f0f0/999999?text=No+Image'} 
                  alt={item.name}
                />
              </div>
              
              <div className="item-details">
                <div className="item-info">
                  <h3 className="item-name">{item.name}</h3>
                  <p className="item-brand">{item.brand}</p>
                  <div className="item-price">
                    <span className="unit-price">{formatPrice(item.price)} each</span>
                  </div>
                </div>

                <div className="item-controls">
                  <div className="quantity-controls">
                    <button 
                      className="quantity-btn"
                      onClick={() => handleQuantityChange(item._id, item.quantity - 1)}
                      disabled={item.quantity <= 1}
                    >
                      -
                    </button>
                    <span className="quantity">{item.quantity}</span>
                    <button 
                      className="quantity-btn"
                      onClick={() => handleQuantityChange(item._id, item.quantity + 1)}
                      disabled={item.quantity >= item.countInStock}
                    >
                      +
                    </button>
                  </div>
                  
                  <div className="item-total">
                    {formatPrice(item.price * item.quantity)}
                  </div>
                  
                  <button 
                    className="remove-btn"
                    onClick={() => handleRemoveItem(item._id)}
                    title="Remove item"
                  >
                    🗑️
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="cart-summary">
          <div className="summary-card">
            <h3>Order Summary</h3>
            
            <div className="summary-row">
              <span>Subtotal ({totalItems} items)</span>
              <span>{formatPrice(totalPrice)}</span>
            </div>
            
            <div className="summary-row">
              <span>Shipping</span>
              <span>{totalPrice > 50 ? 'FREE' : '$9.99'}</span>
            </div>
            
            <div className="summary-row">
              <span>Tax</span>
              <span>{formatPrice(totalPrice * 0.08)}</span>
            </div>
            
            <hr className="summary-divider" />
            
            <div className="summary-row total">
              <span>Total</span>
              <span>
                {formatPrice(
                  totalPrice + 
                  (totalPrice > 50 ? 0 : 9.99) + 
                  (totalPrice * 0.08)
                )}
              </span>
            </div>

            {totalPrice > 0 && totalPrice < 50 && (
              <div className="shipping-notice">
                Add {formatPrice(50 - totalPrice)} more for free shipping!
              </div>
            )}

            <div className="checkout-actions">
              {user ? (
                <Link to="/checkout" className="checkout-btn">
                  Proceed to Checkout
                </Link>
              ) : (
                <div className="auth-required">
                  <p>Sign in to checkout</p>
                  <Link to="/login" className="auth-btn">
                    Sign In
                  </Link>
                  <Link to="/register" className="auth-btn register">
                    Create Account
                  </Link>
                </div>
              )}
            </div>

            <Link to="/products" className="continue-shopping-link">
              ← Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;