import React, { useEffect } from 'react';
import { useShop } from '../context/ShopContext';
import { ChevronRight, MessageCircle } from 'lucide-react';
import visionImg from '../assets/ABOUT/vision.webp';

export const AboutPage: React.FC = () => {
  const { setCurrentPage } = useShop();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="animate-[fadeIn_0.5s_ease-out]">
      {/* 1. Premium Hero Section */}
      <section className="relative pt-[140px] pb-24 md:pt-[180px] md:pb-32 bg-[#FAF9F7] text-center px-6">
        <div className="container mx-auto max-w-[900px]">
          <h1 className="font-heading text-[clamp(2.5rem,5vw,4rem)] text-[#1A1A1A] font-normal leading-[1.1] mb-8">
            Jewelry Chosen to <br className="hidden md:block" />
            <span className="italic font-serif">Mark What Matters</span>
          </h1>
          <p className="text-[1.1rem] text-[#5A6F87] leading-[1.8] max-w-[650px] mx-auto font-light mb-12">
            We bring together carefully selected jewelry pieces for meaningful occasions and personal moments, offering a curated experience for those who appreciate understated elegance.
          </p>
        </div>
      </section>

      {/* Hero Image Full Width */}
      <section className="w-full h-[50vh] md:h-[70vh] bg-[#F5F5F5]">
        <img 
          src="https://images.unsplash.com/photo-1668619323457-e7306bb4fc91?auto=format&fit=crop&w=1920&q=80" 
          alt="Elegant Jewelry Selection" 
          className="w-full h-full object-cover"
        />
      </section>

      {/* 2. Meet the Founder */}
      <section className="py-24 md:py-32 bg-white px-6">
        <div className="container mx-auto max-w-[1200px]">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div className="relative aspect-[6/6] rounded-[8px] overflow-hidden bg-[#FAF9F7]">
              <img 
                // src="src/assets/ABOUT/ppic2.jpeg" 
                alt="Founder Portrait Placeholder" 
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <span className="font-body uppercase tracking-[0.2em] text-[0.7rem] font-medium text-accent-gold block mb-6">
                MEET THE FOUNDER
              </span>
              <h2 className="font-heading text-[clamp(2rem,3vw,3rem)] text-[#1A1A1A] mb-8">
                The Man Behind the Vision
              </h2>
              <div className="space-y-6 text-[#5A6F87] text-[1.05rem] leading-[1.9] font-light">
                <p>
                  <strong>Krishnal K Italiya</strong>, the Founder of Shree Radhika Gems, started the brand with a genuine appreciation for jewelry and the belief that every piece can hold a special meaning for the person who chooses it. With a strong interest in jewelry, design, and customer experience, the founder recognized the importance of creating a place where customers could discover thoughtfully selected pieces with confidence.
                </p>
                <p>
                  The vision was to build something more personal than simply displaying jewelry, a brand where quality, design, trust, and personal attention come together. Today, the founder continues to guide Shree Radhika Gems with a focus on curating jewelry collections, maintaining the brand's standards, understanding customer preferences, and creating a thoughtful experience from discovery to enquiry.
                </p>
                <p>
                  To the founder, jewelry is never just about aesthetics, it's about expression, memories, and the moments that make life meaningful. Whether chosen for a celebration, a special occasion, a gift, or simply for oneself, every piece should feel personal and worth remembering.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Founder Quote */}
      <section className="py-20 bg-[#FAF9F7] px-6 text-center">
        <div className="container mx-auto max-w-[900px]">
          <h2 className="font-heading italic text-[clamp(1.8rem,4vw,2.5rem)] text-[#1A1A1A] leading-[1.4] mb-6">
            "Jewelry should be more than something beautiful. It should carry meaning, reflect individuality, and become part of the moments people remember."
          </h2>
          <p className="font-body uppercase tracking-[0.2em] text-[0.8rem] text-accent-gold font-medium">
            — Krishnal K Italiya
          </p>
        </div>
      </section>

      {/* 4. Our Beginning (Startup Story) */}
      <section className="py-24 bg-white px-6">
        <div className="container mx-auto max-w-[1000px]">
          <div className="text-center mb-16">
            <span className="font-body uppercase tracking-[0.2em] text-[0.7rem] font-medium text-accent-gold block mb-4">
              OUR BEGINNING
            </span>
            <h2 className="font-heading text-[clamp(2rem,3vw,3rem)] text-[#1A1A1A]">
              How the Journey Started
            </h2>
          </div>
          
          <div className="space-y-16 relative before:absolute before:inset-0 before:ml-5 md:before:mx-auto md:before:translate-x-0 before:h-full before:w-[1px] before:bg-[#EBEBEB]">
            {/* Stage 01 */}
            <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
              <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white bg-accent-gold shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                <span className="text-white text-[0.7rem] font-bold">01</span>
              </div>
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 bg-[#FAF9F7] rounded-[8px]">
                <h4 className="font-heading text-[1.5rem] text-[#1A1A1A] mb-3">The Idea</h4>
                <p className="text-[#5A6F87] font-light leading-[1.7] text-[0.95rem]">
                  The idea for Shree Radhika Gems began with a simple observation: jewelry can be meaningful without being complicated. The founder wanted to create a space where pieces felt special, chosen with care, and easy to connect with.
                </p>
              </div>
            </div>

            {/* Stage 02 */}
            <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
              <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white bg-accent-gold shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                <span className="text-white text-[0.7rem] font-bold">02</span>
              </div>
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 bg-[#FAF9F7] rounded-[8px]">
                <h4 className="font-heading text-[1.5rem] text-[#1A1A1A] mb-3">Taking the First Step</h4>
                <p className="text-[#5A6F87] font-light leading-[1.7] text-[0.95rem]">
                  The first step involved understanding what matters most to customers: clear information, trusted quality, and a simple way to explore jewelry. Building the brand meant creating a space that felt welcoming and reliable.
                </p>
              </div>
            </div>

            {/* Stage 03 */}
            <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
              <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white bg-accent-gold shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                <span className="text-white text-[0.7rem] font-bold">03</span>
              </div>
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 bg-[#FAF9F7] rounded-[8px]">
                <h4 className="font-heading text-[1.5rem] text-[#1A1A1A] mb-3">Building the Brand</h4>
                <p className="text-[#5A6F87] font-light leading-[1.7] text-[0.95rem]">
                  Building the brand meant creating a space where every piece felt intentional, and where customers could explore jewelry with confidence and clarity. The focus remained on thoughtful curation, clear presentation, and creating a simple, reliable experience.
                </p>
              </div>
            </div>

            {/* Stage 04 */}
            <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
              <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white bg-accent-gold shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                <span className="text-white text-[0.7rem] font-bold">04</span>
              </div>
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 bg-[#FAF9F7] rounded-[8px]">
                <h4 className="font-heading text-[1.5rem] text-[#1A1A1A] mb-3">The Vision Today</h4>
                <p className="text-[#5A6F87] font-light leading-[1.7] text-[0.95rem]">
                  Today, Shree Radhika Gems continues to be guided by the founder's vision: to offer jewelry that feels special, chosen with care, and easy to connect with. The brand remains committed to thoughtful curation, quality presentation, and building relationships with customers through clear communication and trust.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Why I Started This Brand */}
      <section className="py-24 bg-[#FAF9F7] px-6 text-center">
        <div className="container mx-auto max-w-[800px]">
          <h2 className="font-heading text-[clamp(2rem,3vw,3rem)] text-[#1A1A1A] mb-8">
            Why I Started This Brand
          </h2>
          <div className="text-[1.05rem] text-[#5A6F87] font-light leading-[1.9] space-y-6">
            <p>
              "I wanted to create a jewelry experience where customers could take their time, explore thoughtfully selected pieces, and speak directly with someone when they needed guidance."
            </p>
            <p>
              I believe jewelry is a profoundly personal choice. I wanted our clients to experience a connection with their pieces, fostering a relationship built on trust and an understanding of what true elegance means to them."
            </p>
          </div>
        </div>
      </section>

      {/* 6. From an Idea to a Growing Vision */}
      <section className="py-24 bg-white px-6">
        <div className="container mx-auto max-w-[1200px]">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div className="order-2 md:order-1">
              <h2 className="font-heading text-[clamp(2rem,3vw,3rem)] text-[#1A1A1A] mb-8">
                From an Idea to a Growing Vision
              </h2>
              <div className="space-y-6 text-[#5A6F87] text-[1.05rem] font-light leading-[1.9]">
                <p>
                  Every brand starts with learning. We dedicated our early days to understanding the craft, communicating with suppliers, and exploring designs that resonated with our vision.
                </p>
                <p>
                  Releasing our first pieces taught us the importance of listening. Our customers guided us toward the refinement of our collections, allowing us to slowly build the identity we hold today.
                </p>
              </div>
            </div>
            <div className="order-1 md:order-2 relative aspect-square rounded-[8px] overflow-hidden bg-[#FAF9F7]">
              <img 
                src={visionImg} 
                alt="Early Design Sketches Placeholder" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 7. What Guides Us */}
      <section className="py-24 bg-[#111111] text-white px-6">
        <div className="container mx-auto max-w-[1200px]">
          <div className="text-center mb-16">
            <h2 className="font-heading text-[clamp(2rem,3vw,3rem)]">
              What Guides Us
            </h2>
            <p className="text-[1.05rem] text-[#A0A0A0] font-light mt-4">
              Our core principles define our daily actions.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            <div>
              <h4 className="font-body text-[1.2rem] font-medium text-accent-gold mb-4">Integrity</h4>
              <p className="text-[#D0D0D0] font-light leading-[1.6] text-[0.95rem]">
                Be transparent with customers and communicate clearly about every piece we offer.
              </p>
            </div>
            <div>
              <h4 className="font-body text-[1.2rem] font-medium text-accent-gold mb-4">Design</h4>
              <p className="text-[#D0D0D0] font-light leading-[1.6] text-[0.95rem]">
                Choose and present jewelry with attention to fine detail and character.
              </p>
            </div>
            <div>
              <h4 className="font-body text-[1.2rem] font-medium text-accent-gold mb-4">Personal Connection</h4>
              <p className="text-[#D0D0D0] font-light leading-[1.6] text-[0.95rem]">
                Make it easy for customers to ask questions and receive thoughtful assistance.
              </p>
            </div>
            <div>
              <h4 className="font-body text-[1.2rem] font-medium text-accent-gold mb-4">Long-Term Trust</h4>
              <p className="text-[#D0D0D0] font-light leading-[1.6] text-[0.95rem]">
                Build relationships with customers rather than focusing only on individual transactions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Building the Future of the Brand */}
      <section className="py-24 bg-white px-6 text-center">
        <div className="container mx-auto max-w-[800px]">
          <h2 className="font-heading text-[clamp(2rem,3vw,3rem)] text-[#1A1A1A] mb-8">
            Building the Future of the Brand
          </h2>
          <p className="text-[1.05rem] text-[#5A6F87] font-light leading-[1.9]">
            Looking ahead, we remain committed to growing our jewelry collection while preserving the personal touch that defines us. Our focus is on constantly improving the way we present our products and assist our clients, ensuring that our brand develops responsibly and authentically.
          </p>
        </div>
      </section>

      {/* 3. Value, Vision, Mission */}
      {/* <section className="py-24 bg-[#FAF9F7] px-6">
        <div className="container mx-auto max-w-[1200px]">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-14"> */}
            
            {/* Our Value */}
            {/* <div className="text-center flex flex-col items-center">
              <div className="w-full aspect-[4/3] rounded-[8px] overflow-hidden mb-8 bg-[#FAF9F7]">
                <img 
                  src="src\assets\ABOUT\value.webp" 
                  alt="Diamond held by tweezers - Our Value" 
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="font-heading text-[2rem] text-[#1A1A1A] mb-4">Our Value</h3>
              <p className="text-[0.95rem] text-[#5A6F87] font-light leading-[1.6]">
                Integrity, transparency, accountability and credibility are the values we cherish and adhere to in all aspects of dealings with our employees, customers and associates.
              </p>
            </div> */}

            {/* Our Vision */}
            {/* <div className="text-center flex flex-col items-center">
              <div className="w-full aspect-[4/3] rounded-[8px] overflow-hidden mb-8 bg-[#FAF9F7]">
                <img 
                  src="src\assets\ABOUT\vision.webp" 
                  alt="Jeweler inspecting diamond - Our Vision" 
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="font-heading text-[2rem] text-[#1A1A1A] mb-4">Our Vision</h3>
              <p className="text-[0.95rem] text-[#5A6F87] font-light leading-[1.6]">
                To strengthen our position as the world's most trusted supplier of premium, high quality, eco - friendly and meticulously/perfectly manufactured lab grown diamonds and moissanite jewelry.
              </p>
            </div> */}

            {/* Our Mission */}
            {/* <div className="text-center flex flex-col items-center">
              <div className="w-full aspect-[4/3] rounded-[8px] overflow-hidden mb-8 bg-[#FAF9F7]">
                <img 
                  src="src\assets\ABOUT\mission.webp" 
                  alt="Viewing ring tray - Our Mission" 
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="font-heading text-[2rem] text-[#1A1A1A] mb-4">Our Mission</h3>
              <p className="text-[0.95rem] text-[#5A6F87] font-light leading-[1.6]">
                To commit wholeheartedly to the pursuit of excellence while being mindful of the environmental and societal impact of our business.
              </p>
            </div>

          </div>
        </div>
      </section> */}
{/* 
      <section className="py-24 bg-white px-6">
        <div className="container mx-auto max-w-[1200px]">
         <div className="grid grid-cols-1 lg:grid-cols-2 gap-20"> */}
            
            {/* Our Approach */}
            {/* <div className="bg-white p-10 md:p-14">
              <span className="font-body uppercase tracking-[0.2em] text-[0.7rem] font-medium text-accent-gold block mb-4">
                Methodology
              </span>
              <h2 className="font-heading text-[2.5rem] text-[#1A1A1A] mb-10">Our Approach</h2>
              <div className="space-y-8">
                <div>
                  <h4 className="font-body text-[1.1rem] font-medium text-[#1A1A1A] mb-2">Thoughtful Selection</h4>
                  <p className="text-[0.95rem] text-[#5A6F87] font-light leading-[1.6]">
                    We present jewelry selected with attention to design, character, and overall appeal.
                  </p>
                </div>
                <div>
                  <h4 className="font-body text-[1.1rem] font-medium text-[#1A1A1A] mb-2">Timeless Appeal</h4>
                  <p className="text-[0.95rem] text-[#5A6F87] font-light leading-[1.6]">
                    We focus on pieces that can complement both special occasions and personal style.
                  </p>
                </div>
                <div>
                  <h4 className="font-body text-[1.1rem] font-medium text-[#1A1A1A] mb-2">Personal Assistance</h4>
                  <p className="text-[0.95rem] text-[#5A6F87] font-light leading-[1.6]">
                    Customers can contact us directly when they want more information about a particular piece.
                  </p>
                </div>
                <div>
                  <h4 className="font-body text-[1.1rem] font-medium text-[#1A1A1A] mb-2">Simple Enquiry</h4>
                  <p className="text-[0.95rem] text-[#5A6F87] font-light leading-[1.6]">
                    Instead of complicated online purchasing, customers can send a request and speak directly with our team.
                  </p>
                </div>
              </div>
            </div> */}

            {/* Why Choose Us */}
            {/* <div className="bg-[#FAF9F7] p-10 md:p-14">
              <span className="font-body uppercase tracking-[0.2em] text-[0.7rem] font-medium text-accent-gold block mb-4">
                Experience
              </span>
              <h2 className="font-heading text-[2.5rem] text-[#1A1A1A] mb-10">Why Choose Us</h2>
              <ul className="space-y-8">
                <li className="flex gap-4">
                  <div className="w-[4px] h-[24px] bg-accent-gold mt-1 flex-shrink-0"></div>
                  <div>
                    <h4 className="font-body text-[1.1rem] font-medium text-[#1A1A1A] mb-2">Curated Jewelry Collections</h4>
                    <p className="text-[0.95rem] text-[#5A6F87] font-light leading-[1.6]">
                      We showcase only pieces that meet our standards for design and quality.
                    </p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <div className="w-[4px] h-[24px] bg-accent-gold mt-1 flex-shrink-0"></div>
                  <div>
                    <h4 className="font-body text-[1.1rem] font-medium text-[#1A1A1A] mb-2">Clear Product Information</h4>
                    <p className="text-[0.95rem] text-[#5A6F87] font-light leading-[1.6]">
                      We provide high-quality imagery and relevant details to help you make informed decisions.
                    </p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <div className="w-[4px] h-[24px] bg-accent-gold mt-1 flex-shrink-0"></div>
                  <div>
                    <h4 className="font-body text-[1.1rem] font-medium text-[#1A1A1A] mb-2">Direct Customer Assistance</h4>
                    <p className="text-[0.95rem] text-[#5A6F87] font-light leading-[1.6]">
                      You speak directly with our business when you need guidance or clarification.
                    </p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <div className="w-[4px] h-[24px] bg-accent-gold mt-1 flex-shrink-0"></div>
                  <div>
                    <h4 className="font-body text-[1.1rem] font-medium text-[#1A1A1A] mb-2">Simple Product Enquiries</h4>
                    <p className="text-[0.95rem] text-[#5A6F87] font-light leading-[1.6]">
                      Our inquiry system is straightforward, allowing you to focus on the jewelry rather than checkout processes.
                    </p>
                  </div>
                </li>
              </ul>
            </div>

          </div>
        </div>
      </section> */}

      {/* 6. Jewelry for Every Occasion */}
      <section className="py-24 bg-[#111111] text-white px-6">
        <div className="container mx-auto max-w-[1200px]">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="font-heading text-[clamp(2rem,3vw,3rem)] font-normal leading-[1.2] mb-8">
                Jewelry for <span className="italic font-serif">Every Occasion</span>
              </h2>
              <p className="text-[1.05rem] text-[#A0A0A0] leading-[1.8] font-light mb-10 max-w-[500px]">
                Jewelry holds the unique ability to become part of important moments. Whether you are searching for something subtle or a statement piece, our collections are designed to accompany you through:
              </p>
              <div className="grid grid-cols-2 gap-x-8 gap-y-4">
                {[
                  "Weddings", 
                  "Engagements", 
                  "Celebrations", 
                  "Gifting", 
                  "Festive occasions", 
                  "Personal milestones", 
                  "Everyday elegance"
                ].map((occasion, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <div className="w-1.5 h-1.5 bg-accent-gold rounded-full"></div>
                    <span className="text-[0.95rem] text-[#D0D0D0] font-light">{occasion}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative aspect-square md:aspect-[4/5] rounded-[2px] overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1596944924616-7b38e7cfac36?auto=format&fit=crop&w=1000&q=80" 
                alt="Jewelry for Occasions" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-[#FAF9F7] text-center px-6">
        <div className="container mx-auto max-w-[700px]">
          <h2 className="font-heading text-[clamp(2rem,3vw,3rem)] text-[#1A1A1A] mb-6">
            Discover the Story Behind Every Piece
          </h2>
          <p className="text-[1.05rem] text-[#5A6F87] font-light leading-[1.8] mb-10">
            Explore our collections and discover jewelry selected with care, character, and purpose.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button 
              onClick={() => setCurrentPage('shop')}
              className="w-full sm:w-auto px-8 py-3.5 bg-[#1A1A1A] text-white text-[0.8rem] uppercase tracking-[0.15em] hover:bg-[#333333] transition-colors"
            >
              Explore Collection
            </button>
            <button 
              onClick={() => setCurrentPage('contact')}
              className="w-full sm:w-auto px-8 py-3.5 border border-[#1A1A1A] text-[#1A1A1A] text-[0.8rem] uppercase tracking-[0.15em] hover:bg-white transition-colors"
            >
              Send an Enquiry
            </button>
            <a 
              href="https://wa.me/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-3.5 flex justify-center items-center gap-2 bg-[#25D366] text-white text-[0.8rem] uppercase tracking-[0.15em] hover:bg-[#1EBE5D] transition-colors"
            >
              <MessageCircle size={18} /> WhatsApp Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
