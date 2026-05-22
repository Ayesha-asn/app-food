import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ children, allowedRole }) => {
  const { user } = useAuth();

  if (!user) {
    // Redirect to login if the user is not authenticated
    return <Navigate to="/login" replace />;
  }

  if (allowedRole && user.role !== allowedRole) {
    // If the user's role does not match the allowed role, redirect to their proper dashboard
    return <Navigate to={user.role === 'customer' ? '/customer-dashboard' : '/restaurant-dashboard'} replace />;
  }

  return children;
};

export default ProtectedRoute;
