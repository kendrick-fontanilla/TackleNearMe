import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Sidebar = ({ role }) => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/login');
  };

  const getMenuItems = () => {
    switch(role) {
      case 'admin':
        return [
          { path: '/admin/dashboard', label: 'Dashboard', icon: '📊' },
          { path: '/admin/users', label: 'Users', icon: '👥' },
          { path: '/admin/products', label: 'Products', icon: '🎣' },
          { path: '/admin/reports', label: 'Reports', icon: '📈' }
        ];
      case 'seller':
        return [
          { path: '/seller/dashboard', label: 'Dashboard', icon: '📊' },
          { path: '/seller/products', label: 'Products', icon: '🎣' },
          { path: '/seller/orders', label: 'Orders', icon: '📦' }
        ];
      case 'customer':
        return [
          { path: '/customer/dashboard', label: 'Dashboard', icon: '📊' },
          { path: '/customer/shop', label: 'Shop', icon: '🛒' },
          { path: '/customer/cart', label: 'Cart', icon: '🛍️' }
        ];
      default:
        return [];
    }
  };

  // Get menu items
  const menuItems = getMenuItems();

  // Styles
  const sidebarStyle = {
    width: '250px',
    height: '100vh',
    backgroundColor: '#1e3c72',
    color: 'white',
    position: 'fixed',
    left: 0,
    top: 0,
    display: 'flex',
    flexDirection: 'column'
  };

  const headerStyle = {
    padding: '20px',
    borderBottom: '1px solid #2c3e50'
  };

  const userInfoStyle = {
    padding: '20px',
    display: 'flex',
    alignItems: 'center'
  };

  const avatarStyle = {
    width: '40px',
    height: '40px',
    backgroundColor: '#4CAF50',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: '10px',
    fontSize: '20px'
  };

  const navStyle = {
    flex: 1,
    padding: '20px 0'
  };

  const linkStyle = {
    display: 'flex',
    alignItems: 'center',
    padding: '12px 20px',
    color: 'white',
    textDecoration: 'none',
    transition: 'background-color 0.3s'
  };

  const footerStyle = {
    padding: '20px'
  };

  const logoutButtonStyle = {
    width: '100%',
    padding: '10px',
    backgroundColor: '#e74c3c',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer'
  };

  return (
    <div style={sidebarStyle}>
      <div style={headerStyle}>
        <h2 style={{ margin: 0, color: '#4CAF50' }}>TackleNearMe</h2>
        <p style={{ margin: '5px 0 0', fontSize: '12px', color: '#95a5a6' }}>
          {role?.toUpperCase()}
        </p>
      </div>

      <div style={userInfoStyle}>
        <div style={avatarStyle}>
          {user?.name?.charAt(0).toUpperCase()}
        </div>
        <div>
          <p style={{ margin: 0, fontWeight: 'bold' }}>{user?.name}</p>
          <p style={{ margin: 0, fontSize: '11px', opacity: 0.7 }}>{user?.email}</p>
        </div>
      </div>

      <nav style={navStyle}>
        <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
          {menuItems.map((item, index) => (
            <li key={index}>
              <Link 
                to={item.path} 
                style={linkStyle}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#2c3e50'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
              >
                <span style={{ marginRight: '10px', width: '24px' }}>{item.icon}</span>
                <span>{item.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div style={footerStyle}>
        <button onClick={handleLogout} style={logoutButtonStyle}>
          🚪 Logout
        </button>
      </div>
    </div>
  );
};

export default Sidebar;