import { Navigate, Outlet } from 'react-router-dom';
import useAuth from '../hooks/useAuth';

const PrivateRoute = ({ allowedRoles }) => {
  const { getUserRole } = useAuth();
  const role = getUserRole();

  // 1. Check if user is logged in
  if (!role) {
    return <Navigate to="/login" replace />;
  }

  // 2. Check if specific roles are required and if user matches
  if (allowedRoles && !allowedRoles.includes(role)) {
    return <Navigate to="/home" replace />;
  }

  // 3. Authorized
  return <Outlet />;
};

export default PrivateRoute;