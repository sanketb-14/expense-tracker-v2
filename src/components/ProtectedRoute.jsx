import { useLocation ,Outlet ,Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({redirectTo = "/login"}){

    const {currentUser , isLoading} = useAuth()
    const location = useLocation()
    console.log(currentUser);
    

     if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Checking authentication...</p>
      </div>
    );
  }

  return currentUser ? <Outlet /> : <Navigate to={redirectTo} state={{ from: location }} replace />;
}