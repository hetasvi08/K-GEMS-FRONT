import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, Page, ProductColor, Toast } from '../types';

interface ShopContextType {
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
  selectedProductId: string;
  setSelectedProductId: (id: string) => void;
  navigateToProductDetail: (productId: string) => void;
  quickViewProduct: Product | null;
  setQuickViewProduct: (product: Product | null) => void;
  
  isSearchOpen: boolean;
  setIsSearchOpen: (open: boolean) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  
  purchaseRequestProduct: Product | null;
  setPurchaseRequestProduct: (product: Product | null) => void;
  openPurchaseRequest: (product: Product | null) => void;
  
  toasts: Toast[];
  addToast: (title: string, message: string, type?: Toast['type']) => void;
  removeToast: (id: string) => void;
  
  promoCode: string;
  discountPercentage: number;
  applyPromoCode: (code: string) => { success: boolean; message: string };
  
  currency: string;
  setCurrency: (c: string) => void;
  formatPrice: (usdPrice: number) => string;
}

const ShopContext = createContext<ShopContextType | undefined>(undefined);

export const ShopProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentPage, setCurrentPageState] = useState<Page>('home');
  const [selectedProductId, setSelectedProductId] = useState<string>('');
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');
  
  const [purchaseRequestProduct, setPurchaseRequestProduct] = useState<Product | null>(null);
  
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [promoCode, setPromoCode] = useState<string>('');
  const [discountPercentage, setDiscountPercentage] = useState<number>(0);
  const [currency, setCurrency] = useState<string>('USD');

  // Scroll to top on page change
  const setCurrentPage = (page: Page) => {
    setCurrentPageState(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToProductDetail = (productId: string) => {
    setSelectedProductId(productId);
    setQuickViewProduct(null);
    setCurrentPage('product-detail');
  };

  const openPurchaseRequest = (product: Product | null) => {
    setPurchaseRequestProduct(product);
    setQuickViewProduct(null);
    setCurrentPage('purchase-request');
  };

  const addToast = (title: string, message: string, type: Toast['type'] = 'info') => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, title, message, type }]);
    setTimeout(() => {
      removeToast(id);
    }, 4000);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const applyPromoCode = (code: string) => {
    const cleanCode = code.trim().toUpperCase();
    if (cleanCode === 'NORDIC15' || cleanCode === 'AURA15' || cleanCode === 'VIP15') {
      setPromoCode(cleanCode);
      setDiscountPercentage(0.15);
      addToast('Promo Applied!', '15% VIP Nordic discount applied to your order.', 'success');
      return { success: true, message: '15% discount applied successfully!' };
    } else {
      addToast('Invalid Code', 'The entered code is expired or invalid. Try "NORDIC15"', 'info');
      return { success: false, message: 'Invalid promo code.' };
    }
  };

  const formatPrice = (usdPrice: number): string => {
    switch (currency) {
      case 'EUR':
        return `€${Math.round(usdPrice * 0.92)}`;
      case 'GBP':
        return `£${Math.round(usdPrice * 0.79)}`;
      case 'SEK':
        return `${Math.round(usdPrice * 10.4)} kr`;
      default:
        return `$${usdPrice.toFixed(0)}`;
    }
  };

  return (
    <ShopContext.Provider
      value={{
        currentPage,
        setCurrentPage,
        selectedProductId,
        setSelectedProductId,
        navigateToProductDetail,
        quickViewProduct,
        setQuickViewProduct,
        isSearchOpen,
        setIsSearchOpen,
        searchQuery,
        setSearchQuery,
        purchaseRequestProduct,
        setPurchaseRequestProduct,
        openPurchaseRequest,
        toasts,
        addToast,
        removeToast,
        promoCode,
        discountPercentage,
        applyPromoCode,
        currency,
        setCurrency,
        formatPrice
      }}
    >
      {children}
    </ShopContext.Provider>
  );
};

export const useShop = () => {
  const context = useContext(ShopContext);
  if (!context) {
    throw new Error('useShop must be used within a ShopProvider');
  }
  return context;
};
