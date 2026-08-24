import React, { useState, useEffect } from 'react';
import { AdminApp } from './admin/AdminApp';
import { ShopProvider, useShop } from './context/ShopContext';

import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ToastNotification } from './components/ToastNotification';
import { PurchaseRequestPage } from './pages/PurchaseRequestPage';

import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { FAQPage } from './pages/FAQPage';
import { ContactPage } from './pages/ContactPage';
import { CollectionPage } from './pages/CollectionPage';
import { ProductDetailPage } from './pages/ProductDetailPage';

const MainContent: React.FC = () => {
  const { currentPage } = useShop();

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage />;
      case 'about':
        return <AboutPage />;
      case 'faq':
        return <FAQPage />;
      case 'contact':
        return <ContactPage />;
      case 'purchase-request':
        return <PurchaseRequestPage />;
      case 'gold-jewellery':
        return <CollectionPage category="Gold Jewelry" />;
      case 'silver-jewellery':
        return <CollectionPage category="Silver Jewelry" />;
      case 'diamond-jewellery':
        return <CollectionPage category="Diamond Jewelry" />;
      case 'product-detail':
        return <ProductDetailPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1">
        {renderPage()}
      </main>
      <Footer />

      {/* Global Overlays & Modals */}
      <ToastNotification />
    </div>
  );
};

export function App() {
  const [isAdminPath, setIsAdminPath] = useState(window.location.pathname.startsWith('/admin'));

  useEffect(() => {
    const handleLocationChange = () => {
      setIsAdminPath(window.location.pathname.startsWith('/admin'));
    };

    window.addEventListener('popstate', handleLocationChange);
    return () => {
      window.removeEventListener('popstate', handleLocationChange);
    };
  }, []);

  if (isAdminPath) {
    return <AdminApp />;
  }

  return (
    <ShopProvider>
      <MainContent />
    </ShopProvider>
  );
}

export default App;
