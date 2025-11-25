// src/components/ProtectedAdminRoute.jsx
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const ProtectedAdminRoute = () => {
  const { isAdmin, isAuthenticated, loading } = useAuth();

  if (loading) return <div className="flex h-screen items-center justify-center">Yuklanmoqda...</div>;
  if (!isAuthenticated || !isAdmin) return <Navigate to="/login" replace />;

  return <Outlet />;
};

export default ProtectedAdminRoute;