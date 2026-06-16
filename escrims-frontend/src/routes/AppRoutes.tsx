import { Navigate, Route, Routes } from 'react-router-dom';
import { ProtectedRoute } from '../components/auth/ProtectedRoute';
import { AppLayout } from '../components/layout/AppLayout';
import { ROUTES } from '../constants/appConstants';
import LoginPage from '../pages/LoginPage';
import RegisterPage from '../pages/RegisterPage';
import DashboardPage from '../pages/DashboardPage';
import CreateScrimPage from '../pages/CreateScrimPage';
import ScrimDetailPage from '../pages/ScrimDetailPage';
import MyScrimsPage from '../pages/MyScrimsPage';
import ReportsPage from '../pages/ReportsPage';
import StatisticsPage from '../pages/StatisticsPage';

export function AppRoutes() {
  return (
    <Routes>
      <Route path={ROUTES.LOGIN} element={<LoginPage />} />
      <Route path={ROUTES.REGISTER} element={<RegisterPage />} />

      <Route element={<ProtectedRoute />}>
        <Route element={<AppLayout />}>
          <Route path={ROUTES.DASHBOARD} element={<DashboardPage />} />
          <Route path={ROUTES.CREATE_SCRIM} element={<CreateScrimPage />} />
          <Route path="/scrims/:id" element={<ScrimDetailPage />} />
          <Route path={ROUTES.MY_SCRIMS} element={<MyScrimsPage />} />
          <Route path={ROUTES.REPORTS} element={<ReportsPage />} />
          <Route path={ROUTES.STATISTICS} element={<StatisticsPage />} />
        </Route>
      </Route>

      <Route path="*" element={<Navigate to={ROUTES.LOGIN} replace />} />
    </Routes>
  );
}
