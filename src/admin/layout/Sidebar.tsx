import React from 'react';
import { LayoutDashboard, Package, Tags, MessageSquare, User, LogOut, X } from 'lucide-react';
import { useAdminAuth } from '../context/AdminAuthContext';

interface SidebarProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, setIsOpen }) => {
  const { logout } = useAdminAuth();
  const currentPath = window.location.pathname;

    const navItems = [
    { name: 'Dashboard', path: '/admin', icon: LayoutDashboard },
    { name: 'Products', path: '/admin/products', icon: Package },
    // { name: 'Categories', path: '/admin/categories', icon: Tags },
    { name: 'Inquiries', path: '/admin/inquiries', icon: MessageSquare },
    { name: 'Profile', path: '/admin/profile', icon: User },
  ];

  const handleNavigation = (path: string) => {
    window.history.pushState({}, '', path);
    setIsOpen(false); // Close sidebar on mobile after navigation
  };

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-40 bg-text-primary/50 lg:hidden backdrop-blur-sm transition-opacity"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div 
        className={`fixed inset-y-0 left-0 z-50 w-[240px] bg-white border-r border-border-light transform transition-transform duration-300 ease-in-out lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex h-full flex-col">
          {/* Logo - Matches Header Height */}
          <div className="flex h-[72px] shrink-0 items-center justify-between px-6 border-b border-border-light bg-white">
            <span className="text-xl font-heading text-text-primary tracking-[0.15em] uppercase font-semibold">
              Shree Radhika
            </span>
            <button 
              onClick={() => setIsOpen(false)}
              className="lg:hidden text-text-muted hover:text-accent-gold transition-colors"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          {/* Nav Links */}
          <nav className="flex-1 space-y-1.5 px-4 py-6">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentPath === item.path || (currentPath.startsWith(item.path) && item.path !== '/admin');
              
              return (
                <button
                  key={item.name}
                  onClick={() => handleNavigation(item.path)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-lg transition-all duration-300 ${
                    isActive 
                      ? 'bg-accent-gold/10 text-accent-gold font-semibold' 
                      : 'text-text-secondary hover:bg-bg-secondary hover:text-text-primary'
                  }`}
                >
                  <Icon className={`h-5 w-5 ${isActive ? 'text-accent-gold' : 'text-text-muted'}`} strokeWidth={isActive ? 2 : 1.5} />
                  {item.name}
                </button>
              );
            })}
          </nav>

          {/* Bottom Actions */}
          <div className="border-t border-border-light p-4">
            <button
              onClick={() => logout()}
              className="w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium text-text-secondary rounded-lg hover:bg-red-50 hover:text-status-error transition-all duration-300 group"
            >
              <LogOut className="h-5 w-5 text-text-muted group-hover:text-status-error" strokeWidth={1.5} />
              Logout
            </button>
          </div>
        </div>
      </div>
    </>
  );
};
