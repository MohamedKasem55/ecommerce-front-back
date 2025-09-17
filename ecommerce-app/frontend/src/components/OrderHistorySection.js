import React, { useState, useEffect } from 'react';
import './OrderHistorySection.css';

const OrderHistorySection = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [sortBy, setSortBy] = useState('newest');

  // Mock orders data
  useEffect(() => {
    const mockOrders = [
      {
        id: 'ORD-2024-001',
        date: '2024-01-15T10:30:00Z',
        status: 'delivered',
        total: 89.97,
        currency: 'USD',
        items: [
          { 
            id: 1, 
            name: 'Wireless Bluetooth Headphones', 
            image: '/api/placeholder/60/60',
            price: 59.99, 
            quantity: 1 
          },
          { 
            id: 2, 
            name: 'Phone Case', 
            image: '/api/placeholder/60/60',
            price: 29.98, 
            quantity: 2 
          }
        ],
        shippingAddress: {
          name: 'John Doe',
          street: '123 Main Street',
          city: 'New York',
          state: 'NY',
          zip: '10001'
        },
        trackingNumber: 'TRK123456789'
      },
      {
        id: 'ORD-2024-002',
        date: '2024-01-10T14:20:00Z',
        status: 'shipped',
        total: 149.99,
        currency: 'USD',
        items: [
          { 
            id: 3, 
            name: 'Smart Watch Series 5', 
            image: '/api/placeholder/60/60',
            price: 149.99, 
            quantity: 1 
          }
        ],
        shippingAddress: {
          name: 'John Doe',
          street: '123 Main Street',
          city: 'New York',
          state: 'NY',
          zip: '10001'
        },
        trackingNumber: 'TRK987654321'
      },
      {
        id: 'ORD-2024-003',
        date: '2024-01-05T09:15:00Z',
        status: 'processing',
        total: 299.99,
        currency: 'USD',
        items: [
          { 
            id: 4, 
            name: 'Laptop Stand', 
            image: '/api/placeholder/60/60',
            price: 79.99, 
            quantity: 1 
          },
          { 
            id: 5, 
            name: 'Wireless Mouse', 
            image: '/api/placeholder/60/60',
            price: 39.99, 
            quantity: 1 
          },
          { 
            id: 6, 
            name: 'USB-C Hub', 
            image: '/api/placeholder/60/60',
            price: 179.99, 
            quantity: 1 
          }
        ],
        shippingAddress: {
          name: 'John Doe',
          street: '456 Oak Avenue',
          city: 'Brooklyn',
          state: 'NY',
          zip: '11201'
        }
      },
      {
        id: 'ORD-2024-004',
        date: '2023-12-20T16:45:00Z',
        status: 'cancelled',
        total: 59.99,
        currency: 'USD',
        items: [
          { 
            id: 7, 
            name: 'Bluetooth Speaker', 
            image: '/api/placeholder/60/60',
            price: 59.99, 
            quantity: 1 
          }
        ],
        shippingAddress: {
          name: 'John Doe',
          street: '123 Main Street',
          city: 'New York',
          state: 'NY',
          zip: '10001'
        }
      }
    ];

    setTimeout(() => {
      setOrders(mockOrders);
      setLoading(false);
    }, 1000);
  }, []);

  const getStatusColor = (status) => {
    const statusColors = {
      delivered: '#38a169',
      shipped: '#3182ce',
      processing: '#ed8936',
      cancelled: '#e53e3e',
      pending: '#a0aec0'
    };
    return statusColors[status] || '#a0aec0';
  };

  const getStatusIcon = (status) => {
    const statusIcons = {
      delivered: '✅',
      shipped: '🚚',
      processing: '⏳',
      cancelled: '❌',
      pending: '🔄'
    };
    return statusIcons[status] || '🔄';
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatPrice = (price, currency = 'USD') => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency
    }).format(price);
  };

  const filteredOrders = orders.filter(order => {
    if (filter === 'all') return true;
    return order.status === filter;
  });

  const sortedOrders = [...filteredOrders].sort((a, b) => {
    if (sortBy === 'newest') {
      return new Date(b.date) - new Date(a.date);
    } else if (sortBy === 'oldest') {
      return new Date(a.date) - new Date(b.date);
    } else if (sortBy === 'amount-high') {
      return b.total - a.total;
    } else if (sortBy === 'amount-low') {
      return a.total - b.total;
    }
    return 0;
  });

  const handleReorder = (orderId) => {
    // In a real app, add items from this order back to cart
    console.log('Reordering:', orderId);
  };

  const handleTrackOrder = (trackingNumber) => {
    // In a real app, open tracking page or modal
    console.log('Tracking order:', trackingNumber);
  };

  const handleDownloadInvoice = (orderId) => {
    // In a real app, download or open invoice PDF
    console.log('Downloading invoice for:', orderId);
  };

  if (loading) {
    return (
      <div className="order-history-section">
        <div className="loading-state">
          <div className="loading-spinner"></div>
          <p>Loading your order history...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="order-history-section">
      <div className="section-header">
        <h2>Order History</h2>
        <div className="header-controls">
          <div className="filter-controls">
            <select value={filter} onChange={(e) => setFilter(e.target.value)}>
              <option value="all">All Orders</option>
              <option value="delivered">Delivered</option>
              <option value="shipped">Shipped</option>
              <option value="processing">Processing</option>
              <option value="cancelled">Cancelled</option>
            </select>
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="amount-high">Amount: High to Low</option>
              <option value="amount-low">Amount: Low to High</option>
            </select>
          </div>
        </div>
      </div>

      {sortedOrders.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">📦</div>
          <h3>No orders found</h3>
          <p>
            {filter === 'all' 
              ? "You haven't placed any orders yet." 
              : `No ${filter} orders found.`}
          </p>
        </div>
      ) : (
        <div className="orders-list">
          {sortedOrders.map((order) => (
            <div key={order.id} className="order-card">
              <div className="order-header">
                <div className="order-info">
                  <div className="order-number">Order #{order.id}</div>
                  <div className="order-date">{formatDate(order.date)}</div>
                </div>
                <div className="order-status">
                  <span 
                    className="status-badge"
                    style={{ backgroundColor: getStatusColor(order.status) }}
                  >
                    {getStatusIcon(order.status)} {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                  </span>
                </div>
              </div>

              <div className="order-items">
                {order.items.map((item, index) => (
                  <div key={index} className="order-item">
                    <div className="item-image">
                      <img src={item.image} alt={item.name} />
                    </div>
                    <div className="item-details">
                      <div className="item-name">{item.name}</div>
                      <div className="item-price">
                        {formatPrice(item.price)} × {item.quantity}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="order-summary">
                <div className="shipping-address">
                  <strong>Shipped to:</strong> {order.shippingAddress.name}<br />
                  {order.shippingAddress.street}, {order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zip}
                </div>
                <div className="order-total">
                  <strong>Total: {formatPrice(order.total, order.currency)}</strong>
                </div>
              </div>

              <div className="order-actions">
                <button className="action-btn secondary" onClick={() => handleDownloadInvoice(order.id)}>
                  📄 Invoice
                </button>
                
                {order.status === 'shipped' && order.trackingNumber && (
                  <button className="action-btn secondary" onClick={() => handleTrackOrder(order.trackingNumber)}>
                    📍 Track Order
                  </button>
                )}
                
                {(order.status === 'delivered' || order.status === 'cancelled') && (
                  <button className="action-btn primary" onClick={() => handleReorder(order.id)}>
                    🔄 Reorder
                  </button>
                )}
                
                {order.status === 'processing' && (
                  <button className="action-btn danger">
                    ❌ Cancel Order
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="order-stats">
        <div className="stats-card">
          <div className="stat-number">{orders.length}</div>
          <div className="stat-label">Total Orders</div>
        </div>
        <div className="stats-card">
          <div className="stat-number">
            {formatPrice(orders.reduce((sum, order) => sum + order.total, 0))}
          </div>
          <div className="stat-label">Total Spent</div>
        </div>
        <div className="stats-card">
          <div className="stat-number">
            {orders.filter(order => order.status === 'delivered').length}
          </div>
          <div className="stat-label">Delivered Orders</div>
        </div>
      </div>
    </div>
  );
};

export default OrderHistorySection;