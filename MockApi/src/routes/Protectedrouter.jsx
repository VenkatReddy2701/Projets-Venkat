import React from 'react';
import { Navigate } from 'react-router-dom';

const Protectedrouter = ({ isLoggedIn, children }) => {
  if (!isLoggedIn) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

export default Protectedrouter;