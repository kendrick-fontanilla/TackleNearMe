import React from 'react';
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children, allowedRole }) => {
  // Get user from localStorage
  const userStr = localStorage.getItem('user');
  
  // If no user data at all, redirect to login
  if (!userStr) {
    return <Navigate to="/login" replace />;
  }

  try {
    const user = JSON.parse(userStr);
    
    // If user object is invalid, redirect to login
    if (!user || !user.role) {
      localStorage.removeItem('user'); // Clear invalid data
      return <Navigate to="/login" replace />;
    }

    // If no specific role required, allow access
    if (!allowedRole) {
      return children;
    }

    // If user has the correct role, allow access
    if (user.role === allowedRole) {
      return children;
    }

    // If user has wrong role, redirect to their appropriate dashboard
    switch(user.role) {
      case 'admin':
        return <Navigate to="/admin/dashboard" replace />;
      case 'seller':
        return <Navigate to="/seller/dashboard" replace />;
      case 'customer':
        return <Navigate to="/customer/dashboard" replace />;
      default:
        return <Navigate to="/login" replace />;
    }
  } catch (error) {
    // If JSON parsing fails, clear invalid data and redirect to login
    localStorage.removeItem('user');
    return <Navigate to="/login" replace />;
  }
};

export default ProtectedRoute;