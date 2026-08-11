import React from "react";
import { Navigate, Outlet } from "react-router-dom";

function ProtectedRoutes(props) {
  const token = localStorage.getItem("isLoggedin");

  if (!token) {
    return <Navigate to="/login" />;
  }

  return props.children;
}

export default ProtectedRoutes;