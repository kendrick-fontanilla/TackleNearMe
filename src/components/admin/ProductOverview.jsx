import React from 'react';
import Sidebar from '../common/Sidebar';

const ProductOverview = () => {
  const contentStyle = {
    marginLeft: '250px',
    padding: '30px',
    flex: 1,
    backgroundColor: '#f5f6fa',
    minHeight: '100vh'
  };

  return (
    <div style={{ display: 'flex' }}>
      <Sidebar role="admin" />
      <div style={contentStyle}>
        <h1 style={{ color: '#1e3c72' }}>Product Overview</h1>
        <p style={{ color: '#666', marginBottom: '30px' }}>View all products across sellers</p>
        
        <div style={{ background: 'white', borderRadius: '10px', padding: '20px' }}>
          <p>Product overview coming soon...</p>
        </div>
      </div>
    </div>
  );
};

export default ProductOverview;