import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { RatingStars } from './RatingStars';
import { TestimonialData } from '../services/testimonialService';

interface ReviewSliderProps {
  testimonials: TestimonialData[];
}

export const ReviewSlider: React.FC<ReviewSliderProps> = ({ testimonials }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  // Auto-play
  useEffect(() => {
    if (!testimonials || testimonials.length <= 1) return;
    
    const interval = setInterval(() => {
      setDirection(1);
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    
    return () => clearInterval(interval);
  }, [testimonials]);

  if (!testimonials || testimonials.length === 0) return null;

  const handleNext = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 100 : -100,
      opacity: 0,
      scale: 0.95
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      transition: { duration: 0.6, ease: [0.4, 0.0, 0.2, 1] }
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 100 : -100,
      opacity: 0,
      scale: 0.95,
      transition: { duration: 0.6, ease: [0.4, 0.0, 0.2, 1] }
    })
  };

  const current = testimonials[currentIndex];

  return (
    <div className="relative max-w-4xl mx-auto overflow-hidden px-12 py-16">
      {testimonials.length > 1 && (
        <>
          <button 
            onClick={handlePrev}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 p-3 rounded-full bg-white shadow-md text-text-secondary hover:text-accent-gold transition-colors"
          >
            <ChevronLeft size={24} />
          </button>
          <button 
            onClick={handleNext}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 p-3 rounded-full bg-white shadow-md text-text-secondary hover:text-accent-gold transition-colors"
          >
            <ChevronRight size={24} />
          </button>
        </>
      )}

      <div className="relative h-[350px] flex items-center justify-center">
        <AnimatePresence initial={false} custom={direction}>
          <motion.div
            key={currentIndex}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            className="absolute w-full flex flex-col items-center text-center"
          >
            <RatingStars rating={current.rating} size={20} className="mb-8" />
            
            <p className="font-heading text-2xl md:text-4xl text-text-primary leading-[1.4] mb-10 max-w-3xl font-light">
              "{current.testimonial}"
            </p>

            <div className="flex items-center gap-4">
              {current.customerImage ? (
                <img 
                  src={current.customerImage} 
                  alt={current.customerName}
                  className="w-14 h-14 rounded-full object-cover"
                />
              ) : (
                <div className="w-14 h-14 rounded-full bg-[#F5F5F5] flex items-center justify-center text-text-primary font-medium text-xl">
                  {current.customerName.charAt(0)}
                </div>
              )}
              <div className="text-left">
                <h4 className="font-medium text-text-primary text-[1.1rem]">
                  {current.customerName}
                </h4>
                {(current.city || current.country) && (
                  <p className="text-text-secondary text-[0.85rem]">
                    {[current.city, current.country].filter(Boolean).join(', ')}
                  </p>
                )}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Pagination Dots */}
      {testimonials.length > 1 && (
        <div className="flex justify-center gap-2 mt-8">
          {testimonials.map((_, idx) => (
            <button
              key={idx}
              onClick={() => {
                setDirection(idx > currentIndex ? 1 : -1);
                setCurrentIndex(idx);
              }}
              className={`w-2.5 h-2.5 rounded-full transition-colors ${
                idx === currentIndex ? 'bg-accent-gold' : 'bg-[#E0E0E0] hover:bg-[#D0D0D0]'
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
};
