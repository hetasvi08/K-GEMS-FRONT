import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { Diamond, ArrowRight, Instagram, Youtube, Facebook, MapPin, Phone } from 'lucide-react';
import logo from '../assets/3.png';

export const Footer: React.FC = () => {
  const { setCurrentPage, addToast } = useShop();
  const [email, setEmail] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      addToast(
        'VIP Access Granted',
        'Thank you for subscribing to Shree Radhika Gems. Check your email for an exclusive welcome offer.',
        'success'
      );
      setEmail('');
    }
  };

  return (
    <footer className="bg-[#2D2D2D] text-[#F8F6F2] pt-20 pb-12 mt-0">
      <div className="container mx-auto px-6 md:px-10 max-w-[2500px]">
        
        {/* Links Navigation Grid */}
        <div className="grid grid-cols-[repeat(auto-fit,minmax(180px,1fr))] gap-12 py-16 border-b border-white/10">
          {/* Column 1 */}
          {/* Brand Story */}
          <div>
            <button
            onClick={() => setCurrentPage('home')}
            className="flex items-center gap-2.5 text-left"
          >
            <img 
              src={logo}
              alt="SR & Co. Shree Radhika Gems" 
              className={`h-[50px] md:h-[100px] object-contain transition-all duration-400 ease-in-out `}
            />
          </button>
            <p className="text-[#DCCBB8] text-[0.95rem] leading-[1.8] mb-8 max-w-[400px]">
              Crafting extraordinary moments with ethically sourced diamonds and pure precious metals. Each piece is an heirloom designed to last generations.
            </p>
            <div className="flex gap-5 text-accent-gold">
              <Instagram size={22} className="cursor-pointer transition-colors duration-300 hover:text-white" />
              <Facebook size={22} className="cursor-pointer transition-colors duration-300 hover:text-white" />
              <Youtube size={22} className="cursor-pointer transition-colors duration-300 hover:text-white" />
            </div>
          </div>

          {/* Column 2 */}
          <div>
            <h5 className="font-heading text-[1.1rem] text-white mb-6 tracking-[0.05em]">
              Menu
            </h5>
            <ul className="list-none flex flex-col gap-4 text-[0.9rem] text-[#DCCBB8]">
              <li><button onClick={() => setCurrentPage('home')} className="transition-colors duration-200 text-left hover:text-white">Home</button></li>
              <li><button onClick={() => setCurrentPage('shop')} className="transition-colors duration-200 text-left hover:text-white">Collection</button></li>
              <li><button onClick={() => setCurrentPage('about')} className="transition-colors duration-200 text-left hover:text-white">About Us</button></li>
              <li><button onClick={() => setCurrentPage('contact')} className="transition-colors duration-200 text-left hover:text-white">Contact Us</button></li>
            </ul>
          </div>

          {/* Column 3 */}
          <div>
            <h5 className="font-heading text-[1.1rem] text-white mb-6 tracking-[0.05em]">
              Contact Us
            </h5>
            <div className="flex flex-col gap-5 text-[#DCCBB8] text-[0.9rem]">
              <div className="flex items-start gap-3">
                <MapPin size={18} className="text-accent-gold shrink-0 mt-1" />
                <span className="leading-[1.6]">Silverstone Arcade<br />Near Kantheriya Hanuman Circle<br />Causeway Link Road<br />Katargam, Surat, Gujarat, India</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={18} className="text-accent-gold shrink-0" />
                <span>+91 96878 52269</span>
              </div>
            </div>
          </div>

          {/* Newsletter Box */}
          <div className="bg-white/5 rounded-2xl p-6 lg:p-8 flex flex-col justify-center">
            <h4 className="font-heading text-[1.2rem] lg:text-[1.4rem] text-white mb-3">
              The Inner Circle
            </h4>
            <p className="text-[0.85rem] lg:text-[0.9rem] text-[#DCCBB8] mb-6 leading-[1.6]">
              Subscribe to receive private collection previews, exclusive invitations, and an elegant welcome gift on your first purchase.
            </p>
            <form onSubmit={handleSubscribe} className="relative w-full">
              <input
                type="email"
                required
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-5 pr-14 py-3.5 text-[0.85rem] rounded-lg border border-white/15 bg-transparent text-white outline-none transition-colors duration-300 focus:border-accent-gold"
              />
              <button
                type="submit"
                className="absolute right-1.5 top-1.5 bottom-1.5 px-4 bg-accent-gold text-white rounded-md border-none cursor-pointer flex items-center justify-center transition-colors duration-300 hover:bg-accent-gold-hover"
              >
                <ArrowRight size={18} />
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-wrap items-center justify-between gap-6 pt-8 text-[0.85rem] text-[#888888]">
          <div>
            © {new Date().getFullYear()} SHREE RADHIKA GEMS. All rights reserved.
          </div>

          {/* Payment Simulation Badges */}
          <div className="flex items-center gap-4 tracking-[0.1em] text-[0.7rem]">
            <span>VISA</span>
            <span>MASTERCARD</span>
            <span>AMEX</span>
            <span>APPLE PAY</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
