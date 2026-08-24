import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { FAQS } from '../data/products';
import { Search, ChevronDown, MessageSquare, HelpCircle, Mail } from 'lucide-react';

export const FAQPage: React.FC = () => {
  const { setCurrentPage } = useShop();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const categories = ['All', 'Orders & Delivery', 'Craftsmanship & Care', 'Returns & Guarantee', 'Sustainability'];

  const filteredFaqs = FAQS.filter((faq) => {
    if (selectedCategory !== 'All' && faq.category !== selectedCategory) return false;
    if (
      searchQuery &&
      !faq.question.toLowerCase().includes(searchQuery.toLowerCase()) &&
      !faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
    ) {
      return false;
    }
    return true;
  });

  return (
    <div className="animate-[fadeIn_0.5s_ease-out] py-16 pb-24">
      <div className="container mx-auto px-6 max-w-[880px]">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="font-body uppercase tracking-[0.2em] text-[0.7rem] font-semibold text-accent-gold block mb-2">SUPPORT & GUIDANCE</span>
          <h1 className="font-heading text-[clamp(2.5rem,4vw,3.5rem)] text-text-primary mb-2 leading-[1.1]">Frequently Asked Questions</h1>
          <p className="text-[1rem] text-text-secondary mt-2">
            Find immediate answers regarding international express delivery, ceramic care, and our 30-Day Living Trial guarantee.
          </p>
        </div>

        {/* Search Field */}
        <div className="relative mb-10">
          <input
            type="text"
            placeholder="Search keywords (e.g. shipping, dishwasher, cashmere, returns)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="input-field pl-12 pr-6 h-[54px] text-[1rem]"
          />
          <Search size={20} className="text-accent-gold absolute left-5 top-1/2 -translate-y-1/2" />
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2 mb-12 justify-center">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2 text-[0.85rem] rounded-full transition-all duration-200 cursor-pointer ${
                selectedCategory === cat
                  ? 'border border-text-primary bg-text-primary text-white'
                  : 'border border-border-medium bg-transparent text-text-secondary hover:border-text-primary hover:text-text-primary'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* FAQ Accordion List */}
        <div className="flex flex-col gap-4 mb-16">
          {filteredFaqs.length === 0 ? (
            <div className="text-center py-12 px-6 bg-white rounded-xl border border-border-light shadow-sm">
              <HelpCircle size={40} className="text-border-medium mx-auto mb-4" />
              <h3 className="font-heading text-[1.2rem] text-text-primary mb-2">No matching questions found</h3>
              <p className="text-[0.875rem] text-text-muted">Try searching for alternate terms or reach out to our concierge.</p>
            </div>
          ) : (
            filteredFaqs.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-xl border border-border-light shadow-sm overflow-hidden"
                >
                  <button
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full py-6 px-7 flex items-center justify-between text-left font-heading text-[1.1rem] text-text-primary cursor-pointer hover:bg-gray-50 transition-colors"
                  >
                    <div>
                      <span className="bg-bg-secondary text-text-secondary border border-border-medium inline-block px-2 py-0.5 text-[0.65rem] font-semibold uppercase tracking-[0.05em] rounded-full mb-1.5">{faq.category}</span>
                      <div>{faq.question}</div>
                    </div>
                    <ChevronDown
                      size={20}
                      className="text-accent-gold shrink-0 transition-transform duration-300"
                      style={{
                        transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)'
                      }}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-7 pb-6 pt-0 text-[0.95rem] text-text-secondary leading-[1.7] border-t border-border-light mt-4 pt-4">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

        {/* Support Box */}
        <div className="bg-bg-secondary rounded-2xl p-12 text-center border border-border-medium">
          <Mail size={32} className="text-accent-gold mx-auto mb-4" />
          <h3 className="font-heading text-[1.4rem] mb-2 text-text-primary">
            Still have questions?
          </h3>
          <p className="text-[0.925rem] text-text-secondary mb-6 max-w-[500px] mx-auto">
            Our Gothenburg concierge team is available Monday through Friday to assist with interior consultations, custom sizing, and order tracking.
          </p>
          <button className="btn btn-primary" onClick={() => setCurrentPage('contact')}>
            Contact Concierge Care
          </button>
        </div>
      </div>
    </div>
  );
};
