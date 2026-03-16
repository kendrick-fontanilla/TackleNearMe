import React from 'react';
import Sidebar from '../common/Sidebar';

const SellerDashboard = () => {
  return (
    <div style={{ display: 'flex' }}>
      <Sidebar role="seller" />
      <div style={{ marginLeft: '250px', padding: '30px', flex: 1 }}>
        <h1>Seller Dashboard</h1>
        <p>Welcome to your seller dashboard!</p>
      </div>
    </div>
  );
};

export default SellerDashboard;