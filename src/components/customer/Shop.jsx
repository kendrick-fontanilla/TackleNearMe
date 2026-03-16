import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../common/Sidebar';

const Shop = () => {
  const navigate = useNavigate();
  const [products] = useState([
    { 
      id: 1, 
      name: 'Fishing Rod Pro', 
      price: 750, 
      seller: 'Maria Cruz', 
      rating: 4.5, 
      sold: 234, 
      stock: 45, 
      image: '🎣', 
      category: 'Rods',
      description: 'Professional fishing rod, 6ft length'
    },
    { 
      id: 2, 
      name: 'Premium Hooks Set', 
      price: 150, 
      seller: 'Pedro Reyes', 
      rating: 4.8, 
      sold: 189, 
      stock: 120, 
      image: '🪝', 
      category: 'Hooks',
      description: 'Set of 50 premium fishing hooks'
    },
    { 
      id: 3, 
      name: 'Tackle Box Deluxe', 
      price: 300, 
      seller: 'Ana Lopez', 
      rating: 4.3, 
      sold: 156, 
      stock: 30, 
      image: '📦', 
      category: 'Tackle',
      description: 'Large tackle box with compartments'
    },
    { 
      id: 4, 
      name: 'Fishing Reel XT', 
      price: 1200, 
      seller: 'Mike Reyes', 
      rating: 4.7, 
      sold: 98, 
      stock: 25, 
      image: '⚙️', 
      category: 'Reels',
      description: 'High-speed fishing reel'
    },
    { 
      id: 5, 
      name: 'Nylon Line 100m', 
      price: 150, 
      seller: 'Maria Cruz', 
      rating: 4.6, 
      sold: 143, 
      stock: 200, 
      image: '🧵', 
      category: 'Lines',
      description: 'Strong nylon fishing line, 100m'
    },
  ]);

  const [searchTerm, setSearchTerm] = useState('');

  const addToCart = (product) => {
    try {
      // Get existing cart from localStorage
      const existingCart = JSON.parse(localStorage.getItem('cart')) || [];
      
      console.log('Adding product:', product); // Debug log
      
      // Check if product already exists in cart
      const existingItemIndex = existingCart.findIndex(item => 
        item.id === product.id && item.id !== undefined
      );
      
      let updatedCart;
      
      if (existingItemIndex !== -1) {
        // Update quantity if product exists
        updatedCart = [...existingCart];
        updatedCart[existingItemIndex] = {
          ...updatedCart[existingItemIndex],
          quantity: (updatedCart[existingItemIndex].quantity || 1) + 1
        };
        console.log('Updated existing product quantity');
      } else {
        // Add new product with all necessary fields
        const cartItem = {
          id: product.id,
          name: product.name,
          price: product.price,
          seller: product.seller,
          image: product.image,
          quantity: 1,
          addedAt: new Date().toISOString()
        };
        updatedCart = [...existingCart, cartItem];
        console.log('Added new product to cart');
      }
      
      // Save back to localStorage
      localStorage.setItem('cart', JSON.stringify(updatedCart));
      
      // Verify save was successful
      const savedCart = JSON.parse(localStorage.getItem('cart'));
      console.log('Cart after save:', savedCart);
      
      // Show success message
      alert(`✅ ${product.name} added to cart!`);
      
    } catch (error) {
      console.error('Error adding to cart:', error);
      alert('❌ Failed to add item to cart. Please try again.');
    }
  };

  const contentStyle = {
    marginLeft: '250px',
    padding: '30px',
    flex: 1,
    backgroundColor: '#f5f6fa',
    minHeight: '100vh'
  };

  const productGridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
    gap: '25px',
    marginTop: '30px'
  };

  const productCardStyle = {
    background: 'white',
    borderRadius: '10px',
    overflow: 'hidden',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
    transition: 'transform 0.3s, boxShadow 0.3s',
    cursor: 'pointer'
  };

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.seller.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div style={{ display: 'flex' }}>
      <Sidebar role="customer" />
      <div style={contentStyle}>
        <h1 style={{ color: '#1e3c72', marginBottom: '10px' }}>Fishing Tackle Shop 🎣</h1>
        <p style={{ color: '#666', marginBottom: '30px' }}>Find the best fishing gear for your next adventure</p>

        {/* Search Bar */}
        <div style={{ display: 'flex', gap: '10px', marginBottom: '30px' }}>
          <input
            type="text"
            placeholder="Search by product name, category, or seller..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              flex: 1,
              padding: '15px',
              border: '2px solid #e0e0e0',
              borderRadius: '8px',
              fontSize: '16px'
            }}
          />
          <button style={{
            padding: '15px 30px',
            backgroundColor: '#1e3c72',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer'
          }}>
            Search
          </button>
        </div>

        {/* Results count */}
        <p style={{ marginBottom: '15px', color: '#666' }}>
          Found {filteredProducts.length} products
        </p>

        {/* Products Grid */}
        <div style={productGridStyle}>
          {filteredProducts.map(product => (
            <div 
              key={product.id} 
              style={productCardStyle}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-5px)';
                e.currentTarget.style.boxShadow = '0 10px 20px rgba(0,0,0,0.15)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
              }}
            >
              <div style={{
                height: '200px',
                background: 'linear-gradient(135deg, #f5f7fa, #e4e8f0)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '60px',
                position: 'relative'
              }}>
                {product.image}
                {product.stock < 10 && (
                  <span style={{
                    position: 'absolute',
                    top: '10px',
                    right: '10px',
                    backgroundColor: '#e74c3c',
                    color: 'white',
                    padding: '5px 10px',
                    borderRadius: '15px',
                    fontSize: '12px'
                  }}>
                    Low Stock
                  </span>
                )}
              </div>
              <div style={{ padding: '20px' }}>
                <h3 style={{ margin: '0 0 5px 0', fontSize: '18px' }}>{product.name}</h3>
                <p style={{ color: '#666', fontSize: '13px', marginBottom: '10px' }}>
                  by {product.seller} • {product.category}
                </p>
                <div style={{ color: '#ffc107', marginBottom: '10px', fontSize: '14px' }}>
                  {'⭐'.repeat(Math.floor(product.rating))}
                  <span style={{ color: '#666', marginLeft: '5px' }}>
                    ({product.sold} sold)
                  </span>
                </div>
                <div style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  alignItems: 'center',
                  marginBottom: '15px'
                }}>
                  <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#1e3c72', margin: 0 }}>
                    ₱{product.price}
                  </p>
                  <p style={{ 
                    margin: 0, 
                    color: product.stock > 0 ? '#27ae60' : '#e74c3c',
                    fontSize: '14px'
                  }}>
                    {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
                  </p>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation(); // Prevent any parent click events
                    addToCart(product);
                  }}
                  disabled={product.stock === 0}
                  style={{
                    width: '100%',
                    padding: '12px',
                    backgroundColor: product.stock > 0 ? '#4CAF50' : '#95a5a6',
                    color: 'white',
                    border: 'none',
                    borderRadius: '5px',
                    cursor: product.stock > 0 ? 'pointer' : 'not-allowed',
                    fontSize: '16px',
                    fontWeight: '500',
                    transition: 'background-color 0.3s'
                  }}
                  onMouseEnter={(e) => {
                    if (product.stock > 0) {
                      e.currentTarget.style.backgroundColor = '#45a049';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (product.stock > 0) {
                      e.currentTarget.style.backgroundColor = '#4CAF50';
                    }
                  }}
                >
                  {product.stock > 0 ? '🛒 Add to Cart' : '❌ Out of Stock'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Shop;