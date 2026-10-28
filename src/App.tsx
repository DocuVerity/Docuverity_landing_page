import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './auth/AuthProvider';
import { ProtectedRoute } from './auth/ProtectedRoute';
import { Skeleton } from './components/ui/Skeleton';
import { Container } from './components/layout/Container';
import Home from './pages/Home';

const Login = lazy(() => import('./pages/Login'));
const ResetPassword = lazy(() => import('./pages/ResetPassword'));
const MyCertificates = lazy(() => import('./pages/MyCertificates'));
const Verify = lazy(() => import('./pages/Verify'));
const AdminCertificates = lazy(() => import('./pages/admin/Certificates'));

function PageFallback() {
  return (
    <div className="min-h-screen bg-[#F8FAFD] py-12">
      <Container className="space-y-6">
        <Skeleton height="36px" width="240px" />
        <Skeleton height="18px" width="380px" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6">
          <Skeleton height="200px" />
          <Skeleton height="200px" />
        </div>
      </Container>
    </div>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Suspense fallback={<PageFallback />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/verify/:id" element={<Verify />} />
            <Route path="/login" element={<Login />} />
            <Route path="/reset-password" element={<ResetPassword />} />

            <Route
              path="/my-certificates"
              element={
                <ProtectedRoute>
                  <MyCertificates />
                </ProtectedRoute>
              }
            />

            <Route
              path="/admin"
              element={
                <ProtectedRoute requiredRole="admin">
                  <AdminCertificates />
                </ProtectedRoute>
              }
            />

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </AuthProvider>
    </BrowserRouter>
  );
}
export default App;
