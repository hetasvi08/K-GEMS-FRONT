import React, { useState, useEffect } from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import api from '../services/api';
import { useShop } from '../context/ShopContext';
import { Product } from '../types';

interface CollectionPageProps {
  category: 'Gold Jewelry' | 'Silver Jewelry' | 'Diamond Jewelry';
}

export const CollectionPage: React.FC<CollectionPageProps> = ({ category }) => {
  const { navigateToProductDetail, openPurchaseRequest, setCurrentPage } = useShop();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      setError('');
      try {
        const res = await api.get(`/products?category=${encodeURIComponent(category)}&isPublished=true`);
        if (res.data.success) {
          setProducts(res.data.products);
        }
      } catch (err) {
        setError('Unable to load products. Please try again.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    
    fetchProducts();
  }, [category]);

  return (
    <div className="animate-[fadeIn_0.5s_ease-out] bg-bg-main min-h-screen pt-[var(--color-nav-height)] md:pt-[84px]">
      
      {/* Hero Section */}
      <section className="bg-bg-secondary py-16 md:py-24 border-b border-border-light text-center px-6">
        <h1 className="font-heading text-[clamp(2.5rem,4vw,4rem)] text-text-primary mb-4">
          {category}
        </h1>
        <p className="text-text-secondary max-w-2xl mx-auto">
          Discover our exquisite {category.toLowerCase()} collection, crafted with precision and passion.
        </p>
      </section>

      {/* Products Grid */}
      <section className="py-16 md:py-24 container mx-auto px-6 max-w-[1400px]">
        {loading ? (
          <div className="flex justify-center items-center py-20">
             <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-accent-gold"></div>
             <span className="ml-4 text-text-secondary">Loading products...</span>
          </div>
        ) : error ? (
          <div className="text-center text-status-error py-20">
            {error}
          </div>
        ) : products.length === 0 ? (
          <div className="text-center text-text-secondary py-20">
            No products available in this category.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {products.map(product => (
              <div key={product._id} className="group flex flex-col bg-white rounded-xl overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.05)] hover:shadow-[0_12px_36px_rgba(0,0,0,0.1)] transition-all duration-300">
                
                {/* Image Container */}
                <div 
                  className="relative aspect-[3/4] bg-gray-50 overflow-hidden cursor-pointer"
                  onClick={() => navigateToProductDetail(product._id as string)}
                >
                  {product.images && product.images.length > 0 ? (
                    <img 
                      src={product.images[0].url} 
                      alt={product.name} 
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center text-gray-400">
                      No Image
                    </div>
                  )}
                </div>
                
                {/* Product Info */}
                <div className="p-5 md:p-6 flex flex-col flex-1 bg-white">
                  <h3 
                    className="font-serif text-[1.4rem] text-[#C9A46C] mb-1.5 cursor-pointer hover:opacity-80 transition-opacity capitalize"
                    onClick={() => navigateToProductDetail(product._id as string)}
                  >
                    {product.name}
                  </h3>
                  <p className="text-[13px] text-gray-500 line-clamp-1 mb-6 flex-1 font-medium">
                    {product.description || "Shree Radhika Gems"}
                  </p>
                  
                  <div className="flex items-center gap-3 mt-auto">
                    <button 
                      onClick={() => openPurchaseRequest(product)}
                      className="flex-1 bg-[#333333] text-white py-3 px-4 text-xs tracking-wider uppercase rounded font-semibold hover:bg-black transition-colors"
                    >
                      Enquire
                    </button>
                    <button 
                      onClick={() => navigateToProductDetail(product._id as string)}
                      className="w-11 h-11 border border-gray-200 rounded flex items-center justify-center text-gray-700 hover:bg-gray-50 hover:border-gray-300 transition-colors flex-shrink-0"
                      aria-label="View details"
                    >
                      <ArrowRight size={18} strokeWidth={1.5} />
                    </button>
                  </div>
                </div>
                
              </div>
            ))}
          </div>
        )}
      </section>

      {/* "Didn't find what you were looking for?" Section */}
      <section className="relative bg-[#FAFAFA] py-24 md:py-32 overflow-hidden mt-12">
        <div className="container mx-auto px-6 relative z-10">
          
          <div className="max-w-2xl mx-auto text-center flex flex-col items-center">
            <h2 className="text-4xl md:text-5xl lg:text-6xl text-gray-900 font-light tracking-tight mb-6 leading-tight font-heading">
              Didn't <span className="italic font-serif text-gray-700">find what you were</span><br/>looking for?
            </h2>
            
            <p className="text-gray-500 mb-8 max-w-sm">
              Perhaps your perfect piece of jewelry is waiting for you in one of our other collections.
            </p>
            
            <button 
              onClick={() => {
                window.scrollTo(0, 0);
                setCurrentPage('home');
              }}
              className="bg-[#333333] text-white px-8 py-3.5 text-sm uppercase tracking-wider font-medium rounded hover:bg-[#1a1a1a] transition-colors flex items-center gap-2 mb-16 shadow-lg shadow-black/10"
            >
              Discover collections <ArrowRight size={16} />
            </button>

            <div className="max-w-md mx-auto text-center space-y-6">
              <p className="text-gray-600 text-sm md:text-base leading-relaxed">
                Some pieces of jewelry are just right from the start.<br/>
                <strong className="font-semibold text-gray-800">Others</strong> only come about from a desire.
              </p>
              
              <p className="text-gray-600 text-sm md:text-base leading-relaxed">
                Using <span className="italic">exquisite gemstones</span> and with personal consultation, we create your individual piece of jewelry, as unique as you are.
              </p>

              <div className="pt-4">
                <p className="text-gray-600 text-sm mb-4">
                  Get in touch with us.<br/>
                  We would be happy to advise you on your jewelry dreams.
                </p>
                <button 
                  onClick={() => openPurchaseRequest(null)}
                  className="inline-block border-b border-gray-900 pb-1 text-sm text-gray-900 font-medium hover:text-accent-gold hover:border-accent-gold transition-colors"
                >
                  Personal consultation
                </button>
              </div>
            </div>
          </div>

        </div>

        {/* Floating Images for Desktop */}
        <div className="hidden lg:block absolute inset-0 pointer-events-none">
          {/* Top Left */}
          <div className="absolute top-[10%] left-[8%] w-[180px] h-[220px] rounded-2xl overflow-hidden shadow-xl transform -rotate-2">
            <img 
              src="https://plus.unsplash.com/premium_photo-1681276170281-cf50a487a1b7?q=80&w=600&auto=format&fit=crop" 
              alt="Hands with rings" 
              className="w-full h-full object-cover"
            />
          </div>
          
          {/* Bottom Left */}
          <div className="absolute bottom-[20%] left-[15%] w-[200px] h-[250px] rounded-2xl overflow-hidden shadow-xl transform rotate-3">
            <img 
              src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=600&auto=format&fit=crop" 
              alt="Necklace on chest" 
              className="w-full h-full object-cover"
            />
          </div>

          {/* Top Right */}
          <div className="absolute top-[15%] right-[22%] w-[160px] h-[200px] rounded-2xl overflow-hidden shadow-xl transform rotate-2">
            <img 
              src="https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=600&auto=format&fit=crop" 
              alt="Woman profile" 
              className="w-full h-full object-cover"
            />
          </div>

          {/* Mid Right (Far) */}
          <div className="absolute top-[35%] right-[5%] w-[220px] h-[160px] rounded-2xl overflow-hidden shadow-xl transform -rotate-1">
            <img 
              src="https://images.unsplash.com/photo-1722410180687-b05b50922362?q=80&w=600&auto=format&fit=crop" 
              alt="Diamond close up" 
              className="w-full h-full object-cover"
            />
          </div>

          {/* Bottom Right */}
          <div className="absolute bottom-[10%] right-[15%] w-[180px] h-[240px] rounded-2xl overflow-hidden shadow-xl transform -rotate-3">
            <img 
              src="https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=600&auto=format&fit=crop" 
              alt="Hand with diamond ring" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

    </div>
  );
};
