import React from 'react';
import { useShop } from '../context/ShopContext';
import { CATEGORIES } from '../data/products';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Category } from '../types';

interface MegaMenuProps {
  onClose: () => void;
}

export const MegaMenu: React.FC<MegaMenuProps> = ({ onClose }) => {
  const { setCurrentPage } = useShop();

  const handleCategoryClick = (catId: string) => {
    onClose();
    setCurrentPage('shop');
  };

  return (
    <div
      className="absolute top-full left-0 right-0 bg-[#fdfbf7]/98 border-b border-border-medium shadow-lg py-10 z-[900] animate-[fadeIn_0.6s_cubic-bezier(0.16,1,0.3,1)_forwards] backdrop-blur-[16px]"
      onMouseLeave={onClose}
    >
      <div className="container mx-auto px-6 md:px-10 max-w-[1400px] grid grid-cols-4 gap-10">
        {/* Collections */}
        <div>
          <h4 className="font-heading text-[1.1rem] text-text-primary mb-5 border-b border-border-light pb-2">
            Collections
          </h4>
          <ul className="list-none flex flex-col gap-3">
            {CATEGORIES.slice(1).map((cat) => (
              <li key={cat.id}>
                <button
                  onClick={() => handleCategoryClick(cat.id)}
                  className="text-[0.9rem] text-text-secondary flex items-center gap-2 transition-colors duration-200 hover:text-accent-gold group"
                >
                  <ArrowRight size={14} className="text-accent-gold group-hover:text-accent-gold" />
                  {cat.name}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Featured Editorial */}
        <div>
          <h4 className="font-heading text-[1.1rem] text-text-primary mb-5 border-b border-border-light pb-2">
            The Nordic Edit
          </h4>
          <ul className="list-none flex flex-col gap-3">
            <li>
              <button onClick={() => { onClose(); setCurrentPage('shop'); }} className="text-[0.9rem] text-text-secondary hover:text-accent-gold transition-colors duration-200">
                New Autumn Arrivals 2026
              </button>
            </li>
            <li>
              <button onClick={() => { onClose(); setCurrentPage('shop'); }} className="text-[0.9rem] text-text-secondary hover:text-accent-gold transition-colors duration-200">
                Småland Stoneware Signature
              </button>
            </li>
            <li>
              <button onClick={() => { onClose(); setCurrentPage('shop'); }} className="text-[0.9rem] text-text-secondary hover:text-accent-gold transition-colors duration-200">
                Subarctic Botanical Scents
              </button>
            </li>
            <li>
              <button onClick={() => { onClose(); setCurrentPage('about'); }} className="text-[0.9rem] text-text-secondary hover:text-accent-gold transition-colors duration-200">
                Our Artisan Guild & Heritage
              </button>
            </li>
          </ul>
        </div>

        {/* Visual Promotion 1 */}
        <div
          onClick={() => { onClose(); setCurrentPage('shop'); }}
          className="relative rounded-[16px] overflow-hidden cursor-pointer h-[220px] group"
        >
          <img
            src="https://images.unsplash.com/photo-1612196808214-b7e239e5f6b7?auto=format&fit=crop&w=600&q=80"
            alt="Ceramics Collection"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#22201f]/75 to-transparent p-5 flex flex-col justify-end text-white">
            <span className="badge-gold self-start mb-2 inline-block px-3 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.08em] rounded-full">
              Spotlight
            </span>
            <div className="font-heading text-[1.1rem]">
              Hand-Thrown Stoneware
            </div>
            <div className="text-[0.75rem] opacity-90">Discover Småland Ceramics</div>
          </div>
        </div>

        {/* Visual Promotion 2 */}
        <div
          onClick={() => { onClose(); setCurrentPage('shop'); }}
          className="relative rounded-[16px] overflow-hidden cursor-pointer h-[220px] group"
        >
          <img
            src="https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=600&q=80"
            alt="Cashmere Collection"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#22201f]/75 to-transparent p-5 flex flex-col justify-end text-white">
            <span className="badge-dark self-start mb-2 inline-block px-3 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.08em] rounded-full bg-text-primary text-bg-main">
              Textiles
            </span>
            <div className="font-heading text-[1.1rem]">
              Grade-A Mongolian Cashmere
            </div>
            <div className="text-[0.75rem] opacity-90">Explore Pure Throws</div>
          </div>
        </div>
      </div>
    </div>
  );
};
