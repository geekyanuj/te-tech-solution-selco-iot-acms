import { Navigate } from "react-router-dom";
import { useAuth } from "../auth/useAuth";

type RoleProtectedRouteProps = {
  children: JSX.Element;
  allowedRoles: ("Admin" | "Manager")[];
};

const RoleProtectedRoute = ({ allowedRoles, children }: RoleProtectedRouteProps) => {
  const { user, loading } = useAuth();

  if (loading) return <span className="loader"></span>; 
  if (!user) return <Navigate to="/" />;

  if (!allowedRoles.includes(user.role)) {
    return <Navigate to="/unauthorized" />;
  }

  return children;
};

export default RoleProtectedRoute;
