import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import './styles.css';

import { AuthProvider } from './lib/auth';
import ProtectedRoute from './components/ProtectedRoute';

import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import ResetPasswordPage from './pages/ResetPasswordPage';
import MyCertificatesPage from './pages/MyCertificatesPage';
import MemberCertificateViewPage from './pages/MemberCertificateViewPage';
import AdminCertificatesPage from './pages/AdminCertificatesPage';
import AdminMembersPage from './pages/AdminMembersPage';
import AdminNewCertificatePage from './pages/AdminNewCertificatePage';
import AdminCertificateViewPage from './pages/AdminCertificateViewPage';
import VerifyPage from './pages/VerifyPage';
import SampleCertificatePage from './pages/SampleCertificatePage';

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          {/* Public Landing Page */}
          <Route path="/" element={<LandingPage />} />

          {/* Public Sample Certificate Preview & Download */}
          <Route path="/sample" element={<SampleCertificatePage />} />

          {/* Public Auth Routes */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/reset-password" element={<ResetPasswordPage />} />

          {/* Public QR Verification Route (mobile-friendly) */}
          <Route path="/verify/:id" element={<VerifyPage />} />

          {/* Member Authenticated Routes */}
          <Route
            path="/my-certificates"
            element={
              <ProtectedRoute>
                <MyCertificatesPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/my-certificates/:id"
            element={
              <ProtectedRoute>
                <MemberCertificateViewPage />
              </ProtectedRoute>
            }
          />

          {/* Admin Protected Routes */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute requiredRole="admin">
                <AdminCertificatesPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/members"
            element={
              <ProtectedRoute requiredRole="admin">
                <AdminMembersPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/new"
            element={
              <ProtectedRoute requiredRole="admin">
                <AdminNewCertificatePage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/certificate/:id"
            element={
              <ProtectedRoute requiredRole="admin">
                <AdminCertificateViewPage />
              </ProtectedRoute>
            }
          />

          {/* Catch-all fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

const container = document.getElementById('root');
const root = createRoot(container);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
