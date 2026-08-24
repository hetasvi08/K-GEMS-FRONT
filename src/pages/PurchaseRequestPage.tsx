import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { MapPin, Phone, Mail, Loader, Search } from 'lucide-react';
import api from '../services/api';

const COUNTRY_CODES = [
  { name: 'Afghanistan', dial_code: '+93', code: 'AF', flag: '🇦🇫' },
  { name: 'Albania', dial_code: '+355', code: 'AL', flag: '🇦🇱' },
  { name: 'Algeria', dial_code: '+213', code: 'DZ', flag: '🇩🇿' },
  { name: 'Andorra', dial_code: '+376', code: 'AD', flag: '🇦🇩' },
  { name: 'Angola', dial_code: '+244', code: 'AO', flag: '🇦🇴' },
  { name: 'Argentina', dial_code: '+54', code: 'AR', flag: '🇦🇷' },
  { name: 'Australia', dial_code: '+61', code: 'AU', flag: '🇦🇺' },
  { name: 'Austria', dial_code: '+43', code: 'AT', flag: '🇦🇹' },
  { name: 'Bahrain', dial_code: '+973', code: 'BH', flag: '🇧🇭' },
  { name: 'Bangladesh', dial_code: '+880', code: 'BD', flag: '🇧🇩' },
  { name: 'Belgium', dial_code: '+32', code: 'BE', flag: '🇧🇪' },
  { name: 'Brazil', dial_code: '+55', code: 'BR', flag: '🇧🇷' },
  { name: 'Canada', dial_code: '+1', code: 'CA', flag: '🇨🇦' },
  { name: 'China', dial_code: '+86', code: 'CN', flag: '🇨🇳' },
  { name: 'Colombia', dial_code: '+57', code: 'CO', flag: '🇨🇴' },
  { name: 'Denmark', dial_code: '+45', code: 'DK', flag: '🇩🇰' },
  { name: 'Egypt', dial_code: '+20', code: 'EG', flag: '🇪🇬' },
  { name: 'Finland', dial_code: '+358', code: 'FI', flag: '🇫🇮' },
  { name: 'France', dial_code: '+33', code: 'FR', flag: '🇫🇷' },
  { name: 'Germany', dial_code: '+49', code: 'DE', flag: '🇩🇪' },
  { name: 'Greece', dial_code: '+30', code: 'GR', flag: '🇬🇷' },
  { name: 'Hong Kong', dial_code: '+852', code: 'HK', flag: '🇭🇰' },
  { name: 'India', dial_code: '+91', code: 'IN', flag: '🇮🇳' },
  { name: 'Indonesia', dial_code: '+62', code: 'ID', flag: '🇮🇩' },
  { name: 'Ireland', dial_code: '+353', code: 'IE', flag: '🇮🇪' },
  { name: 'Israel', dial_code: '+972', code: 'IL', flag: '🇮🇱' },
  { name: 'Italy', dial_code: '+39', code: 'IT', flag: '🇮🇹' },
  { name: 'Japan', dial_code: '+81', code: 'JP', flag: '🇯🇵' },
  { name: 'Kuwait', dial_code: '+965', code: 'KW', flag: '🇰🇼' },
  { name: 'Malaysia', dial_code: '+60', code: 'MY', flag: '🇲🇾' },
  { name: 'Mexico', dial_code: '+52', code: 'MX', flag: '🇲🇽' },
  { name: 'Morocco', dial_code: '+212', code: 'MA', flag: '🇲🇦' },
  { name: 'Netherlands', dial_code: '+31', code: 'NL', flag: '🇳🇱' },
  { name: 'New Zealand', dial_code: '+64', code: 'NZ', flag: '🇳🇿' },
  { name: 'Nigeria', dial_code: '+234', code: 'NG', flag: '🇳🇬' },
  { name: 'Norway', dial_code: '+47', code: 'NO', flag: '🇳🇴' },
  { name: 'Oman', dial_code: '+968', code: 'OM', flag: '🇴🇲' },
  { name: 'Pakistan', dial_code: '+92', code: 'PK', flag: '🇵🇰' },
  { name: 'Peru', dial_code: '+51', code: 'PE', flag: '🇵🇪' },
  { name: 'Philippines', dial_code: '+63', code: 'PH', flag: '🇵🇭' },
  { name: 'Poland', dial_code: '+48', code: 'PL', flag: '🇵🇱' },
  { name: 'Portugal', dial_code: '+351', code: 'PT', flag: '🇵🇹' },
  { name: 'Qatar', dial_code: '+974', code: 'QA', flag: '🇶🇦' },
  { name: 'Russia', dial_code: '+7', code: 'RU', flag: '🇷🇺' },
  { name: 'Saudi Arabia', dial_code: '+966', code: 'SA', flag: '🇸🇦' },
  { name: 'Singapore', dial_code: '+65', code: 'SG', flag: '🇸🇬' },
  { name: 'South Africa', dial_code: '+27', code: 'ZA', flag: '🇿🇦' },
  { name: 'South Korea', dial_code: '+82', code: 'KR', flag: '🇰🇷' },
  { name: 'Spain', dial_code: '+34', code: 'ES', flag: '🇪🇸' },
  { name: 'Sweden', dial_code: '+46', code: 'SE', flag: '🇸🇪' },
  { name: 'Switzerland', dial_code: '+41', code: 'CH', flag: '🇨🇭' },
  { name: 'Taiwan', dial_code: '+886', code: 'TW', flag: '🇹🇼' },
  { name: 'Thailand', dial_code: '+66', code: 'TH', flag: '🇹🇭' },
  { name: 'Turkey', dial_code: '+90', code: 'TR', flag: '🇹🇷' },
  { name: 'United Arab Emirates', dial_code: '+971', code: 'AE', flag: '🇦🇪' },
  { name: 'United Kingdom', dial_code: '+44', code: 'GB', flag: '🇬🇧' },
  { name: 'United States', dial_code: '+1', code: 'US', flag: '🇺🇸' },
  { name: 'Vietnam', dial_code: '+84', code: 'VN', flag: '🇻🇳' },
];

