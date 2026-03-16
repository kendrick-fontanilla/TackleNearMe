import React, { useState, useEffect } from 'react';
import Sidebar from '../common/Sidebar';

const SellerDashboard = () => {
  const [stats, setStats] = useState({
    totalProducts: 0,
    totalOrders: 0,
    pendingOrders: 0,
    revenue: 0,
    lowStock: 0
  });

  const [recentOrders, setRecentOrders] = useState([]);
  const [topProducts, setTopProducts] = useState([]);

  useEffect(() => {
    // Mock data - in real app, fetch from API
    setStats({
      totalProducts: 45,
      totalOrders: 128,
      pendingOrders: 12,
      revenue: 156780,
      lowStock: 5
    });

    setRecentOrders([
      { id: 'ORD123', customer: 'John Santos', product: 'Fishing Rod Pro', quantity: 2, total: 1500, status: 'pending', date: '2024-03-15' },
      { id: 'ORD124', customer: 'Maria Cruz', product: 'Premium Hooks Set', quantity: 5, total: 750, status: 'completed', date: '2024-03-15' },
      { id: 'ORD125', customer: 'Pedro Reyes', product: 'Tackle Box Deluxe', quantity: 1, total: 300, status: 'processing', date: '2024-03-14' },
      { id: 'ORD126', customer: 'Ana Lopez', product: 'Fishing Reel XT', quantity: 1, total: 1200, status: 'pending', date: '2024-03-14' },
      { id: 'ORD127', customer: 'Jose Villanueva', product: 'Nylon Line 100m', quantity: 3, total: 450, status: 'completed', date: '2024-03-13' }
    ]);

    setTopProducts([
      { name: 'Fishing Rod Pro', sales: 45, revenue: 33750, stock: 23 },
      { name: 'Premium Hooks Set', sales: 38, revenue: 5700, stock: 45 },
      { name: 'Nylon Line 100m', sales: 32, revenue: 4800, stock: 67 },
      { name: 'Fishing Reel XT', sales: 28, revenue: 33600, stock: 12 },
      { name: 'Tackle Box Deluxe', sales: 22, revenue: 6600, stock: 8 }
    ]);
  }, []);

  const contentStyle = {
    marginLeft: '250px',
    padding: '30px',
    flex: 1,
    backgroundColor: '#f5f6fa',
    minHeight: '100vh'
  };

  const headerStyle = {
    marginBottom: '30px'
  };

  const statsGridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
    gap: '20px',
    marginBottom: '30px'
  };

  const statCardStyle = {
    background: 'white',
    padding: '25px',
    borderRadius: '10px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
    display: 'flex',
    alignItems: 'center',
    transition: 'transform 0.3s, boxShadow 0.3s'
  };

  const statIconStyle = {
    fontSize: '40px',
    marginRight: '20px',
    width: '60px',
    height: '60px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f0f0f0',
    borderRadius: '50%'
  };

  const quickActionsStyle = {
    display: 'flex',
    gap: '15px',
    marginBottom: '30px'
  };

  const actionButtonStyle = {
    padding: '12px 24px',
    border: 'none',
    borderRadius: '8px',
    fontSize: '14px',
    fontWeight: '600',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    transition: 'all 0.3s'
  };

  const primaryButtonStyle = {
    ...actionButtonStyle,
    backgroundColor: '#1e3c72',
    color: 'white'
  };

  const secondaryButtonStyle = {
    ...actionButtonStyle,
    backgroundColor: 'white',
    color: '#1e3c72',
    border: '1px solid #1e3c72'
  };

  const dashboardGridStyle = {
    display: 'grid',
    gridTemplateColumns: '2fr 1fr',
    gap: '20px'
  };

  const cardStyle = {
    background: 'white',
    borderRadius: '10px',
    padding: '20px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
  };

  const tableStyle = {
    width: '100%',
    borderCollapse: 'collapse'
  };

  const thStyle = {
    textAlign: 'left',
    padding: '12px',
    backgroundColor: '#f8f9fa',
    color: '#2c3e50',
    borderBottom: '2px solid #dee2e6'
  };

  const tdStyle = {
    padding: '12px',
    borderBottom: '1px solid #dee2e6'
  };

  const statusBadgeStyle = (status) => {
    const baseStyle = {
      padding: '5px 10px',
      borderRadius: '15px',
      fontSize: '12px',
      fontWeight: '500',
      display: 'inline-block'
    };
    
    switch(status) {
      case 'pending':
        return { ...baseStyle, backgroundColor: '#fff3cd', color: '#856404' };
      case 'processing':
        return { ...baseStyle, backgroundColor: '#cce5ff', color: '#004085' };
      case 'completed':
        return { ...baseStyle, backgroundColor: '#d4edda', color: '#155724' };
      default:
        return baseStyle;
    }
  };

  const productItemStyle = {
    display: 'flex',
    alignItems: 'center',
    padding: '15px',
    borderBottom: '1px solid #eee'
  };

  const productRankStyle = {
    width: '30px',
    height: '30px',
    backgroundColor: '#1e3c72',
    color: 'white',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: 'bold',
    marginRight: '15px'
  };

  return (
    <div style={{ display: 'flex' }}>
      <Sidebar role="seller" />
      <div style={contentStyle}>
        <div style={headerStyle}>
          <h1 style={{ color: '#1e3c72', margin: '0 0 10px 0' }}>Seller Dashboard</h1>
          <p style={{ color: '#666', margin: 0 }}>Welcome back! Here's your store performance.</p>
        </div>

        {/* Stats Grid */}
        <div style={statsGridStyle}>
          <div style={statCardStyle}>
            <div style={statIconStyle}>🎣</div>
            <div>
              <h3 style={{ margin: '0 0 5px 0', color: '#7f8c8d', fontSize: '14px' }}>Total Products</h3>
              <p style={{ margin: '0', fontSize: '28px', fontWeight: 'bold', color: '#2c3e50' }}>{stats.totalProducts}</p>
              <small style={{ color: '#95a5a6' }}>{stats.lowStock} low stock</small>
            </div>
          </div>

          <div style={statCardStyle}>
            <div style={statIconStyle}>📦</div>
            <div>
              <h3 style={{ margin: '0 0 5px 0', color: '#7f8c8d', fontSize: '14px' }}>Total Orders</h3>
              <p style={{ margin: '0', fontSize: '28px', fontWeight: 'bold', color: '#2c3e50' }}>{stats.totalOrders}</p>
              <small style={{ color: '#95a5a6' }}>{stats.pendingOrders} pending</small>
            </div>
          </div>

          <div style={statCardStyle}>
            <div style={statIconStyle}>💰</div>
            <div>
              <h3 style={{ margin: '0 0 5px 0', color: '#7f8c8d', fontSize: '14px' }}>Revenue</h3>
              <p style={{ margin: '0', fontSize: '28px', fontWeight: 'bold', color: '#2c3e50' }}>₱{stats.revenue.toLocaleString()}</p>
              <small style={{ color: '#95a5a6' }}>This month</small>
            </div>
          </div>

          <div style={statCardStyle}>
            <div style={statIconStyle}>⭐</div>
            <div>
              <h3 style={{ margin: '0 0 5px 0', color: '#7f8c8d', fontSize: '14px' }}>Rating</h3>
              <p style={{ margin: '0', fontSize: '28px', fontWeight: 'bold', color: '#2c3e50' }}>4.8</p>
              <small style={{ color: '#95a5a6' }}>From 89 reviews</small>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div style={quickActionsStyle}>
          <button style={primaryButtonStyle}>
            <span>➕</span> Add New Product
          </button>
          <button style={secondaryButtonStyle}>
            <span>📦</span> Process Orders
          </button>
          <button style={secondaryButtonStyle}>
            <span>📊</span> View Reports
          </button>
        </div>

        {/* Main Dashboard Grid */}
        <div style={dashboardGridStyle}>
          {/* Recent Orders */}
          <div style={cardStyle}>
            <h2 style={{ margin: '0 0 20px 0', color: '#2c3e50' }}>Recent Orders</h2>
            <div style={{ overflowX: 'auto' }}>
              <table style={tableStyle}>
                <thead>
                  <tr>
                    <th style={thStyle}>Order ID</th>
                    <th style={thStyle}>Customer</th>
                    <th style={thStyle}>Product</th>
                    <th style={thStyle}>Qty</th>
                    <th style={thStyle}>Total</th>
                    <th style={thStyle}>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {recentOrders.map((order) => (
                    <tr key={order.id}>
                      <td style={tdStyle}>{order.id}</td>
                      <td style={tdStyle}>{order.customer}</td>
                      <td style={tdStyle}>{order.product}</td>
                      <td style={tdStyle}>{order.quantity}</td>
                      <td style={tdStyle}>₱{order.total}</td>
                      <td style={tdStyle}>
                        <span style={statusBadgeStyle(order.status)}>
                          {order.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div style={{ marginTop: '20px', textAlign: 'right' }}>
              <button style={{ ...secondaryButtonStyle, padding: '8px 16px' }}>
                View All Orders →
              </button>
            </div>
          </div>

          {/* Top Products */}
          <div style={cardStyle}>
            <h2 style={{ margin: '0 0 20px 0', color: '#2c3e50' }}>Top Products</h2>
            <div>
              {topProducts.map((product, index) => (
                <div key={index} style={productItemStyle}>
                  <div style={productRankStyle}>{index + 1}</div>
                  <div style={{ flex: 1 }}>
                    <h4 style={{ margin: '0 0 5px 0', color: '#333' }}>{product.name}</h4>
                    <p style={{ margin: 0, color: '#666', fontSize: '12px' }}>
                      Sales: {product.sales} units | Stock: {product.stock}
                    </p>
                  </div>
                  <div style={{ fontWeight: 'bold', color: '#27ae60' }}>
                    ₱{product.revenue.toLocaleString()}
                  </div>
                </div>
              ))}
            </div>
            <div style={{ marginTop: '20px' }}>
              <button style={{ ...secondaryButtonStyle, padding: '8px 16px', width: '100%' }}>
                Manage Products
              </button>
            </div>
          </div>
        </div>

        {/* Low Stock Alert */}
        {stats.lowStock > 0 && (
          <div style={{
            marginTop: '20px',
            padding: '15px',
            backgroundColor: '#fff3cd',
            border: '1px solid #ffeeba',
            borderRadius: '5px',
            color: '#856404'
          }}>
            <strong>⚠️ Low Stock Alert:</strong> You have {stats.lowStock} products running low on stock. 
            <button style={{
              marginLeft: '15px',
              padding: '5px 10px',
              backgroundColor: '#856404',
              color: 'white',
              border: 'none',
              borderRadius: '3px',
              cursor: 'pointer'
            }}>View Products</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default SellerDashboard;