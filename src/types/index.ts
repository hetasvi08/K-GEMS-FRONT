export type Category = 'all' | 'ceramics' | 'textiles' | 'scents' | 'lighting' | 'skincare';

export type Page = 'home' | 'shop' | 'product-detail' | 'about' | 'faq' | 'contact' | 'login' | 'signup' | 'forgot-password' | 'profile' | 'orders' | 'settings' | 'success' | 'admin' | 'purchase-request' | 'gold-jewellery' | 'silver-jewellery' | 'diamond-jewellery';

export interface ProductColor {
  name: string;
  hex: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  mobile?: string;
  token?: string;
  role?: string;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  date: string;
  title: string;
  comment: string;
  verified: boolean;
  location?: string;
}

export interface Product {
  _id?: string;
  id?: string;
  name: string;
  description: string;
  category: 'Gold Jewelry' | 'Silver Jewelry' | 'Diamond Jewelry';
  images: { url: string; publicId: string }[];
  isPublished: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface PurchaseRequest {
  id?: string;
  _id?: string;
  customerName: string;
  email: string;
  phone: string;
  country: string;
  product: Product | string;
  quantity: number;
  budget?: string;
  preferredMetal?: string;
  preferredStone?: string;
  ringSize?: string;
  message?: string;
  contactMethod: 'email' | 'phone' | 'whatsapp';
  requestStatus?: 'New' | 'Contacted' | 'Quotation Sent' | 'Negotiating' | 'Approved' | 'Rejected' | 'Completed';
  notes?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface FilterState {
  category: Category;
  minPrice: number;
  maxPrice: number;
  searchQuery: string;
  sortBy: 'featured' | 'price-asc' | 'price-desc' | 'rating' | 'newest';
  inStockOnly: boolean;
}

export interface Toast {
  id: string;
  title: string;
  message: string;
  type?: 'info' | 'success' | 'error';
}