export const PurchaseRequestPage: React.FC = () => {
  const { purchaseRequestProduct, setCurrentPage, addToast } = useShop();

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    countryCode: '+41',
    email: '',
    address: '',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  
  const selectedCountry = COUNTRY_CODES.find(c => c.dial_code === formData.countryCode) || COUNTRY_CODES.find(c => c.code === 'CH');
  
  const filteredCountries = COUNTRY_CODES.filter(country => 
    country.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    country.dial_code.includes(searchQuery)
  );

  // If there's no product, fallback gracefully or navigate away
  const productTitle = purchaseRequestProduct?.name || 'Unknown Product';
  const productImage = purchaseRequestProduct?.images?.[0]?.url || 'https://images.unsplash.com/photo-1599643478514-4a1101859bb3?q=80&w=2000&auto=format&fit=crop';

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const payload = {
        customerName: `${formData.firstName} ${formData.lastName}`.trim(),
        email: formData.email,
        phone: `${formData.countryCode} ${formData.phone}`,
        country: formData.address, // mapping address to country/location field for now
        message: formData.message,
        product: purchaseRequestProduct?._id || purchaseRequestProduct?.id || 'unknown',
        contactMethod: 'email',
        quantity: 1,
      };
      
      const res = await api.post('/purchase-request', payload);
      
      if (res.data.success) {
        setCurrentPage('success');
      }
    } catch (error: any) {
      addToast('Error', error.response?.data?.message || 'Failed to submit request. Please try again.', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FDFBF7] animate-[fadeIn_0.5s_ease-out]">
      {/* Dark Header Section */}
      <div className="bg-[#050505] text-white pt-[calc(var(--color-nav-height)+4rem)] pb-24 md:pt-[180px] md:pb-[140px] px-6">
        <div className="container mx-auto max-w-[1200px]">
          <h1 className="font-heading text-4xl md:text-6xl lg:text-[4.5rem] leading-[1.1] font-light mb-6">
            <span className="italic font-serif">Purchase inquiry</span><br />
            for the piece of jewelry
          </h1>
          <div className="text-[0.95rem] md:text-[1.05rem] text-gray-300 max-w-xl font-light leading-relaxed">
            <p className="mb-4">Thank you for your interest in this piece of jewelry.</p>
            <p>We would be happy to contact you to discuss individual requests and details.</p>
          </div>
        </div>
      </div>

      {/* Main Content Section */}
      <div className="container mx-auto max-w-[1200px] px-6 py-16 md:py-24">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">
          
          {/* Left Column: Form */}
          <div className="flex-1 bg-white p-8 md:p-12 rounded-2xl shadow-[0_4px_24px_rgba(0,0,0,0.03)]">
            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label className="text-[0.8rem] text-text-primary">First name *</label>
                  <input required type="text" name="firstName" value={formData.firstName} onChange={handleChange} className="w-full p-3.5 rounded-lg border border-border-light bg-transparent focus:outline-none focus:border-text-primary transition-colors text-sm" />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-[0.8rem] text-text-primary">Last name *</label>
                  <input required type="text" name="lastName" value={formData.lastName} onChange={handleChange} className="w-full p-3.5 rounded-lg border border-border-light bg-transparent focus:outline-none focus:border-text-primary transition-colors text-sm" />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-[0.8rem] text-text-primary">Telephone number *</label>
                <div className="flex relative">
                  <div 
                    className="px-4 py-3.5 border border-r-0 border-border-light rounded-l-lg bg-white flex items-center justify-center cursor-pointer hover:bg-gray-50 min-w-[60px]"
                    onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  >
                    <img 
                      src={`https://flagcdn.com/w20/${(selectedCountry?.code || 'CH').toLowerCase()}.png`} 
                      srcSet={`https://flagcdn.com/w40/${(selectedCountry?.code || 'CH').toLowerCase()}.png 2x`}
                      alt={selectedCountry?.name || 'Switzerland'} 
                      width="20" 
                    />
                    <span className="ml-2 text-[0.6rem] text-text-secondary">▼</span>
                  </div>
                  
                  {isDropdownOpen && (
                    <div className="absolute top-full left-0 mt-1 w-[320px] bg-white border border-border-medium rounded-lg shadow-lg z-50 max-h-[300px] overflow-hidden flex flex-col">
                      <div className="p-3 border-b border-border-light">
                        <div className="relative">
                          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                          <input 
                            type="text" 
                            placeholder="Search" 
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-9 pr-3 py-2 border border-border-light rounded-md text-sm focus:outline-none focus:border-border-medium"
                          />
                        </div>
                      </div>
                      <div className="overflow-y-auto flex-1">
                        {filteredCountries.map((country, idx) => (
                          <div 
                            key={`${country.code}-${idx}`}
                            className="px-4 py-2.5 hover:bg-gray-50 cursor-pointer flex items-center gap-3 text-sm text-text-primary transition-colors"
                            onClick={() => {
                              setFormData(prev => ({ ...prev, countryCode: country.dial_code }));
                              setIsDropdownOpen(false);
                              setSearchQuery('');
                            }}
                          >
                            <img 
                              src={`https://flagcdn.com/w20/${country.code.toLowerCase()}.png`} 
                              srcSet={`https://flagcdn.com/w40/${country.code.toLowerCase()}.png 2x`}
                              alt={country.name} 
                              width="20" 
                            />
                            <span>{country.name} {country.dial_code}</span>
                          </div>
                        ))}
                        {filteredCountries.length === 0 && (
                          <div className="p-4 text-center text-sm text-gray-500">No countries found</div>
                        )}
                      </div>
                    </div>
                  )}

                  <input required type="tel" name="phone" value={formData.phone} onChange={handleChange} className="w-full p-3.5 rounded-r-lg border border-border-light bg-transparent focus:outline-none focus:border-text-primary transition-colors text-sm" />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-[0.8rem] text-text-primary">E-mail address *</label>
                <input required type="email" name="email" value={formData.email} onChange={handleChange} className="w-full p-3.5 rounded-lg border border-border-light bg-transparent focus:outline-none focus:border-text-primary transition-colors text-sm" />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-[0.8rem] text-text-primary">address *</label>
                <input required type="text" name="address" value={formData.address} onChange={handleChange} className="w-full p-3.5 rounded-lg border border-border-light bg-transparent focus:outline-none focus:border-text-primary transition-colors text-sm" />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-[0.8rem] text-text-primary">product *</label>
                <input required type="text" disabled value={productTitle} className="w-full p-3.5 rounded-lg border border-border-light bg-gray-50 text-text-secondary cursor-not-allowed text-sm" />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-[0.8rem] text-text-primary">News *</label>
                <textarea required name="message" value={formData.message} onChange={handleChange} rows={4} className="w-full p-3.5 rounded-lg border border-border-light bg-transparent focus:outline-none focus:border-text-primary transition-colors text-sm resize-none"></textarea>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="mt-4 w-full bg-[#F5F5F5] text-text-primary py-4 rounded-lg font-medium text-sm hover:bg-[#EAEAEA] transition-colors flex items-center justify-center gap-2 disabled:opacity-70"
              >
                {isSubmitting ? <Loader className="animate-spin" size={16} /> : 'Submit'}
              </button>
            </form>
          </div>

          {/* Right Column: Contact Info & Image */}
          <div className="w-full lg:w-[400px] flex flex-col gap-4">
            
            <div className="bg-white p-5 rounded-2xl shadow-[0_4px_24px_rgba(0,0,0,0.03)] flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-[#F5F5F5] flex items-center justify-center text-text-primary">
                <MapPin size={18} strokeWidth={1.5} />
              </div>
              <div>
                <div className="text-[0.75rem] font-medium text-text-primary mb-0.5">address</div>
                <div className="text-[0.85rem] text-text-secondary font-light">Habsburg, Switzerland</div>
              </div>
            </div>

            <div className="bg-white p-5 rounded-2xl shadow-[0_4px_24px_rgba(0,0,0,0.03)] flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-[#F5F5F5] flex items-center justify-center text-text-primary">
                <Phone size={18} strokeWidth={1.5} />
              </div>
              <div>
                <div className="text-[0.75rem] font-medium text-text-primary mb-0.5">Telephone number</div>
                <div className="text-[0.85rem] text-text-secondary font-light">+41 79 814 26 36</div>
              </div>
            </div>

            <div className="bg-white p-5 rounded-2xl shadow-[0_4px_24px_rgba(0,0,0,0.03)] flex items-center gap-4 mb-4">
              <div className="w-10 h-10 rounded-full bg-[#F5F5F5] flex items-center justify-center text-text-primary">
                <Mail size={18} strokeWidth={1.5} />
              </div>
              <div>
                <div className="text-[0.75rem] font-medium text-text-primary mb-0.5">e-mail</div>
                <div className="text-[0.85rem] text-text-secondary font-light">contact@shreeradhika.ch</div>
              </div>
            </div>

            <div className="rounded-2xl overflow-hidden h-[450px] shadow-[0_4px_24px_rgba(0,0,0,0.03)]">
              <img src={productImage} alt="Product showcase" className="w-full h-full object-cover" />
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};
