import { Navigate, Outlet } from 'react-router-dom';
import { authService } from '../../services/authService';
import { ROUTES } from '../../constants/appConstants';

export function ProtectedRoute() {
  if (!authService.isAuthenticated()) {
    return <Navigate to={ROUTES.LOGIN} replace />;
  }
  return <Outlet />;
}
