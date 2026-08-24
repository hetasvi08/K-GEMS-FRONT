import React from 'react';
import { useShop } from '../context/ShopContext';
import { ArrowLeft } from 'lucide-react';
// We'll use a placeholder image for the lifestyle image
const SIDE_IMAGE = "https://images.unsplash.com/photo-1599643477874-518f8e0254c7?auto=format&fit=crop&q=80&w=1400";

interface AuthLayoutProps {
  children: React.ReactNode;
  title: string;
  subtitle?: string;
  showBack?: boolean;
}

export const AuthLayout: React.FC<AuthLayoutProps> = ({ children, title, subtitle, showBack = false }) => {
  const { setCurrentPage } = useShop();

  return (
    <div className="min-h-screen bg-[#F8F6F2] flex pt-[84px]">
      {/* Left side - Image (hidden on mobile) */}
      <div className="hidden lg:block lg:w-1/2 relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10 z-10" />
        <img 
          src={SIDE_IMAGE} 
          alt="Luxury Jewelry" 
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10 flex flex-col justify-end p-16">
          <h2 className="text-white text-4xl font-heading mb-4 leading-tight">
            Elegance is an attitude
          </h2>
          <p className="text-white/80 text-lg font-light tracking-wide max-w-md">
            Join our exclusive world of luxury and discover collections curated just for you.
          </p>
        </div>
      </div>

      {/* Right side - Auth Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12 md:p-16 relative">
        <div className="w-full max-w-md bg-white p-8 md:p-12 rounded-[20px] shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
          {showBack && (
            <button 
              onClick={() => setCurrentPage('login')}
              className="flex items-center text-text-muted hover:text-accent-gold transition-colors mb-6 group text-sm"
            >
              <ArrowLeft size={16} className="mr-2 group-hover:-translate-x-1 transition-transform" />
              Back to Login
            </button>
          )}
          
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-heading text-text-primary mb-3">
              {title}
            </h1>
            {subtitle && (
              <p className="text-text-secondary font-light">
                {subtitle}
              </p>
            )}
          </div>

          {children}
        </div>
      </div>
    </div>
  );
};
