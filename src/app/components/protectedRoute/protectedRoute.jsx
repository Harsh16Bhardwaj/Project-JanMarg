'use client';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { api } from '@/utils/api';

export function ProtectedRoute({ children, requiredRole = null }) {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [userRole, setUserRole] = useState(null);
  const [roleLoading, setRoleLoading] = useState(false);

  // Fetch user role from database when user is available
  useEffect(() => {
    const fetchUserRole = async () => {
      if (user && !userRole) {
        try {
          setRoleLoading(true);
          const userInfo = await api.get('/userinfo');
          setUserRole(userInfo.user.role);
        } catch (error) {
          console.error('Failed to fetch user role:', error);
        } finally {
          setRoleLoading(false);
        }
      }
    };

    fetchUserRole();
  }, [user, userRole]);

  useEffect(() => {
    // Don't do anything while loading
    if (loading || roleLoading) return;

    // If not authenticated, redirect to login
    if (!user) {
      const currentPath = window.location.pathname;
      if (currentPath.startsWith('/admin')) {
        router.push('/admin/login');
      } else {
        router.push('/v1/login');
      }
      return;
    }
    
    // If authenticated but wrong role, redirect to appropriate dashboard
    if (requiredRole && userRole && userRole !== requiredRole) {
      if (userRole === 'admin') {
        router.push('/admin/console');
      } else if (userRole === 'citizen') {
        router.push('/v1/web');
      }
      return;
    }
  }, [user, userRole, loading, roleLoading, router, requiredRole]);

  // Show loading spinner while checking auth
  if (loading || roleLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="flex flex-col items-center space-y-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          <p className="text-gray-600 text-sm">Checking authentication...</p>
        </div>
      </div>
    );
  }

  // Don't render anything if not authenticated (will redirect)
  if (!user) {
    return null;
  }

  // Check role requirements
  if (requiredRole && userRole !== requiredRole) {
    return null;
  }

  return children;
}

// Specific protected route components for different roles
export function AdminProtectedRoute({ children }) {
  return (
    <ProtectedRoute requiredRole="admin">
      {children}
    </ProtectedRoute>
  );
}

export function CitizenProtectedRoute({ children }) {
  return (
    <ProtectedRoute requiredRole="citizen">
      {children}
    </ProtectedRoute>
  );
}