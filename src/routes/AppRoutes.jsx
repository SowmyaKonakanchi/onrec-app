import { Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import SignInPage from '../pages/auth/SignInPage';
import ForgotPasswordPage from '../pages/auth/ForgotPasswordPage';
import ResetPasswordPage from '../pages/auth/ResetPasswordPage';

const DashboardPage = () => <div style={{ padding: '32px' }}><h2>Dashboard</h2></div>;

const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<SignInPage />} />
    <Route path="/forgot-password" element={<ForgotPasswordPage />} />
    <Route path="/reset-password" element={<ResetPasswordPage />} />

    <Route element={<MainLayout />}>
      <Route path="/dashboard" element={<DashboardPage />} />
    </Route>

    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>
);

export default AppRoutes;
