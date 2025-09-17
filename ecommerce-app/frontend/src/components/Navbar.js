import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth, useCart } from '../redux/hooks';
import ThemeSwitcher from './ThemeSwitcher';
import './Navbar.css';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { user, logout } = useAuth();
  const { totalItems } = useCart();
  const navigate = useNavigate();


  const handleLogout = () => {
    logout();
    setIsProfileDropdownOpen(false);
    navigate('/');
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const toggleProfileDropdown = () => {
    setIsProfileDropdownOpen(!isProfileDropdownOpen);
  };


  const closeDropdowns = () => {
    setIsProfileDropdownOpen(false);
    setIsMenuOpen(false);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
      closeDropdowns();
    }
  };


  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Logo */}
        <Link to="/" className="navbar-logo" onClick={closeDropdowns}>
          <span className="logo-icon">🛒</span>
          <span className="logo-text">ECommerce</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="navbar-menu">
          <Link to="/" className="navbar-link">Home</Link>
          <Link to="/products" className="navbar-link">Products</Link>
          {user && (
            <>
              <Link to="/orders" className="navbar-link">My Orders</Link>
            </>
          )}
        </div>

        {/* Search Bar */}
        <form className="navbar-search" onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Search products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
          />
          <button type="submit" className="search-btn">
            🔍
          </button>
        </form>

        {/* Right Side Actions */}
        <div className="navbar-actions">
          {/* Theme Switcher */}
          <ThemeSwitcher />


          {/* Cart */}
          <Link to="/cart" className="navbar-cart">
            <span className="cart-icon">🛒</span>
            {totalItems > 0 && (
              <span className="cart-badge">{totalItems}</span>
            )}
          </Link>

          {/* User Menu */}
          {user ? (
            <div className="profile-dropdown">
              <button 
                className="profile-button"
                onClick={toggleProfileDropdown}
              >
                <span className="user-avatar">
                  {user.firstName?.charAt(0)?.toUpperCase() || '👤'}
                </span>
                <span className="user-name">{user.firstName}</span>
                <span className="dropdown-arrow">▼</span>
              </button>

              {isProfileDropdownOpen && (
                <div className="dropdown-menu">
                  <div className="dropdown-header">
                    <div className="user-info">
                      <strong>{user.firstName} {user.lastName}</strong>
                      <small>{user.email}</small>
                    </div>
                  </div>
                  <hr className="dropdown-divider" />
                  <Link 
                    to="/profile" 
                    className="dropdown-item"
                    onClick={closeDropdowns}
                  >
                    👤 My Profile
                  </Link>
                  <Link 
                    to="/orders" 
                    className="dropdown-item"
                    onClick={closeDropdowns}
                  >
                    📦 My Orders
                  </Link>
                  <hr className="dropdown-divider" />
                  <button 
                    onClick={handleLogout}
                    className="dropdown-item logout"
                  >
                    🚪 Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="auth-links">
              <Link to="/login" className="auth-link">Login</Link>
              <Link to="/register" className="auth-link register">Register</Link>
            </div>
          )}

          {/* Mobile Menu Button */}
          <button 
            className="mobile-menu-button"
            onClick={toggleMenu}
          >
            <span className="hamburger-line"></span>
            <span className="hamburger-line"></span>
            <span className="hamburger-line"></span>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="mobile-menu">
          <div className="mobile-menu-items">
            <Link to="/" className="mobile-menu-link" onClick={closeDropdowns}>
              Home
            </Link>
            <Link to="/products" className="mobile-menu-link" onClick={closeDropdowns}>
              Products
            </Link>
            {user && (
              <>
                <Link to="/orders" className="mobile-menu-link" onClick={closeDropdowns}>
                  My Orders
                </Link>
              </>
            )}
            <hr className="mobile-menu-divider" />
            {user ? (
              <>
                <Link to="/profile" className="mobile-menu-link" onClick={closeDropdowns}>
                  My Profile
                </Link>
                <button onClick={handleLogout} className="mobile-menu-link logout">
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="mobile-menu-link" onClick={closeDropdowns}>
                  Login
                </Link>
                <Link to="/register" className="mobile-menu-link" onClick={closeDropdowns}>
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      )}

      {/* Backdrop for dropdowns */}
      {(isMenuOpen || isProfileDropdownOpen) && (
        <div className="navbar-backdrop" onClick={closeDropdowns}></div>
      )}
    </nav>
  );
};

export default Navbar;