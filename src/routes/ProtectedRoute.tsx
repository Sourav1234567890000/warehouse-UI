import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

// allowedRoles omitted = any logged-in user
function ProtectedRoute({ allowedRoles }: { allowedRoles?: string[] }) {
  const { user } = useAuth();

  if (!user) return <Navigate to="/login" replace />;

  // Logged in, but this role may not open the page
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}

export default ProtectedRoute;