import { Navigate, Outlet } from 'react-router-dom';
import useAuth from '../hooks/useAuth';
import { ROLE_PERMISSIONS } from '../constants/roleConfig';

const PrivateRoute = ({ requiredLevel }) => {
  const { getUserRole } = useAuth();
  const role = getUserRole()?.toLowerCase();

  if (!role) return <Navigate to="/login" replace />;

  const allowedRoles = ROLE_PERMISSIONS[requiredLevel];

  if (allowedRoles && allowedRoles.includes(role)) {
    return <Outlet />;
  }

  return <Navigate to="/home" replace />;
};

export default PrivateRoute;