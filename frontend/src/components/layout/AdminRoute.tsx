import { Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export const AdminRoute = ({ children }: { children: JSX.Element }) => {
  const { isLoggedIn, role } = useAuth();

  if (!isLoggedIn) {
    return <Navigate to="/admin" replace />;
  }

  if (role !== 'admin') {
    // If a regular user tries to access admin route, send to their dashboard
    return <Navigate to="/dashboard" replace />;
  }

  return children;
};
