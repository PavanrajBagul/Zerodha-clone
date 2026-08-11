import React from "react";
import { Route, Routes } from "react-router-dom";

import Dashboard from "./Dashboard";
import TopBar from "./TopBar";
import ProtectedRoute from "../ProtectedRoute";

const Home = () => {
  return (
    <>
    
      <TopBar />
      <Routes>
        <Route
        path="/*"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
          }
      />
      </Routes>
      
      
    </>
  );
};

export default Home;
