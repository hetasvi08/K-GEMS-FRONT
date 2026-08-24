import React, { useState, useEffect } from 'react';
import { useShop } from '../context/ShopContext';
import { ArrowRight, ShieldCheck, Gem, Globe, ChevronDown, Star, Leaf, Award, Box, MoveRight } from 'lucide-react';
import { ReviewSlider } from '../components/ReviewSlider';
import { testimonialService, TestimonialData } from '../services/testimonialService';
import storySectionImg from '../assets/HOME/StorySection.jpg';
import goldImg from '../assets/HOME/gold.jpg';
import silverImg from '../assets/HOME/silver.jpg';
import diamondImg from '../assets/HOME/diamond.jpg';

export const HomePage: React.FC = () => {
  const { setCurrentPage, navigateToProductDetail } = useShop();
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [apiTestimonials, setApiTestimonials] = useState<TestimonialData[]>([]);

  useEffect(() => {
    const fetchTestimonials = async () => {
      try {
        const res = await testimonialService.getTestimonials();
        if (res.success && res.data.length > 0) {
          setApiTestimonials(res.data);
        }
      } catch (error) {
        console.error('Failed to fetch testimonials:', error);
      }
    };
    fetchTestimonials();
  }, []);



  const testimonials = [
    {
      quote: "The craftsmanship is unparalleled. My engagement ring from Shree Radhika Gems catches the light perfectly from every angle.",
      author: "Eleanor V.",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80"
    },
    {
      quote: "Sublime elegance. I purchased the eternity band for our anniversary, and the quality exceeded all expectations.",
      author: "Julian M.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80"
    },
    {
      quote: "Their commitment to ethically sourced diamonds made my decision easy. Beautiful jewelry with a clear conscience.",
      author: "Sophia L.",
      image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80"
    }
  ];

  const faqs = [
    {
      question: "Are your diamonds ethically sourced?",
      answer: "Yes, all Shree Radhika Gems diamonds are conflict-free and adhere strictly to the Kimberley Process. We trace our stones from mine to maison to ensure ethical practices at every step."
    },
    {
      question: "Do you offer international shipping?",
      answer: "We provide complimentary insured express shipping globally on all orders over $500. Your piece will arrive in our signature discreet packaging."
    },
    {
      question: "What is your return policy?",
      answer: "We offer a 30-day complimentary return or exchange policy for all unworn pieces in their original pristine condition and packaging."
    },
    {
      question: "Can I customize an existing design?",
      answer: "Absolutely. Our bespoke design team can work with you to customize metals, gemstone sizes, or create a completely unique piece from scratch."
    }
  ];

  return (
    <div className="animate-[fadeIn_0.5s_ease-out] bg-bg-main">
      {/* 1. Fullscreen Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden bg-[#2D2D2D] text-white px-6 -mt-[var(--color-nav-height)] md:-mt-[84px]">
        <div
          className="absolute inset-0 bg-cover bg-[center_30%] opacity-80"
          style={{ backgroundImage: `url('/3.png')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/40" />

        <div className="container mx-auto px-6 md:px-10 max-w-[900px] relative z-10 text-center pt-[var(--color-nav-height)] md:pt-[84px]">
          <span className="font-body uppercase tracking-[0.2em] text-[0.8rem] text-accent-gold block mb-6">
            Fine Jewelry Collection
          </span>

          <h1 className="font-heading text-[clamp(3rem,6vw,5.5rem)] font-normal leading-[1.1] mb-6 text-white">
            Crafted to Shine.<br />
            <span className="italic text-[#F8F6F2]">Designed to Last.</span>
          </h1>

          <p className="font-body text-[1.1rem] text-white/85 max-w-[600px] mx-auto mb-12 leading-[1.6] font-light">
            Discover extraordinary moments captured in ethically sourced diamonds and pure precious metals.
          </p>

          <button
            onClick={() => setCurrentPage('shop')}
            className="bg-accent-gold text-white rounded-full py-4 px-10 font-body text-[0.85rem] uppercase tracking-[0.1em] font-medium inline-flex items-center gap-3 transition-all duration-300 hover:bg-accent-gold-hover hover:-translate-y-0.5"
          >
            Explore Collection <MoveRight size={18} />
          </button>
        </div>
      </section>

      {/* 2. Trust Features */}
      <section className="bg-bg-main py-16 border-b border-border-light">
        <div className="container mx-auto px-6 md:px-10 max-w-[1400px]">
          <div className="grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-8 text-center">
            <div className="p-4">
              <Gem size={28} className="text-text-primary mx-auto mb-4" strokeWidth={1} />
              <h3 className="font-heading text-[1.2rem] mb-2 text-text-primary">Certified Quality</h3>
              <p className="text-[0.9rem] text-text-secondary">GIA certified diamonds of the highest caliber.</p>
            </div>
            <div className="p-4">
              <Award size={28} className="text-text-primary mx-auto mb-4" strokeWidth={1} />
              <h3 className="font-heading text-[1.2rem] mb-2 text-text-primary">Handcrafted Excellence</h3>
              <p className="text-[0.9rem] text-text-secondary">Meticulously forged by master jewelers in Paris.</p>
            </div>
            <div className="p-4">
              <Globe size={28} className="text-text-primary mx-auto mb-4" strokeWidth={1} />
              <h3 className="font-heading text-[1.2rem] mb-2 text-text-primary">Worldwide Shipping</h3>
              <p className="text-[0.9rem] text-text-secondary">Complimentary insured delivery globally.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Story Section */}
      <section className="py-32 bg-bg-main">
        <div className="container mx-auto px-6 md:px-10 max-w-[1400px]">
          <div className="grid grid-cols-1 md:grid-cols-[repeat(auto-fit,minmax(350px,1fr))] gap-20 items-center">
            <div className="rounded-2xl overflow-hidden h-[600px] shadow-lg">
              <img
                src={storySectionImg}
                alt="Jewelry Craftsmanship"
                className="w-full h-full object-fit"
              />
            </div>
            <div>
              <span className="font-body uppercase tracking-[0.15em] text-[0.75rem] text-accent-gold block mb-4">
                Our Heritage
              </span>
              <h2 className="font-heading text-[clamp(2.5rem,4vw,3.5rem)] text-text-primary leading-[1.1] mb-8">
                Artistry that <span className="italic">transcends time.</span>
              </h2>
              <p className="text-[1rem] text-text-secondary leading-[1.8] mb-6">
                Founded on the principles of immaculate craftsmanship and ethical sourcing, Shree Radhika Gems brings forth creations that celebrate life's most precious moments. Every stone is hand-selected; every setting is engineered for eternity.
              </p>
              <p className="text-[1rem] text-text-secondary leading-[1.8] mb-12">
                Our master artisans fuse traditional Parisian goldsmithing techniques with modern architectural design, resulting in pieces that are both breathtakingly elegant and comfortably wearable.
              </p>
              <button
                onClick={() => setCurrentPage('about')}
                className="bg-transparent border border-text-primary text-text-primary py-4 px-8 rounded-full font-body text-[0.85rem] uppercase tracking-[0.1em] transition-colors duration-300 hover:bg-text-primary hover:text-bg-main"
              >
                Discover Our Story
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Collection Showcase */}
      <section className="py-16 bg-bg-secondary">
        <div className="container mx-auto px-6 md:px-10 max-w-[1200px]">
          <div className="text-center mb-16">
            <h2 className="font-heading text-[clamp(2.5rem,4vw,3.5rem)] text-text-primary mb-4">
              Exceptional <span className="italic">Creations</span>
            </h2>
            <button
              onClick={() => setCurrentPage('shop')}
              className="bg-transparent border-none text-text-secondary uppercase tracking-[0.1em] text-[0.85rem] inline-flex items-center gap-2 border-b border-text-secondary pb-0.5 hover:text-text-primary hover:border-text-primary transition-colors"
            >
              View All Jewelry <ArrowRight size={14} />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 lg:gap-x-12 gap-y-12">
            
            {/* Gold Jewellery */}
            <div className="group cursor-pointer flex flex-col gap-6" onClick={() => setCurrentPage('gold-jewellery')}>
              <div className="relative pt-[120%] overflow-hidden bg-[#FAFAFA] rounded-2xl">
                <img 
                  src={goldImg} 
                  alt="Gold Jewellery" 
                  className="absolute inset-0 w-full h-full object-fit transition-transform duration-700 ease-out group-hover:scale-105" 
                />
              </div>
              <h3 className="font-heading text-2xl text-text-primary text-center group-hover:text-accent-gold transition-colors">
                Gold Jewellery
              </h3>
            </div>

            {/* Silver Jewellery */}
            <div className="group cursor-pointer flex flex-col gap-6" onClick={() => setCurrentPage('silver-jewellery')}>
              <div className="relative pt-[120%] overflow-hidden bg-[#FAFAFA] rounded-2xl">
                <img 
                  src={silverImg} 
                  alt="Silver Jewellery" 
                  className="absolute inset-0 w-full h-full object-fit transition-transform duration-700 ease-out group-hover:scale-105" 
                />
              </div>
              <h3 className="font-heading text-2xl text-text-primary text-center group-hover:text-accent-gold transition-colors">
                Silver Jewellery
              </h3>
            </div>

            {/* Diamond Jewellery */}
            <div className="group cursor-pointer flex flex-col gap-6" onClick={() => setCurrentPage('diamond-jewellery')}>
              <div className="relative pt-[120%] overflow-hidden bg-[#FAFAFA] rounded-2xl">
                <img 
                  src={diamondImg} 
                  alt="Diamond Jewellery" 
                  className="absolute inset-0 w-full h-full object-fit transition-transform duration-700 ease-out group-hover:scale-105" 
                />
              </div>
              <h3 className="font-heading text-2xl text-text-primary text-center group-hover:text-accent-gold transition-colors">
                Diamond Jewellery
              </h3>
            </div>

          </div>
        </div>
      </section>

      {/* 6. Why Choose Us */}
      <section className="py-24 bg-bg-tertiary">
        <div className="container mx-auto px-6 md:px-10 max-w-[1400px]">
          <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-16 text-center">
            {[
              { icon: <Gem size={32} strokeWidth={1} />, title: 'Ethically Sourced', desc: 'Conflict-free diamonds from trusted mines.' },
              { icon: <Award size={32} strokeWidth={1} />, title: 'Lifetime Warranty', desc: 'Complimentary cleaning and prong checks.' },
              { icon: <ShieldCheck size={32} strokeWidth={1} />, title: 'Secure Shipping', desc: 'Insured delivery directly to your door.' },
              { icon: <Box size={32} strokeWidth={1} />, title: 'Premium Packaging', desc: 'Presented in our signature velvet boxes.' }
            ].map((item, idx) => (
              <div key={idx}>
                <div className="text-text-primary mb-6 flex justify-center">
                  {item.icon}
                </div>
                <h4 className="font-heading text-[1.25rem] text-text-primary mb-3">
                  {item.title}
                </h4>
                <p className="text-[0.9rem] text-text-secondary">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Customer Testimonials */}
      <section className="py-32 bg-bg-main">
        <div className="container mx-auto px-6 md:px-10 max-w-[1400px]">
          <div className="text-center mb-16">
            <span className="font-body uppercase tracking-[0.15em] text-[0.75rem] text-accent-gold block mb-4">
              Words of Adoration
            </span>
            <h2 className="font-heading text-[clamp(2.5rem,4vw,3.5rem)] text-text-primary">
              Client <span className="italic">Experiences</span>
            </h2>
          </div>

          {apiTestimonials.length > 0 ? (
            <ReviewSlider testimonials={apiTestimonials} />
          ) : (
            <ReviewSlider testimonials={testimonials.map(t => ({
              customerName: t.author,
              customerImage: t.image,
              rating: 5,
              testimonial: t.quote
            }))} />
          )}
        </div>
      </section>

      {/* 8. FAQ */}
      <section className="py-24 bg-bg-secondary">
        <div className="container mx-auto px-6 md:px-10 max-w-[800px]">
          <div className="text-center mb-16">
            <h2 className="font-heading text-[2.5rem] text-text-primary">
              Frequently Asked <span className="italic">Questions</span>
            </h2>
          </div>

          <div className="flex flex-col gap-4">
            {faqs.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={idx}
                  className="bg-bg-main rounded-lg border border-border-light overflow-hidden"
                >
                  <button
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full p-6 flex items-center justify-between text-left font-body font-medium text-[1rem] text-text-primary cursor-pointer border-none bg-transparent hover:bg-gray-50/50 transition-colors"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      size={20}
                      className="text-text-muted transition-transform duration-300"
                      style={{ transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-6 text-[0.95rem] text-text-secondary leading-[1.7]">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9. Instagram Gallery */}
      <section className="pt-32 pb-16 bg-bg-main">
        <div className="container mx-auto px-6 md:px-10 max-w-[1400px]">
          <div className="text-center mb-12">
            <h2 className="font-heading text-[2rem] text-text-primary mb-2">
              Follow <span className="italic">@shreeradhikagems</span>
            </h2>
            <p className="text-text-secondary text-[0.9rem]">Share your moments with #shreeradhikagems</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 place-items-center">
            {[
              'DcN80ZhpJow',
              'DbtJ-i5B4lH',
              'DaeBH25TZfi',
              'DZdgjaEAIP7'
            ].map((reelId, i) => (
              <div 
                key={i} 
                className="w-[300px] h-[530px] overflow-hidden rounded-2xl bg-black shadow-lg relative pointer-events-auto"
              >
                {/* 
                  Instagram embeds force a header and footer. 
                  We use negative margins to visually crop them out and show ONLY the video.
                */}
                <iframe
                  src={`https://www.instagram.com/reel/${reelId}/embed`}
                  className="absolute w-full h-[680px] -top-[55px] border-none"
                  frameBorder={0}
                  scrolling="no"
                  allowTransparency={true}
                ></iframe>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
