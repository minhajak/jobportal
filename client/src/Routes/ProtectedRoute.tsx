// src/components/ProtectedRoute.tsx
import React, { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
const MainLayout = React.lazy(() => import("../layout/MainLayout"));
import { useAuthentication } from "../hooks";
import { AuthSpinner } from "../components";

const ProtectedRoute: React.FC = () => {
  const isAuthenticated = useAuthentication();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        await new Promise((resolve) => setTimeout(resolve, 500));
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, [isAuthenticated]);

  if (loading) {
    return <AuthSpinner />;
  }

  return isAuthenticated ? <MainLayout /> : <Navigate to="/signin" replace />;
};

export default ProtectedRoute;
