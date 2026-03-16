import React from 'react';
import Sidebar from '../common/Sidebar';

const AdminDashboard = () => {
  return (
    <div style={{ display: 'flex' }}>
      <Sidebar role="admin" />
      <div style={{ marginLeft: '250px', padding: '30px', flex: 1 }}>
        <h1>Admin Dashboard</h1>
        <p>Welcome to the admin panel!</p>
      </div>
    </div>
  );
};

export default AdminDashboard;