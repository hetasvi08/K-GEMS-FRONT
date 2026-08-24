import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { Mail, Phone, MapPin, Clock, Search, Loader, CheckCircle2 } from 'lucide-react';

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

export const ContactPage: React.FC = () => {
  const { addToast } = useShop();

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    countryCode: '+41',
    email: '',
    address: '',
    inquiryType: 'general',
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

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.firstName && formData.email && formData.message) {
      setIsSubmitting(true);
      addToast(
        'Concierge Message Received',
        `Thank you ${formData.firstName}. Our Gothenburg team will respond within 4 hours.`,
        'success'
      );
    }
  };

  const boutiques = [
    {
      city: 'Gothenburg Flagship',
      address: 'Kungsportsavenyn 14, 411 36 Göteborg, Sweden',
      phone: '+46 31 740 88 00',
      hours: 'Mon – Fri: 10:00 – 19:00 | Sat: 11:00 – 17:00'
    },
  ];

  return (
    <div className="animate-[fadeIn_0.5s_ease-out]">
      {/* 1. Dark Editorial Hero */}
      <section className="relative pt-[160px] pb-32 bg-[#111111] text-center px-6">
        <div className="container mx-auto max-w-[800px]">
          <span className="font-body uppercase tracking-[0.2em] text-[0.65rem] font-medium text-accent-gold block mb-6">
            MAKE CONTACT
          </span>
          <h1 className="font-heading text-[clamp(2.5rem,5vw,3.8rem)] text-white font-normal leading-[1.2] mb-8">
            Unique jewelry pieces that highlight your personality.
          </h1>
          <p className="text-[1.05rem] text-[#A0A0A0] leading-[1.8] max-w-[600px] mx-auto font-light">
            Whether scheduling a private interior styling consultation or inquiring about bespoke ceramic commissions, our concierge team is at your service.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-6 py-24 md:px-10 max-w-[1400px]">
        {/* Form & Info Split Section */}
        <div className="grid grid-cols-[repeat(auto-fit,minmax(340px,1fr))] gap-16 mb-24">
          {/* Form Side */}
          <div className="bg-white rounded-2xl p-12 border border-border-light shadow-md">
            <h2 className="font-heading text-[1.5rem] mb-6 text-text-primary">
              Send a Concierge Inquiry
            </h2>

            {isSubmitting ? (
              <div className="text-center py-12 px-4">
                <CheckCircle2 size={48} className="text-status-success mx-auto mb-4" />
                <h3 className="font-heading text-[1.3rem] mb-2 text-text-primary">
                  Inquiry Dispatched
                </h3>
                <p className="text-[0.9rem] text-text-secondary leading-[1.6]">
                  A confirmation email has been sent to <strong className="text-text-primary">{formData.email}</strong>. Our Scandinavian concierge will contact you shortly.
                </p>
              </div>
            ) : (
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
                  <label className="text-[0.8rem] text-text-primary">Inquiry Topic</label>
                  <select
                    value={formData.inquiryType}
                    onChange={(e) => setFormData({ ...formData, inquiryType: e.target.value })}
                    className="w-full p-3.5 rounded-lg border border-border-light bg-transparent focus:outline-none focus:border-text-primary transition-colors text-sm"
                  >
                    <option value="general">General Support & Order Status</option>
                    <option value="interior">Interior Styling Consultation</option>
                    <option value="custom">Bespoke Ceramic Commission</option>
                    <option value="wholesale">Wholesale & Trade Guild</option>
                  </select>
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
            )}
          </div>

          {/* Boutiques & Map Info Side */}
          <div className="flex flex-col gap-8">
            <h2 className="font-heading text-[1.5rem] mb-2 text-text-primary">
              Contact Us
            </h2>
            <div className="bg-white rounded-xl p-7 border border-border-light shadow-sm transition-transform duration-300 hover:-translate-y-1 hover:shadow-md">
              <div className="flex flex-col gap-5 text-text-secondary text-[0.95rem]">
                <div className="flex items-start gap-3">
                  <MapPin size={20} className="text-accent-gold shrink-0 mt-1" />
                  <span className="leading-[1.6]">
                    Silverstone Arcade<br />
                    Near Kantheriya Hanuman Circle<br />
                    Causeway Link Road<br />
                    Katargam, Surat, Gujarat, India
                  </span>
                </div>
                <div className="flex items-center gap-3 mt-2">
                  <Phone size={20} className="text-accent-gold shrink-0" />
                  <span>+91 96878 52269</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
