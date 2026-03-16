import React, { useState } from 'react';
import Sidebar from '../common/Sidebar';
import '../../styles/global.css';

const Shop = () => {
  const [products] = useState([
    { id: 1, name: 'Fishing Rod Pro', price: 750, seller: 'Maria Cruz', rating: 4.5, sold: 234, stock: 45, image: '🎣', category: 'Rods' },
    { id: 2, name: 'Premium Hooks Set', price: 150, seller: 'Pedro Reyes', rating: 4.8, sold: 189, stock: 120, image: '🪝', category: 'Hooks' },
    { id: 3, name: 'Tackle Box Deluxe', price: 300, seller: 'Ana Lopez', rating: 4.3, sold: 156, stock: 30, image: '📦', category: 'Tackle' },
    { id: 4, name: 'Fishing Reel XT', price: 1200, seller: 'Mike Reyes', rating: 4.7, sold: 98, stock: 25, image: '⚙️', category: 'Reels' },
    { id: 5, name: 'Nylon Line 100m', price: 150, seller: 'Maria Cruz', rating: 4.6, sold: 143, stock: 200, image: '🧵', category: 'Lines' },
  ]);

  const [cart, setCart] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  const addToCart = (product) => {
    const existingItem = cart.find(item => item.id === product.id);
    if (existingItem) {
      setCart(cart.map(item => 
        item.id === product.id ? {...item, quantity: item.quantity + 1} : item
      ));
    } else {
      setCart([...cart, {...product, quantity: 1}]);
    }
    alert(`${product.name} added to cart!`);
  };

  const contentStyle = {
    marginLeft: '250px',
    padding: '30px',
    flex: 1,
    backgroundColor: 'var(--bg-light)',
    minHeight: '100vh'
  };

  return (
    <div style={{ display: 'flex' }}>
      <Sidebar role="customer" />
      <div style={contentStyle}>
        <h1 className="text-3xl font-bold mb-4" style={{ color: 'var(--primary-color)' }}>
          Fishing Tackle Shop 🎣
        </h1>

        {/* Search Bar */}
        <div className="search-bar">
          <input
            type="text"
            className="search-input"
            placeholder="Search for fishing gear..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button className="search-button">Search</button>
        </div>

        {/* Products Grid */}
        <div className="product-grid">
          {products
            .filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()))
            .map(product => (
              <div key={product.id} className="product-card">
                <div className="product-image">{product.image}</div>
                <div className="product-details">
                  <h3 className="product-title">{product.name}</h3>
                  <p className="product-seller">by {product.seller}</p>
                  <div className="product-rating">
                    {'⭐'.repeat(Math.floor(product.rating))}
                    <span>({product.sold} sold)</span>
                  </div>
                  <div className="product-price">₱{product.price}</div>
                  <button 
                    className="add-to-cart"
                    onClick={() => addToCart(product)}
                    disabled={product.stock === 0}
                  >
                    {product.stock > 0 ? 'Add to Cart 🛒' : 'Out of Stock'}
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