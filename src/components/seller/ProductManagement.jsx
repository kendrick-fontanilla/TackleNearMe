import React, { useState, useEffect } from 'react';
import Sidebar from '../common/Sidebar';

const ProductManagement = () => {
  const [products, setProducts] = useState([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    price: '',
    stock: '',
    description: ''
  });

  useEffect(() => {
    // Mock data
    setProducts([
      { id: 1, name: 'Fishing Rod Pro', category: 'Rods', price: 750, stock: 23, sales: 45, status: 'active', image: '🎣' },
      { id: 2, name: 'Premium Hooks Set', category: 'Hooks', price: 150, stock: 45, sales: 38, status: 'active', image: '🪝' },
      { id: 3, name: 'Tackle Box Deluxe', category: 'Tackle', price: 300, stock: 8, sales: 22, status: 'active', image: '📦' },
      { id: 4, name: 'Nylon Line 100m', category: 'Lines', price: 150, stock: 67, sales: 32, status: 'active', image: '🧵' },
      { id: 5, name: 'Fishing Reel XT', category: 'Reels', price: 1200, stock: 12, sales: 28, status: 'inactive', image: '⚙️' },
      { id: 6, name: 'Lure Collection 5pcs', category: 'Lures', price: 450, stock: 34, sales: 18, status: 'active', image: '🐟' },
      { id: 7, name: 'Fishing Net', category: 'Accessories', price: 250, stock: 15, sales: 12, status: 'active', image: '🥅' },
      { id: 8, name: 'Tackle Bag', category: 'Tackle', price: 550, stock: 9, sales: 15, status: 'active', image: '🎒' }
    ]);
  }, []);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingProduct) {
      // Update product
      setProducts(products.map(p => 
        p.id === editingProduct.id ? {...p, ...formData, price: Number(formData.price), stock: Number(formData.stock)} : p
      ));
      alert('Product updated successfully!');
    } else {
      // Add new product
      const newProduct = {
        ...formData,
        id: products.length + 1,
        sales: 0,
        status: 'active',
        image: '🆕',
        price: Number(formData.price),
        stock: Number(formData.stock)
      };
      setProducts([...products, newProduct]);
      alert('Product added successfully!');
    }
    setShowAddForm(false);
    setEditingProduct(null);
    setFormData({ name: '', category: '', price: '', stock: '', description: '' });
  };

  const handleEdit = (product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      category: product.category,
      price: product.price.toString(),
      stock: product.stock.toString(),
      description: product.description || ''
    });
    setShowAddForm(true);
  };

  const handleDelete = (productId) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      setProducts(products.filter(p => p.id !== productId));
      alert('Product deleted successfully!');
    }
  };

  const handleStatusToggle = (productId) => {
    setProducts(products.map(p => 
      p.id === productId ? {...p, status: p.status === 'active' ? 'inactive' : 'active'} : p
    ));
  };

  const contentStyle = {
    marginLeft: '250px',
    padding: '30px',
    flex: 1,
    backgroundColor: '#f5f6fa',
    minHeight: '100vh'
  };

  const headerStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '30px'
  };

  const addButtonStyle = {
    padding: '12px 24px',
    backgroundColor: '#1e3c72',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    fontSize: '14px',
    fontWeight: '600',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: '8px'
  };

  const tableStyle = {
    width: '100%',
    borderCollapse: 'collapse',
    backgroundColor: 'white',
    borderRadius: '10px',
    overflow: 'hidden',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
  };

  const thStyle = {
    textAlign: 'left',
    padding: '15px',
    backgroundColor: '#1e3c72',
    color: 'white'
  };

  const tdStyle = {
    padding: '15px',
    borderBottom: '1px solid #dee2e6'
  };

  const statusToggleStyle = (status) => ({
    padding: '5px 15px',
    border: 'none',
    borderRadius: '15px',
    cursor: 'pointer',
    backgroundColor: status === 'active' ? '#d4edda' : '#f8d7da',
    color: status === 'active' ? '#155724' : '#721c24',
    fontWeight: '500'
  });

  const actionButtonStyle = {
    padding: '5px 10px',
    margin: '0 5px',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    fontSize: '16px'
  };

  const modalOverlayStyle = {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.5)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000
  };

  const modalContentStyle = {
    backgroundColor: 'white',
    padding: '30px',
    borderRadius: '10px',
    width: '90%',
    maxWidth: '500px',
    maxHeight: '90vh',
    overflowY: 'auto'
  };

  const inputStyle = {
    width: '100%',
    padding: '10px',
    border: '1px solid #ddd',
    borderRadius: '5px',
    fontSize: '14px'
  };

  const lowStockStyle = {
    color: '#e74c3c',
    fontWeight: 'bold'
  };

  return (
    <div style={{ display: 'flex' }}>
      <Sidebar role="seller" />
      <div style={contentStyle}>
        <div style={headerStyle}>
          <div>
            <h1 style={{ color: '#1e3c72', margin: '0 0 10px 0' }}>Product Management</h1>
            <p style={{ color: '#666', margin: 0 }}>Add, edit, and manage your products</p>
          </div>
          <button 
            style={addButtonStyle}
            onClick={() => {
              setEditingProduct(null);
              setFormData({ name: '', category: '', price: '', stock: '', description: '' });
              setShowAddForm(true);
            }}
          >
            <span>➕</span> Add New Product
          </button>
        </div>

        {/* Products Table */}
        <div style={{ overflowX: 'auto' }}>
          <table style={tableStyle}>
            <thead>
              <tr>
                <th style={thStyle}>Image</th>
                <th style={thStyle}>Product</th>
                <th style={thStyle}>Category</th>
                <th style={thStyle}>Price</th>
                <th style={thStyle}>Stock</th>
                <th style={thStyle}>Sales</th>
                <th style={thStyle}>Status</th>
                <th style={thStyle}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map(product => (
                <tr key={product.id}>
                  <td style={tdStyle}>
                    <div style={{ fontSize: '30px' }}>{product.image}</div>
                  </td>
                  <td style={tdStyle}>{product.name}</td>
                  <td style={tdStyle}>{product.category}</td>
                  <td style={tdStyle}>₱{product.price}</td>
                  <td style={{
                    ...tdStyle,
                    ...(product.stock < 10 ? lowStockStyle : {})
                  }}>
                    {product.stock}
                    {product.stock < 10 && <span style={{ marginLeft: '5px' }}>⚠️</span>}
                  </td>
                  <td style={tdStyle}>{product.sales}</td>
                  <td style={tdStyle}>
                    <button 
                      style={statusToggleStyle(product.status)}
                      onClick={() => handleStatusToggle(product.id)}
                    >
                      {product.status}
                    </button>
                  </td>
                  <td style={tdStyle}>
                    <button 
                      style={{...actionButtonStyle, backgroundColor: '#cce5ff', color: '#004085'}}
                      onClick={() => handleEdit(product)}
                      title="Edit"
                    >
                      ✏️
                    </button>
                    <button 
                      style={{...actionButtonStyle, backgroundColor: '#f8d7da', color: '#721c24'}}
                      onClick={() => handleDelete(product.id)}
                      title="Delete"
                    >
                      🗑️
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Add/Edit Product Modal */}
        {showAddForm && (
          <div style={modalOverlayStyle}>
            <div style={modalContentStyle}>
              <h2 style={{ color: '#1e3c72', marginBottom: '20px' }}>
                {editingProduct ? 'Edit Product' : 'Add New Product'}
              </h2>
              <form onSubmit={handleSubmit}>
                <div style={{ marginBottom: '15px' }}>
                  <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>
                    Product Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    style={inputStyle}
                    required
                  />
                </div>

                <div style={{ marginBottom: '15px' }}>
                  <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>
                    Category *
                  </label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleInputChange}
                    style={inputStyle}
                    required
                  >
                    <option value="">Select Category</option>
                    <option value="Rods">Rods</option>
                    <option value="Reels">Reels</option>
                    <option value="Lines">Lines</option>
                    <option value="Hooks">Hooks</option>
                    <option value="Lures">Lures</option>
                    <option value="Tackle">Tackle</option>
                    <option value="Accessories">Accessories</option>
                  </select>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '15px' }}>
                  <div>
                    <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>
                      Price (₱) *
                    </label>
                    <input
                      type="number"
                      name="price"
                      value={formData.price}
                      onChange={handleInputChange}
                      style={inputStyle}
                      min="0"
                      required
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>
                      Stock *
                    </label>
                    <input
                      type="number"
                      name="stock"
                      value={formData.stock}
                      onChange={handleInputChange}
                      style={inputStyle}
                      min="0"
                      required
                    />
                  </div>
                </div>

                <div style={{ marginBottom: '20px' }}>
                  <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>
                    Description
                  </label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    style={{...inputStyle, minHeight: '80px', resize: 'vertical'}}
                  />
                </div>

                <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
                  <button
                    type="submit"
                    style={{
                      padding: '10px 20px',
                      backgroundColor: '#1e3c72',
                      color: 'white',
                      border: 'none',
                      borderRadius: '5px',
                      cursor: 'pointer'
                    }}
                  >
                    {editingProduct ? 'Update Product' : 'Add Product'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowAddForm(false);
                      setEditingProduct(null);
                    }}
                    style={{
                      padding: '10px 20px',
                      backgroundColor: '#6c757d',
                      color: 'white',
                      border: 'none',
                      borderRadius: '5px',
                      cursor: 'pointer'
                    }}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductManagement;