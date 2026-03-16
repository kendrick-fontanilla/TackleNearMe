import React, { useState, useEffect } from 'react';
import Sidebar from '../common/Sidebar';

const OrderManagement = () => {
  const [orders, setOrders] = useState([]);
  const [filter, setFilter] = useState('all');
  const [selectedOrder, setSelectedOrder] = useState(null);

  useEffect(() => {
    // Mock data
    setOrders([
      { 
        id: 'ORD123', 
        customer: 'John Santos', 
        email: 'john@email.com',
        address: '123 Main St, Manila',
        items: [
          { name: 'Fishing Rod Pro', qty: 2, price: 750 },
          { name: 'Premium Hooks Set', qty: 5, price: 150 }
        ], 
        total: 2250, 
        status: 'pending', 
        date: '2024-03-15',
        payment: 'GCash',
        paymentStatus: 'Paid'
      },
      { 
        id: 'ORD124', 
        customer: 'Maria Cruz', 
        email: 'maria@email.com',
        address: '456 Oak St, Quezon City',
        items: [
          { name: 'Tackle Box Deluxe', qty: 1, price: 300 }
        ], 
        total: 300, 
        status: 'processing', 
        date: '2024-03-15',
        payment: 'COD',
        paymentStatus: 'Pending'
      },
      { 
        id: 'ORD125', 
        customer: 'Pedro Reyes', 
        email: 'pedro@email.com',
        address: '789 Pine St, Cebu',
        items: [
          { name: 'Fishing Reel XT', qty: 1, price: 1200 },
          { name: 'Nylon Line 100m', qty: 2, price: 150 }
        ], 
        total: 1500, 
        status: 'completed', 
        date: '2024-03-14',
        payment: 'Card',
        paymentStatus: 'Paid'
      },
      { 
        id: 'ORD126', 
        customer: 'Ana Lopez', 
        email: 'ana@email.com',
        address: '321 Beach Rd, Davao',
        items: [
          { name: 'Lure Collection', qty: 2, price: 450 }
        ], 
        total: 900, 
        status: 'pending', 
        date: '2024-03-14',
        payment: 'GCash',
        paymentStatus: 'Paid'
      },
      { 
        id: 'ORD127', 
        customer: 'Jose Villanueva', 
        email: 'jose@email.com',
        address: '654 River St, Laguna',
        items: [
          { name: 'Fishing Net', qty: 1, price: 250 },
          { name: 'Tackle Bag', qty: 1, price: 550 }
        ], 
        total: 800, 
        status: 'cancelled', 
        date: '2024-03-13',
        payment: 'COD',
        paymentStatus: 'Unpaid'
      }
    ]);
  }, []);

  const handleStatusUpdate = (orderId, newStatus) => {
    setOrders(orders.map(order => 
      order.id === orderId ? {...order, status: newStatus} : order
    ));
    alert(`Order ${orderId} status updated to ${newStatus}`);
  };

  const getFilteredOrders = () => {
    if (filter === 'all') return orders;
    return orders.filter(o => o.status === filter);
  };

  const getStatusCount = (status) => {
    if (status === 'all') return orders.length;
    return orders.filter(o => o.status === status).length;
  };

  const contentStyle = {
    marginLeft: '250px',
    padding: '30px',
    flex: 1,
    backgroundColor: '#f5f6fa',
    minHeight: '100vh'
  };

  const summaryGridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '15px',
    marginBottom: '30px'
  };

  const summaryCardStyle = {
    background: 'white',
    padding: '20px',
    borderRadius: '10px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
    textAlign: 'center'
  };

  const filterTabsStyle = {
    display: 'flex',
    gap: '10px',
    marginBottom: '20px',
    borderBottom: '2px solid #dee2e6',
    paddingBottom: '10px'
  };

  const filterTabStyle = (isActive) => ({
    padding: '10px 20px',
    border: 'none',
    backgroundColor: isActive ? '#1e3c72' : 'transparent',
    color: isActive ? 'white' : '#666',
    borderRadius: '5px',
    cursor: 'pointer',
    fontWeight: isActive ? '600' : '400'
  });

  const orderCardStyle = {
    background: 'white',
    borderRadius: '10px',
    padding: '20px',
    marginBottom: '15px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
  };

  const orderHeaderStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '15px',
    paddingBottom: '10px',
    borderBottom: '1px solid #dee2e6'
  };

  const statusBadgeStyle = (status) => {
    const baseStyle = {
      padding: '5px 15px',
      borderRadius: '20px',
      fontSize: '12px',
      fontWeight: '600'
    };
    
    switch(status) {
      case 'pending':
        return { ...baseStyle, backgroundColor: '#fff3cd', color: '#856404' };
      case 'processing':
        return { ...baseStyle, backgroundColor: '#cce5ff', color: '#004085' };
      case 'completed':
        return { ...baseStyle, backgroundColor: '#d4edda', color: '#155724' };
      case 'cancelled':
        return { ...baseStyle, backgroundColor: '#f8d7da', color: '#721c24' };
      default:
        return baseStyle;
    }
  };

  const itemsListStyle = {
    marginBottom: '15px',
    padding: '10px',
    backgroundColor: '#f8f9fa',
    borderRadius: '5px'
  };

  const itemRowStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '5px 0'
  };

  const orderFooterStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: '15px',
    paddingTop: '15px',
    borderTop: '1px solid #dee2e6'
  };

  const actionButtonStyle = {
    padding: '8px 16px',
    margin: '0 5px',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    fontWeight: '500'
  };

  return (
    <div style={{ display: 'flex' }}>
      <Sidebar role="seller" />
      <div style={contentStyle}>
        <h1 style={{ color: '#1e3c72', margin: '0 0 10px 0' }}>Order Management</h1>
        <p style={{ color: '#666', marginBottom: '30px' }}>Process and track customer orders</p>

        {/* Summary Cards */}
        <div style={summaryGridStyle}>
          <div style={summaryCardStyle}>
            <h3 style={{ margin: '0 0 10px 0', color: '#666' }}>Total Orders</h3>
            <p style={{ margin: 0, fontSize: '28px', fontWeight: 'bold', color: '#1e3c72' }}>
              {getStatusCount('all')}
            </p>
          </div>
          <div style={summaryCardStyle}>
            <h3 style={{ margin: '0 0 10px 0', color: '#666' }}>Pending</h3>
            <p style={{ margin: 0, fontSize: '28px', fontWeight: 'bold', color: '#856404' }}>
              {getStatusCount('pending')}
            </p>
          </div>
          <div style={summaryCardStyle}>
            <h3 style={{ margin: '0 0 10px 0', color: '#666' }}>Processing</h3>
            <p style={{ margin: 0, fontSize: '28px', fontWeight: 'bold', color: '#004085' }}>
              {getStatusCount('processing')}
            </p>
          </div>
          <div style={summaryCardStyle}>
            <h3 style={{ margin: '0 0 10px 0', color: '#666' }}>Completed</h3>
            <p style={{ margin: 0, fontSize: '28px', fontWeight: 'bold', color: '#155724' }}>
              {getStatusCount('completed')}
            </p>
          </div>
        </div>

        {/* Filter Tabs */}
        <div style={filterTabsStyle}>
          <button 
            style={filterTabStyle(filter === 'all')}
            onClick={() => setFilter('all')}
          >
            All Orders ({getStatusCount('all')})
          </button>
          <button 
            style={filterTabStyle(filter === 'pending')}
            onClick={() => setFilter('pending')}
          >
            Pending ({getStatusCount('pending')})
          </button>
          <button 
            style={filterTabStyle(filter === 'processing')}
            onClick={() => setFilter('processing')}
          >
            Processing ({getStatusCount('processing')})
          </button>
          <button 
            style={filterTabStyle(filter === 'completed')}
            onClick={() => setFilter('completed')}
          >
            Completed ({getStatusCount('completed')})
          </button>
        </div>

        {/* Orders List */}
        <div>
          {getFilteredOrders().map(order => (
            <div key={order.id} style={orderCardStyle}>
              {/* Order Header */}
              <div style={orderHeaderStyle}>
                <div>
                  <h3 style={{ margin: '0 0 5px 0', color: '#1e3c72' }}>Order #{order.id}</h3>
                  <p style={{ margin: 0, color: '#666', fontSize: '12px' }}>{order.date}</p>
                </div>
                <span style={statusBadgeStyle(order.status)}>
                  {order.status.toUpperCase()}
                </span>
              </div>

              {/* Customer Info */}
              <div style={{ marginBottom: '15px' }}>
                <p style={{ margin: '0 0 5px 0' }}><strong>Customer:</strong> {order.customer}</p>
                <p style={{ margin: '0 0 5px 0', fontSize: '12px', color: '#666' }}>{order.email}</p>
                <p style={{ margin: 0, fontSize: '12px', color: '#666' }}>{order.address}</p>
              </div>

              {/* Order Items */}
              <div style={itemsListStyle}>
                <p style={{ margin: '0 0 10px 0', fontWeight: 'bold' }}>Items:</p>
                {order.items.map((item, index) => (
                  <div key={index} style={itemRowStyle}>
                    <span>{item.name} x{item.qty}</span>
                    <span>₱{item.price * item.qty}</span>
                  </div>
                ))}
              </div>

              {/* Order Footer */}
              <div style={orderFooterStyle}>
                <div>
                  <p style={{ margin: '0 0 5px 0' }}>
                    <strong>Total:</strong> ₱{order.total.toLocaleString()}
                  </p>
                  <p style={{ margin: 0, fontSize: '12px', color: '#666' }}>
                    Payment: {order.payment} • {order.paymentStatus}
                  </p>
                </div>
                <div>
                  {order.status === 'pending' && (
                    <button 
                      style={{...actionButtonStyle, backgroundColor: '#1e3c72', color: 'white'}}
                      onClick={() => handleStatusUpdate(order.id, 'processing')}
                    >
                      Process Order
                    </button>
                  )}
                  {order.status === 'processing' && (
                    <button 
                      style={{...actionButtonStyle, backgroundColor: '#28a745', color: 'white'}}
                      onClick={() => handleStatusUpdate(order.id, 'completed')}
                    >
                      Mark Completed
                    </button>
                  )}
                  <button 
                    style={{...actionButtonStyle, backgroundColor: '#6c757d', color: 'white'}}
                    onClick={() => setSelectedOrder(selectedOrder === order.id ? null : order.id)}
                  >
                    {selectedOrder === order.id ? 'Hide Details' : 'View Details'}
                  </button>
                </div>
              </div>

              {/* Expanded Details */}
              {selectedOrder === order.id && (
                <div style={{
                  marginTop: '15px',
                  padding: '15px',
                  backgroundColor: '#f8f9fa',
                  borderRadius: '5px'
                }}>
                  <h4 style={{ margin: '0 0 10px 0', color: '#1e3c72' }}>Order Details</h4>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                    <div>
                      <p style={{ margin: '0 0 5px 0' }}><strong>Payment Method:</strong> {order.payment}</p>
                      <p style={{ margin: '0 0 5px 0' }}><strong>Payment Status:</strong> {order.paymentStatus}</p>
                      <p style={{ margin: 0 }}><strong>Order Date:</strong> {order.date}</p>
                    </div>
                    <div>
                      <p style={{ margin: '0 0 5px 0' }}><strong>Subtotal:</strong> ₱{order.total}</p>
                      <p style={{ margin: '0 0 5px 0' }}><strong>Shipping:</strong> ₱50</p>
                      <p style={{ margin: 0, fontWeight: 'bold' }}><strong>Grand Total:</strong> ₱{order.total + 50}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default OrderManagement;