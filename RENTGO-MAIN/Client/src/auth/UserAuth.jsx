import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const UserAuth = (WrappedComponent) => {
  return function AuthHOC(props) {
    const navigate = useNavigate();
    const isAuthenticated = !!localStorage.getItem("token");

    useEffect(() => {
      if (!isAuthenticated) {
        navigate("/login");
      }
    }, [isAuthenticated, navigate]);

    if (!isAuthenticated) {
      return null;
    }

    return <WrappedComponent {...props} />;
  };
};

export default UserAuth;