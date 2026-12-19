import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from './ProtectedRoute';

// Layouts
import MainLayout from '../components/layout/MainLayout';
import PublicLayout from '../components/layout/PublicLayout';

// Public pages
import HomePage from '../pages/public/HomePage';
import AboutPage from '../pages/public/AboutPage';
import CaseStudiesPage from '../pages/public/CaseStudiesPage';
import FAQPage from '../pages/public/FAQPage';
import ContactPage from '../pages/public/ContactPage';
import { PrivacyPolicyPage, TermsOfServicePage } from '../pages/public/LegalPages';
import LoginPage from '../pages/auth/LoginPage';

// Admin pages
import DashboardPage from '../pages/dashboard/DashboardPage';
import RequestsListPage from '../pages/requests/RequestsListPage';
import RequestDetailPage from '../pages/requests/RequestDetailPage';
import UsersListPage from '../pages/users/UsersListPage';
import ProfilePage from '../pages/profile/ProfilePage';

// Error pages
import UnauthorizedPage from '../pages/errors/UnauthorizedPage';
import NotFoundPage from '../pages/errors/NotFoundPage';

const AppRouter = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public routes */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/case-studies" element={<CaseStudiesPage />} />
          <Route path="/faq" element={<FAQPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="/terms-of-service" element={<TermsOfServicePage />} />
          <Route path="/login" element={<LoginPage />} />
        </Route>

        {/* Protected admin routes */}
        <Route
          element={
            <ProtectedRoute requiredRole={['admin', 'super_admin']}>
              <MainLayout />
            </ProtectedRoute>
          }
        >
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/requests" element={<RequestsListPage />} />
          <Route path="/requests/:id" element={<RequestDetailPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          
          {/* Users management - only super_admin */}
          <Route
            path="/users"
            element={
              <ProtectedRoute requiredRole="super_admin">
                <UsersListPage />
              </ProtectedRoute>
            }
          />
        </Route>

        {/* Error routes */}
        <Route path="/unauthorized" element={<UnauthorizedPage />} />
        <Route path="/404" element={<NotFoundPage />} />
        <Route path="*" element={<Navigate to="/404" replace />} />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRouter;
