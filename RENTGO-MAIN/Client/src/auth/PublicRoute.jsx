import React from "react";
import { Navigate } from "react-router-dom";
import { isAuthenticated, getUser } from "./authUtils";

const PublicRoute = ({ children }) => {
  if (!isAuthenticated()) return children;

  const user = getUser();

  if (user?.role === "admin") {
    return <Navigate to="/AdminDashboard" replace />;
  }

  return <Navigate to="/Dashboard" replace />;
};

export default PublicRoute;