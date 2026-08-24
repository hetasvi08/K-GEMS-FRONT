import React from 'react';
import { Menu, Bell } from 'lucide-react';
import { useAdminAuth } from '../context/AdminAuthContext';

interface HeaderProps {
  setSidebarOpen: (isOpen: boolean) => void;
}

export const Header: React.FC<HeaderProps> = ({ setSidebarOpen }) => {
  const { adminUser } = useAdminAuth();

  return (
    <header className="sticky top-0 z-30 flex h-[72px] shrink-0 items-center gap-x-4 border-b border-border-light bg-white px-4 shadow-sm sm:gap-x-6 sm:px-6 lg:px-8">
      <button
        type="button"
        className="-m-2.5 p-2.5 text-text-secondary lg:hidden hover:text-accent-gold transition-colors"
        onClick={() => setSidebarOpen(true)}
      >
        <span className="sr-only">Open sidebar</span>
        <Menu className="h-6 w-6" aria-hidden="true" />
      </button>

      {/* Separator */}
      <div className="h-6 w-px bg-border-light lg:hidden" aria-hidden="true" />

      <div className="flex flex-1 gap-x-4 self-stretch lg:gap-x-6">
        <div className="flex flex-1 items-center">
          <h1 className="text-xl font-heading font-semibold text-text-primary hidden sm:block">Admin Panel</h1>
        </div>
        <div className="flex items-center gap-x-4 lg:gap-x-6">
          <button type="button" className="-m-2.5 p-2.5 text-text-muted hover:text-accent-gold transition-colors">
            <span className="sr-only">View notifications</span>
            <Bell className="h-5 w-5" aria-hidden="true" />
          </button>

          {/* Separator */}
          <div className="hidden lg:block lg:h-6 lg:w-px lg:bg-border-light" aria-hidden="true" />

          {/* Profile dropdown */}
          <div className="flex items-center gap-x-3">
            <div className="h-8 w-8 rounded-full bg-accent-gold flex items-center justify-center text-white font-semibold text-sm shadow-sm">
              {adminUser?.name?.charAt(0).toUpperCase() || 'A'}
            </div>
            <div className="hidden lg:flex lg:flex-col lg:items-start">
              <span className="text-[13px] font-semibold leading-5 text-text-primary" aria-hidden="true">
                {adminUser?.name || 'Administrator'}
              </span>
              <span className="text-[10px] font-medium leading-4 text-text-muted uppercase tracking-widest" aria-hidden="true">
                ADMIN
              </span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
