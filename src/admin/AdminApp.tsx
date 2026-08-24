import React, { useState, useEffect } from 'react';
import { AdminAuthProvider, useAdminAuth } from './context/AdminAuthContext';
import { AdminLayout } from './layout/AdminLayout';

// Admin Pages placeholders (we will create these later)
import { AdminDashboardPage } from './pages/AdminDashboardPage';
import { AdminLoginPage } from './pages/AdminLoginPage';
// import { AdminCategoriesPage } from './pages/Categories/AdminCategoriesPage';
import { AdminInquiriesPage } from './pages/Inquiries/AdminInquiriesPage';
import { AdminProfilePage } from './pages/AdminProfilePage';
import { AdminProductsPage } from './pages/Products/AdminProductsPage';
import { AddProductPage } from './pages/Products/AddProductPage';
import { EditProductPage } from './pages/Products/EditProductPage';

const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated, isLoading } = useAdminAuth();

  if (isLoading) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#C9A46C] border-t-transparent mx-auto"></div>
          <p className="mt-4 text-gray-500 font-medium">Verifying session...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    window.location.href = '/admin/login';
    return null;
  }

  return <AdminLayout>{children}</AdminLayout>;
};

const AdminRouter: React.FC = () => {
  const [currentPath, setCurrentPath] = useState(window.location.pathname);

  useEffect(() => {
    const handleLocationChange = () => {
      setCurrentPath(window.location.pathname);
    };

    window.addEventListener('popstate', handleLocationChange);
    // Overriding pushState and replaceState to trigger re-renders
    const originalPushState = window.history.pushState;
    const originalReplaceState = window.history.replaceState;

    window.history.pushState = function (...args) {
      originalPushState.apply(this, args);
      handleLocationChange();
    };

    window.history.replaceState = function (...args) {
      originalReplaceState.apply(this, args);
      handleLocationChange();
    };

    return () => {
      window.removeEventListener('popstate', handleLocationChange);
      window.history.pushState = originalPushState;
      window.history.replaceState = originalReplaceState;
    };
  }, []);

  // Simple Router
  const renderRoute = () => {
    // Exact routes
    if (currentPath === '/admin/login') return <AdminLoginPage />;
    if (currentPath === '/admin' || currentPath === '/admin/') return <ProtectedRoute><AdminDashboardPage /></ProtectedRoute>;
    if (currentPath === '/admin/products') return <ProtectedRoute><AdminProductsPage /></ProtectedRoute>;
    if (currentPath === '/admin/products/new') return <ProtectedRoute><AddProductPage /></ProtectedRoute>;
    if (currentPath.startsWith('/admin/products/edit/')) {
      const productId = currentPath.split('/').pop();
      return <ProtectedRoute><EditProductPage productId={productId || ''} /></ProtectedRoute>;
    }
    if (currentPath === '/admin/inquiries') return <ProtectedRoute><AdminInquiriesPage /></ProtectedRoute>;
    if (currentPath === '/admin/profile') return <ProtectedRoute><AdminProfilePage /></ProtectedRoute>;


    // Default Fallback
    return <ProtectedRoute><AdminDashboardPage /></ProtectedRoute>;
  };

  return <>{renderRoute()}</>;
};

export const AdminApp: React.FC = () => {
  return (
    <AdminAuthProvider>
      <AdminRouter />
    </AdminAuthProvider>
  );
};
