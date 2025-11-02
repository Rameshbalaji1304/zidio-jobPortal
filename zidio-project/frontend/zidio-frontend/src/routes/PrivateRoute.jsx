import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function PrivateRoute({ children }) {
  const { admin } = useAuth();

  // If not logged in, redirect to admin login page
  if (!admin) {
    return <Navigate to="/admin/login" replace />;
  }

  // Otherwise, render the protected component
  return children;
}