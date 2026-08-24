import React, { createContext, useContext, useState, useEffect } from 'react';
import adminApi from '../services/adminApi';

interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: string;
  token?: string;
}

interface AdminAuthContextType {
  adminUser: AdminUser | null;
  isAuthenticated: boolean;
  login: (email: string, password?: string) => Promise<void>;
  logout: () => void;
  isLoading: boolean;
}

const AdminAuthContext = createContext<AdminAuthContextType | undefined>(undefined);

export const AdminAuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [adminUser, setAdminUser] = useState<AdminUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const verifySession = async () => {
      try {
        const token = localStorage.getItem('admin_token');
        if (!token) {
          setIsLoading(false);
          return;
        }

        const response = await adminApi.get('/me');
        const userData = response.data.data;
        
        // Ensure only admin roles can proceed
        if (userData.role !== 'admin' && userData.role !== 'superadmin') {
          throw new Error('Unauthorized role');
        }

        setAdminUser({
          id: userData._id || userData.id,
          name: userData.fullName || userData.name,
          email: userData.email,
          role: userData.role,
          token,
        });
      } catch (error) {
        setAdminUser(null);
        localStorage.removeItem('admin_token');
      } finally {
        setIsLoading(false);
      }
    };
    
    verifySession();
  }, []);

  const login = async (email: string, password?: string) => {
    setIsLoading(true);
    try {
      const response = await adminApi.post('/login', { email, password });
      const userData = response.data.data.user;
      const token = response.data.data.accessToken;
      
      if (userData.role !== 'admin' && userData.role !== 'superadmin') {
        throw new Error('Not authorized as an administrator.');
      }
      
      setAdminUser({
        id: userData.id || userData._id,
        name: userData.fullName || userData.name,
        email: userData.email,
        role: userData.role,
        token,
      });
      
      localStorage.setItem('admin_token', token);
    } catch (error: any) {
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    try {
      await adminApi.post('/logout');
    } catch (e) {
      console.error(e);
    }
    setAdminUser(null);
    localStorage.removeItem('admin_token');
    window.location.href = '/admin/login';
  };

  return (
    <AdminAuthContext.Provider
      value={{
        adminUser,
        isAuthenticated: !!adminUser,
        login,
        logout,
        isLoading,
      }}
    >
      {children}
    </AdminAuthContext.Provider>
  );
};

export const useAdminAuth = () => {
  const context = useContext(AdminAuthContext);
  if (context === undefined) {
    throw new Error('useAdminAuth must be used within an AdminAuthProvider');
  }
  return context;
};
