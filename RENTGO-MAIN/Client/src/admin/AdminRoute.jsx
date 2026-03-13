import React from "react";
import { Navigate } from "react-router-dom";
import { isAuthenticated, getUser } from "../auth/authUtils";

const AdminRoute = ({ children }) => {
  const user = getUser();

  if (!isAuthenticated()) {
    return <Navigate to="/AdminLogin" replace />;
  }

  if (user?.role !== "admin") {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default AdminRoute;