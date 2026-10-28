import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from './AuthProvider';
import { Container } from '../components/layout/Container';
import { Skeleton } from '../components/ui/Skeleton';

export interface ProtectedRouteProps {
  children: React.ReactNode;
  requiredRole?: 'admin' | 'member';
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({
  children,
  requiredRole,
}) => {
  const { user, profile, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F8FAFD] py-12">
        <Container className="space-y-6">
          <Skeleton height="36px" width="280px" />
          <Skeleton height="18px" width="420px" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6">
            <Skeleton height="180px" />
            <Skeleton height="180px" />
          </div>
        </Container>
      </div>
    );
  }

  if (!user) {
    return <Navigate to={`/login?next=${encodeURIComponent(location.pathname)}`} replace />;
  }

  if (requiredRole === 'admin' && profile?.role !== 'admin') {
    return <Navigate to="/my-certificates" replace />;
  }

  return <>{children}</>;
};
