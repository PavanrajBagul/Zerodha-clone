import React from "react";

function ProtectedRoute({ children }) {
  const token = localStorage.getItem("token");

  console.log("PROTECTED ROUTE TOKEN:", token);

  if (!token) {
    console.log("TOKEN NOT FOUND → LOGIN");

    window.location.href = "http://localhost:3000/login";

    return null;
  }

  console.log("TOKEN FOUND → DASHBOARD");

  return children;
}

export default ProtectedRoute;