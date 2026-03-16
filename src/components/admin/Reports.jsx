import React from 'react';
import Sidebar from '../common/Sidebar';

const Reports = () => {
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
        <h1 style={{ color: '#1e3c72' }}>Reports & Analytics</h1>
        <p style={{ color: '#666', marginBottom: '30px' }}>View sales and performance reports</p>
        
        <div style={{ background: 'white', borderRadius: '10px', padding: '20px' }}>
          <p>Reports coming soon...</p>
        </div>
      </div>
    </div>
  );
};

export default Reports;