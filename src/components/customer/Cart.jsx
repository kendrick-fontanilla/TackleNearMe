import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../common/Sidebar';

const Cart = () => {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([]);
  const [couponCode, setCouponCode] = useState('');
  const [loading, setLoading] = useState(true);

  // Load cart when component mounts
  useEffect(() => {
    loadCart();
  }, []);

  const loadCart = () => {
    try {
      const cart = JSON.parse(localStorage.getItem('cart')) || [];
      console.log('Loaded cart:', cart); // Debug log
      setCartItems(cart);
    } catch (error) {
      console.error('Error loading cart:', error);
      setCartItems([]);
    } finally {
      setLoading(false);
    }
  };

  const updateQuantity = (itemId, newQuantity) => {
    if (newQuantity < 1) {
      removeItem(itemId);
      return;
    }
    
    const updatedCart = cartItems.map(item => {
      if (item.id === itemId) {
        return { ...item, quantity: newQuantity };
      }
      return item;
    });
    
    setCartItems(updatedCart);
    localStorage.setItem('cart', JSON.stringify(updatedCart));
  };

  const removeItem = (itemId) => {
    const updatedCart = cartItems.filter(item => item.id !== itemId);
    setCartItems(updatedCart);
    localStorage.setItem('cart', JSON.stringify(updatedCart));
  };

  const clearCart = () => {
    if (window.confirm('Clear all items from cart?')) {
      setCartItems([]);
      localStorage.removeItem('cart');
    }
  };

  // Calculate totals
  const subtotal = cartItems.reduce((sum, item) => {
    const price = parseFloat(item.price) || 0;
    const quantity = parseInt(item.quantity) || 1;
    return sum + (price * quantity);
  }, 0);
  
  const shipping = subtotal > 1000 ? 0 : 50;
  const total = subtotal + shipping;

  const contentStyle = {
    marginLeft: '250px',
    padding: '30px',
    flex: 1,
    backgroundColor: '#f5f6fa',
    minHeight: '100vh'
  };

  if (loading) {
    return (
      <div style={{ display: 'flex' }}>
        <Sidebar role="customer" />
        <div style={contentStyle}>
          <div style={{ textAlign: 'center', padding: '50px' }}>
            Loading cart...
          </div>
        </div>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div style={{ display: 'flex' }}>
        <Sidebar role="customer" />
        <div style={contentStyle}>
          <div style={{
            textAlign: 'center',
            padding: '60px 20px',
            background: 'white',
            borderRadius: '10px',
            boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
          }}>
            <div style={{ fontSize: '80px', marginBottom: '20px' }}>🛒</div>
            <h2 style={{ marginBottom: '10px', color: '#2c3e50' }}>Your cart is empty</h2>
            <p style={{ color: '#666', marginBottom: '30px' }}>
              Looks like you haven't added any fishing gear yet
            </p>
            <button
              onClick={() => navigate('/customer/shop')}
              style={{
                padding: '15px 40px',
                backgroundColor: '#1e3c72',
                color: 'white',
                border: 'none',
                borderRadius: '5px',
                cursor: 'pointer',
                fontSize: '16px'
              }}
            >
              🎣 Start Shopping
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
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          marginBottom: '30px' 
        }}>
          <div>
            <h1 style={{ color: '#1e3c72', margin: '0 0 10px 0' }}>Shopping Cart 🛒</h1>
            <p style={{ color: '#666', margin: 0 }}>
              You have {cartItems.length} item{cartItems.length !== 1 ? 's' : ''} in your cart
            </p>
          </div>
          <button
            onClick={clearCart}
            style={{
              padding: '10px 20px',
              backgroundColor: '#e74c3c',
              color: 'white',
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer'
            }}
          >
            🗑️ Clear Cart
          </button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '25px' }}>
          {/* Cart Items */}
          <div style={{ background: 'white', borderRadius: '10px', padding: '20px' }}>
            {cartItems.map((item, index) => (
              <div 
                key={item.id || index} 
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  padding: '20px',
                  borderBottom: index < cartItems.length - 1 ? '1px solid #eee' : 'none'
                }}
              >
                <div style={{
                  width: '70px',
                  height: '70px',
                  background: '#f0f0f0',
                  borderRadius: '10px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '35px',
                  marginRight: '20px'
                }}>
                  {item.image || '🎣'}
                </div>
                
                <div style={{ flex: 2 }}>
                  <h3 style={{ margin: '0 0 5px 0', fontSize: '16px' }}>{item.name}</h3>
                  <p style={{ color: '#666', fontSize: '13px', margin: 0 }}>
                    by {item.seller || 'Unknown Seller'}
                  </p>
                  <p style={{ 
                    color: '#1e3c72', 
                    fontWeight: 'bold', 
                    fontSize: '16px', 
                    margin: '5px 0 0 0' 
                  }}>
                    ₱{parseFloat(item.price).toLocaleString()} each
                  </p>
                </div>
                
                <div style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '10px',
                  marginRight: '20px'
                }}>
                  <button
                    onClick={() => updateQuantity(item.id, (item.quantity || 1) - 1)}
                    style={{
                      width: '35px',
                      height: '35px',
                      border: '1px solid #ddd',
                      background: 'white',
                      borderRadius: '5px',
                      cursor: 'pointer',
                      fontSize: '18px'
                    }}
                  >-</button>
                  <span style={{ 
                    minWidth: '30px', 
                    textAlign: 'center',
                    fontWeight: 'bold',
                    fontSize: '16px'
                  }}>
                    {item.quantity || 1}
                  </span>
                  <button
                    onClick={() => updateQuantity(item.id, (item.quantity || 1) + 1)}
                    style={{
                      width: '35px',
                      height: '35px',
                      border: '1px solid #ddd',
                      background: 'white',
                      borderRadius: '5px',
                      cursor: 'pointer',
                      fontSize: '18px'
                    }}
                  >+</button>
                </div>
                
                <div style={{ 
                  minWidth: '100px', 
                  textAlign: 'right',
                  marginRight: '15px'
                }}>
                  <p style={{ 
                    fontWeight: 'bold', 
                    color: '#1e3c72',
                    fontSize: '18px',
                    margin: 0
                  }}>
                    ₱{((item.price || 0) * (item.quantity || 1)).toLocaleString()}
                  </p>
                </div>
                
                <button
                  onClick={() => removeItem(item.id)}
                  style={{
                    background: 'none',
                    border: 'none',
                    fontSize: '20px',
                    cursor: 'pointer',
                    color: '#e74c3c',
                    padding: '5px'
                  }}
                  title="Remove item"
                >
                  🗑️
                </button>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div style={{ 
            background: 'white', 
            borderRadius: '10px', 
            padding: '25px',
            height: 'fit-content',
            boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
          }}>
            <h2 style={{ margin: '0 0 20px 0', color: '#1e3c72' }}>Order Summary</h2>
            
            <div style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              marginBottom: '15px',
              paddingBottom: '15px',
              borderBottom: '1px solid #eee'
            }}>
              <span style={{ color: '#666' }}>Subtotal ({cartItems.length} items)</span>
              <span style={{ fontWeight: 'bold' }}>₱{subtotal.toLocaleString()}</span>
            </div>
            
            <div style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              marginBottom: '15px',
              paddingBottom: '15px',
              borderBottom: '1px solid #eee'
            }}>
              <span style={{ color: '#666' }}>Shipping</span>
              <span style={{ fontWeight: 'bold' }}>
                {shipping === 0 ? 'FREE' : `₱${shipping}`}
              </span>
            </div>
            
            <div style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              marginBottom: '20px',
              fontSize: '20px'
            }}>
              <span style={{ fontWeight: 'bold' }}>Total</span>
              <span style={{ fontWeight: 'bold', color: '#1e3c72' }}>
                ₱{total.toLocaleString()}
              </span>
            </div>

            <div style={{ 
              display: 'flex', 
              gap: '10px', 
              marginBottom: '20px' 
            }}>
              <input
                type="text"
                placeholder="Coupon code"
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value)}
                style={{
                  flex: 1,
                  padding: '12px',
                  border: '1px solid #ddd',
                  borderRadius: '5px',
                  fontSize: '14px'
                }}
              />
              <button style={{
                padding: '12px 20px',
                backgroundColor: '#1e3c72',
                color: 'white',
                border: 'none',
                borderRadius: '5px',
                cursor: 'pointer'
              }}>
                Apply
              </button>
            </div>

            <button style={{
              width: '100%',
              padding: '15px',
              backgroundColor: '#4CAF50',
              color: 'white',
              border: 'none',
              borderRadius: '5px',
              fontSize: '16px',
              fontWeight: 'bold',
              cursor: 'pointer',
              marginBottom: '10px'
            }}>
              Proceed to Checkout
            </button>

            <button 
              onClick={() => navigate('/customer/shop')}
              style={{
                width: '100%',
                padding: '15px',
                backgroundColor: 'transparent',
                color: '#1e3c72',
                border: '2px solid #1e3c72',
                borderRadius: '5px',
                fontSize: '16px',
                cursor: 'pointer'
              }}
            >
              Continue Shopping
            </button>

            <p style={{ 
              textAlign: 'center', 
              color: '#666', 
              fontSize: '12px', 
              marginTop: '15px' 
            }}>
              🔒 Secure checkout powered by TackleNearMe
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;