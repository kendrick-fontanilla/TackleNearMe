import React, { useState } from 'react';
import Sidebar from '../common/Sidebar';
import '../../styles/global.css';

const Cart = () => {
  const [cartItems, setCartItems] = useState([
    { id: 1, name: 'Fishing Rod Pro', price: 750, quantity: 2, seller: 'Maria Cruz', image: '🎣' },
    { id: 2, name: 'Premium Hooks Set', price: 150, quantity: 5, seller: 'Pedro Reyes', image: '🪝' },
  ]);
  const [couponCode, setCouponCode] = useState('');

  const updateQuantity = (itemId, newQuantity) => {
    if (newQuantity < 1) return;
    setCartItems(cartItems.map(item => 
      item.id === itemId ? {...item, quantity: newQuantity} : item
    ));
  };

  const removeItem = (itemId) => {
    setCartItems(cartItems.filter(item => item.id !== itemId));
  };

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shipping = subtotal > 1000 ? 0 : 50;
  const total = subtotal + shipping;

  const contentStyle = {
    marginLeft: '250px',
    padding: '30px',
    flex: 1,
    backgroundColor: 'var(--bg-light)',
    minHeight: '100vh'
  };

  if (cartItems.length === 0) {
    return (
      <div style={{ display: 'flex' }}>
        <Sidebar role="customer" />
        <div style={contentStyle}>
          <div className="empty-state">
            <div className="empty-state-icon">🛒</div>
            <h3>Your cart is empty</h3>
            <p>Looks like you haven't added any items yet</p>
            <button className="btn btn-primary" onClick={() => window.location.href = '/customer/shop'}>
              Start Shopping
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex' }}>
      <Sidebar role="customer" />
      <div style={contentStyle}>
        <h1 className="text-3xl font-bold mb-4" style={{ color: 'var(--primary-color)' }}>
          Shopping Cart 🛒
        </h1>

        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '25px' }}>
          {/* Cart Items */}
          <div className="card">
            {cartItems.map(item => (
              <div key={item.id} className="flex items-center" style={{ 
                padding: '20px',
                borderBottom: '1px solid var(--border-color)'
              }}>
                <div style={{ 
                  width: '60px',
                  height: '60px',
                  backgroundColor: '#f0f0f0',
                  borderRadius: 'var(--border-radius-md)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '30px',
                  marginRight: '20px'
                }}>
                  {item.image}
                </div>
                <div style={{ flex: 2 }}>
                  <h3 className="font-semibold">{item.name}</h3>
                  <p className="text-sm text-light">by {item.seller}</p>
                </div>
                <div style={{ flex: 1 }}>
                  <p className="font-bold" style={{ color: 'var(--primary-color)' }}>
                    ₱{item.price}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button 
                    className="btn btn-outline btn-sm"
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  >-</button>
                  <span className="font-semibold">{item.quantity}</span>
                  <button 
                    className="btn btn-outline btn-sm"
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  >+</button>
                </div>
                <button 
                  className="btn btn-danger btn-sm" 
                  style={{ marginLeft: '15px' }}
                  onClick={() => removeItem(item.id)}
                >
                  🗑️
                </button>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="card">
            <h2 className="text-xl font-bold mb-4">Order Summary</h2>
            
            <div className="flex justify-between mb-2">
              <span className="text-light">Subtotal</span>
              <span className="font-semibold">₱{subtotal.toLocaleString()}</span>
            </div>
            <div className="flex justify-between mb-2">
              <span className="text-light">Shipping</span>
              <span className="font-semibold">{shipping === 0 ? 'Free' : `₱${shipping}`}</span>
            </div>
            <div className="flex justify-between mb-4" style={{ 
              borderTop: '1px solid var(--border-color)',
              paddingTop: '15px',
              fontSize: '18px'
            }}>
              <span className="font-bold">Total</span>
              <span className="font-bold" style={{ color: 'var(--primary-color)' }}>
                ₱{total.toLocaleString()}
              </span>
            </div>

            <div className="flex gap-2 mb-4">
              <input
                type="text"
                className="form-control"
                placeholder="Coupon code"
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value)}
              />
              <button className="btn btn-outline">Apply</button>
            </div>

            <button className="btn btn-primary" style={{ width: '100%', padding: '15px' }}>
              Proceed to Checkout
            </button>

            <p className="text-center text-sm text-light mt-3">
              🔒 Secure checkout powered by TackleNearMe
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;