import React from 'react';
import Sidebar from '../common/Sidebar';

const CustomerDashboard = () => {
  return (
    <div style={{ display: 'flex' }}>
      <Sidebar role="customer" />
      <div style={{ marginLeft: '250px', padding: '30px', flex: 1 }}>
        <h1>Customer Dashboard</h1>
        <p>Welcome to your customer dashboard!</p>
      </div>
    </div>
  );
};

export default CustomerDashboard;