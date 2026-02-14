import { Navigate, Outlet } from 'react-router-dom';
import useAuth from '../hooks/useAuth';
import { ROLE_PERMISSIONS } from '../constants/roleConfig';

const PrivateRoute = ({ requiredLevel }) => {
  const { getUserRole } = useAuth();
  const role = getUserRole()?.toLowerCase();

  // 1. Check if user is logged in
  if (!role) {
    return <Navigate to="/login" replace />;
  }

  // 2. Get the allowed roles array for the passed level (e.g. "LEVEL_3")
  const allowedRoles = ROLE_PERMISSIONS[requiredLevel];

  // 3. Check if user's role is permitted for this level
  if (allowedRoles && allowedRoles.includes(role)) {
    return <Outlet />;
  }

  // 4. Unauthorized
  return <Navigate to="/home" replace />;
};

export default PrivateRoute;