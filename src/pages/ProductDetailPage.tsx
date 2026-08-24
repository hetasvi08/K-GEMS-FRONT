import React, { useState, useEffect } from 'react';
import { ArrowLeft, MessageCircle, FileText } from 'lucide-react';
import api from '../services/api';
import { useShop } from '../context/ShopContext';
import { Product } from '../types';

export const ProductDetailPage: React.FC = () => {
  const { selectedProductId, setCurrentPage, openPurchaseRequest } = useShop();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      setError('');
      try {
        const res = await api.get(`/products/${selectedProductId}`);
        if (res.data.success) {
          setProduct(res.data.product);
        }
      } catch (err) {
        setError('Unable to load product details.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    if (selectedProductId) {
      fetchProduct();
    }
  }, [selectedProductId]);

  const handleWhatsApp = () => {
    if (!product) return;
    const message = `Hello, I'm interested in the ${product.name} (${product.category}). Could you provide more details?`;
    window.open(`https://wa.me/919000000000?text=${encodeURIComponent(message)}`, '_blank');
  };

  const goBack = () => {
    if (product) {
      if (product.category === 'Gold Jewelry') setCurrentPage('gold-jewellery');
      else if (product.category === 'Silver Jewelry') setCurrentPage('silver-jewellery');
      else if (product.category === 'Diamond Jewelry') setCurrentPage('diamond-jewellery');
      else setCurrentPage('home');
    } else {
      setCurrentPage('home');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen pt-[var(--color-nav-height)] md:pt-[84px] flex items-center justify-center bg-bg-main">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-accent-gold"></div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen pt-[var(--color-nav-height)] md:pt-[84px] flex flex-col items-center justify-center bg-bg-main px-6">
        <h2 className="text-2xl text-status-error mb-4">{error || 'Product not found'}</h2>
        <button onClick={() => setCurrentPage('home')} className="px-6 py-2 border border-text-primary rounded text-text-primary hover:bg-gray-50">
          Return Home
        </button>
      </div>
    );
  }

  return (
    <div className="animate-[fadeIn_0.5s_ease-out] bg-bg-main min-h-screen pt-[var(--color-nav-height)] md:pt-[84px]">
      <div className="container mx-auto px-6 max-w-[1200px] py-12">
        <button 
          onClick={goBack}
          className="flex items-center gap-2 text-text-secondary hover:text-text-primary transition-colors mb-8 text-sm uppercase tracking-wider"
        >
          <ArrowLeft size={16} /> Back to Collection
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          
          {/* Images Section */}
          <div className="space-y-4">
            <div className="relative pt-[120%] bg-gray-50 rounded-xl overflow-hidden shadow-sm">
              {product.images && product.images.length > 0 ? (
                <img 
                  src={product.images[activeImageIndex].url} 
                  alt={product.name} 
                  className="absolute inset-0 w-full h-full object-cover"
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center text-gray-400">
                  No Image Available
                </div>
              )}
            </div>

            {product.images && product.images.length > 1 && (
              <div className="grid grid-cols-4 md:grid-cols-5 gap-4">
                {product.images.map((img, idx) => (
                  <button
                    key={img.publicId}
                    onClick={() => setActiveImageIndex(idx)}
                    className={`relative pt-[100%] rounded-lg overflow-hidden border-2 transition-all ${
                      activeImageIndex === idx ? 'border-accent-gold opacity-100' : 'border-transparent opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img 
                      src={img.url} 
                      alt={`${product.name} thumbnail ${idx + 1}`} 
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Details Section */}
          <div className="flex flex-col">
            <span className="text-accent-gold text-xs uppercase tracking-widest font-semibold mb-3">
              {product.category}
            </span>
            <h1 className="font-heading text-3xl md:text-4xl text-text-primary mb-6 leading-tight">
              {product.name}
            </h1>
            
            <div className="h-px w-full bg-border-light mb-8"></div>
            
            <div className="prose prose-sm md:prose-base text-text-secondary mb-10 whitespace-pre-line leading-relaxed">
              {product.description}
            </div>

            <div className="mt-auto space-y-4 flex flex-col sm:flex-row gap-4 sm:space-y-0">
              <button 
                onClick={() => openPurchaseRequest(product)}
                className="flex-1 bg-text-primary text-bg-main py-4 px-6 rounded-lg font-medium tracking-wide uppercase text-sm hover:bg-accent-gold transition-colors flex items-center justify-center gap-2 shadow-lg shadow-black/10"
              >
                <FileText size={18} />
                Send Request
              </button>
              
              <button 
                onClick={handleWhatsApp}
                className="flex-1 bg-[#25D366] text-white py-4 px-6 rounded-lg font-medium tracking-wide uppercase text-sm hover:bg-[#128C7E] transition-colors flex items-center justify-center gap-2 shadow-lg shadow-[#25D366]/20"
              >
                <MessageCircle size={18} />
                WhatsApp
              </button>
            </div>
            
            <div className="mt-12 text-sm text-text-muted flex items-start gap-4 p-4 bg-bg-secondary rounded-lg">
              <span className="shrink-0 text-xl">✨</span>
              <p>Each piece at Shree Radhika Gems is meticulously crafted and undergoes rigorous quality inspection before leaving our workshop.</p>
            </div>
            
          </div>

        </div>
      </div>
    </div>
  );
};
