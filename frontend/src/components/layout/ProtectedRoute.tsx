import { Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export const ProtectedRoute = ({ children }: { children: JSX.Element }) => {
  const { isLoggedIn, role } = useAuth();

  if (!isLoggedIn) {
    return <Navigate to="/login" replace />;
  }

  // Optional: Redirect admins away from regular user dashboard to admin dashboard
  if (role === 'admin') {
    return <Navigate to="/admin/dashboard" replace />;
  }

  return children;
};
