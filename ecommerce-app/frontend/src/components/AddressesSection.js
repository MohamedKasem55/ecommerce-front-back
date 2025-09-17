import React, { useState } from 'react';
import { validateRequired } from '../utils';
import './AddressesSection.css';

const AddressesSection = () => {
  // Mock addresses - in real app, would come from user data
  const [addresses, setAddresses] = useState([
    {
      _id: '1',
      type: 'home',
      firstName: 'John',
      lastName: 'Doe',
      street: '123 Main Street',
      apartment: 'Apt 4B',
      city: 'New York',
      state: 'NY',
      postalCode: '10001',
      country: 'United States',
      phone: '+1 (555) 123-4567',
      isDefault: true
    }
  ]);

  const [showAddForm, setShowAddForm] = useState(false);
  const [editingAddress, setEditingAddress] = useState(null);
  const [formData, setFormData] = useState({
    type: 'home',
    firstName: '',
    lastName: '',
    street: '',
    apartment: '',
    city: '',
    state: '',
    postalCode: '',
    country: 'United States',
    phone: '',
    isDefault: false
  });
  const [errors, setErrors] = useState({});

  const resetForm = () => {
    setFormData({
      type: 'home',
      firstName: '',
      lastName: '',
      street: '',
      apartment: '',
      city: '',
      state: '',
      postalCode: '',
      country: 'United States',
      phone: '',
      isDefault: false
    });
    setErrors({});
  };

  const handleAddNew = () => {
    resetForm();
    setEditingAddress(null);
    setShowAddForm(true);
  };

  const handleEdit = (address) => {
    setFormData({ ...address });
    setEditingAddress(address._id);
    setShowAddForm(true);
  };

  const handleCancel = () => {
    setShowAddForm(false);
    setEditingAddress(null);
    resetForm();
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));

    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!validateRequired(formData.firstName)) {
      newErrors.firstName = 'First name is required';
    }
    if (!validateRequired(formData.lastName)) {
      newErrors.lastName = 'Last name is required';
    }
    if (!validateRequired(formData.street)) {
      newErrors.street = 'Street address is required';
    }
    if (!validateRequired(formData.city)) {
      newErrors.city = 'City is required';
    }
    if (!validateRequired(formData.state)) {
      newErrors.state = 'State is required';
    }
    if (!validateRequired(formData.postalCode)) {
      newErrors.postalCode = 'Postal code is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    if (editingAddress) {
      // Update existing address
      setAddresses(prev => prev.map(addr => 
        addr._id === editingAddress ? { ...formData, _id: editingAddress } : addr
      ));
    } else {
      // Add new address
      const newAddress = {
        ...formData,
        _id: Date.now().toString()
      };
      setAddresses(prev => [...prev, newAddress]);
    }

    // If this is set as default, remove default from others
    if (formData.isDefault) {
      setAddresses(prev => prev.map(addr => ({
        ...addr,
        isDefault: addr._id === (editingAddress || Date.now().toString())
      })));
    }

    handleCancel();
  };

  const handleDelete = (addressId) => {
    if (window.confirm('Are you sure you want to delete this address?')) {
      setAddresses(prev => prev.filter(addr => addr._id !== addressId));
    }
  };

  const handleSetDefault = (addressId) => {
    setAddresses(prev => prev.map(addr => ({
      ...addr,
      isDefault: addr._id === addressId
    })));
  };

  const formatAddress = (address) => {
    return [
      address.street,
      address.apartment,
      `${address.city}, ${address.state} ${address.postalCode}`,
      address.country
    ].filter(Boolean).join(', ');
  };

  return (
    <div className="addresses-section">
      <div className="section-header">
        <h2>Saved Addresses</h2>
        <button className="add-address-btn" onClick={handleAddNew}>
          + Add New Address
        </button>
      </div>

      <div className="addresses-grid">
        {addresses.map((address) => (
          <div key={address._id} className={`address-card ${address.isDefault ? 'default' : ''}`}>
            <div className="address-header">
              <div className="address-type">
                <span className="type-icon">
                  {address.type === 'home' ? '🏠' : address.type === 'work' ? '🏢' : '📍'}
                </span>
                <span className="type-label">
                  {address.type.charAt(0).toUpperCase() + address.type.slice(1)}
                </span>
                {address.isDefault && <span className="default-badge">Default</span>}
              </div>
              <div className="address-actions">
                <button className="edit-action" onClick={() => handleEdit(address)}>
                  ✏️
                </button>
                <button className="delete-action" onClick={() => handleDelete(address._id)}>
                  🗑️
                </button>
              </div>
            </div>

            <div className="address-details">
              <div className="recipient-name">
                {address.firstName} {address.lastName}
              </div>
              <div className="address-text">
                {formatAddress(address)}
              </div>
              {address.phone && (
                <div className="address-phone">
                  📞 {address.phone}
                </div>
              )}
            </div>

            {!address.isDefault && (
              <button 
                className="set-default-btn"
                onClick={() => handleSetDefault(address._id)}
              >
                Set as Default
              </button>
            )}
          </div>
        ))}

        {addresses.length === 0 && (
          <div className="no-addresses">
            <div className="empty-state">
              <span className="empty-icon">📍</span>
              <h3>No addresses saved</h3>
              <p>Add your first address to make checkout faster</p>
            </div>
          </div>
        )}
      </div>

      {/* Add/Edit Address Modal */}
      {showAddForm && (
        <div className="address-modal-overlay">
          <div className="address-modal">
            <div className="modal-header">
              <h3>{editingAddress ? 'Edit Address' : 'Add New Address'}</h3>
              <button className="close-modal" onClick={handleCancel}>
                ✕
              </button>
            </div>

            <form onSubmit={handleSave} className="address-form">
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="type">Address Type</label>
                  <select
                    id="type"
                    name="type"
                    value={formData.type}
                    onChange={handleChange}
                  >
                    <option value="home">Home</option>
                    <option value="work">Work</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="firstName">First Name</label>
                  <input
                    type="text"
                    id="firstName"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    className={errors.firstName ? 'error' : ''}
                    required
                  />
                  {errors.firstName && <span className="field-error">{errors.firstName}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="lastName">Last Name</label>
                  <input
                    type="text"
                    id="lastName"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    className={errors.lastName ? 'error' : ''}
                    required
                  />
                  {errors.lastName && <span className="field-error">{errors.lastName}</span>}
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="street">Street Address</label>
                <input
                  type="text"
                  id="street"
                  name="street"
                  value={formData.street}
                  onChange={handleChange}
                  className={errors.street ? 'error' : ''}
                  required
                />
                {errors.street && <span className="field-error">{errors.street}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="apartment">Apartment, Suite, etc. (Optional)</label>
                <input
                  type="text"
                  id="apartment"
                  name="apartment"
                  value={formData.apartment}
                  onChange={handleChange}
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="city">City</label>
                  <input
                    type="text"
                    id="city"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    className={errors.city ? 'error' : ''}
                    required
                  />
                  {errors.city && <span className="field-error">{errors.city}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="state">State</label>
                  <input
                    type="text"
                    id="state"
                    name="state"
                    value={formData.state}
                    onChange={handleChange}
                    className={errors.state ? 'error' : ''}
                    required
                  />
                  {errors.state && <span className="field-error">{errors.state}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="postalCode">Postal Code</label>
                  <input
                    type="text"
                    id="postalCode"
                    name="postalCode"
                    value={formData.postalCode}
                    onChange={handleChange}
                    className={errors.postalCode ? 'error' : ''}
                    required
                  />
                  {errors.postalCode && <span className="field-error">{errors.postalCode}</span>}
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="country">Country</label>
                <select
                  id="country"
                  name="country"
                  value={formData.country}
                  onChange={handleChange}
                >
                  <option value="United States">United States</option>
                  <option value="Canada">Canada</option>
                  <option value="United Kingdom">United Kingdom</option>
                  <option value="Australia">Australia</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="phone">Phone Number (Optional)</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group checkbox-group">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    name="isDefault"
                    checked={formData.isDefault}
                    onChange={handleChange}
                  />
                  <span className="checkbox-custom"></span>
                  Set as default address
                </label>
              </div>

              <div className="form-actions">
                <button type="button" className="cancel-btn" onClick={handleCancel}>
                  Cancel
                </button>
                <button type="submit" className="save-btn">
                  {editingAddress ? 'Update Address' : 'Add Address'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AddressesSection;