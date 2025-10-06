import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function PublicRoute({ redirectTo = "/dashboard" }) {
  const { currentUser, isLoading } = useAuth();
  const location = useLocation();
  console.log(location, "location");

  if (isLoading) {
    
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Checking authentication...</p>
      </div>
    );
  }

  return currentUser ? (
    <Navigate to={redirectTo} state={{ from: location}} replace />
  ) : (
    <Outlet />
  );
}
