import { Navigate, Outlet } from 'react-router-dom';
import useAuth from '../hooks/useAuth';

const PrivateRoute = ({ minLevel }) => {
  const { getUserRole } = useAuth();
  const role = getUserRole()?.toLowerCase();

  // Define levels to match your backend config
  const roleLevels = { 
    researcher: 1, 
    mentor: 2 
  };
  
  const userLevel = role ? roleLevels[role] : 0;

  // 1. Check if user is logged in
  if (!role) {
    return <Navigate to="/login" replace />;
  }

  // 2. Hierarchy Check: If user level is high enough, let them in
  // E.g., If minLevel is 1 (Shared), Mentor (2) can enter because 2 >= 1
  if (userLevel >= minLevel) {
    return <Outlet />;
  }

  // 3. Unauthorized: Redirect to home
  return <Navigate to="/home" replace />;
};

export default PrivateRoute;