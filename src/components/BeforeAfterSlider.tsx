import React, { useState, useRef, useCallback } from 'react';
import { Sparkles, MoveHorizontal } from 'lucide-react';

interface BeforeAfterProps {
  beforeImage?: string;
  afterImage?: string;
  beforeLabel?: string;
  afterLabel?: string;
  title?: string;
  description?: string;
}

export const BeforeAfterSlider: React.FC<BeforeAfterProps> = ({
  beforeImage = 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80',
  afterImage = 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80',
  beforeLabel = 'Original Standard Space',
  afterLabel = 'Aura Scandinavian Sanctuary',
  title = 'Elevate Your Interior Sanctuary',
  description = 'Drag the slider to experience how SHREE RADHIKA GEMS ceramic art pieces, natural oak accents, and pure cashmere textiles transform cold spaces into warm architectural havens.'
}) => {
  const [sliderPos, setSliderPos] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    let percentage = (x / rect.width) * 100;
    if (percentage < 0) percentage = 0;
    if (percentage > 100) percentage = 100;
    setSliderPos(percentage);
  }, []);

  const handleTouchMove = (e: React.TouchEvent) => {
    handleMove(e.touches[0].clientX);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging) {
      handleMove(e.clientX);
    }
  };

  return (
    <div className="py-20 bg-bg-secondary">
      <div className="container mx-auto px-6 md:px-10 max-w-[1400px]">
        {/* Header */}
        <div className="text-center max-w-[680px] mx-auto mb-12">
          <span className="font-body uppercase tracking-[0.15em] text-[0.75rem] font-semibold text-accent-gold mb-3 inline-flex items-center">
            <Sparkles size={14} className="mr-1" /> Visual Transformation
          </span>
          <h2 className="font-heading font-medium text-text-primary mb-4 text-[clamp(2rem,3.5vw,3rem)] leading-[1.25] tracking-[-0.01em]">
            {title}
          </h2>
          <p className="text-base text-text-secondary">
            {description}
          </p>
        </div>

        {/* Slider Widget */}
        <div
          ref={containerRef}
          onMouseDown={() => setIsDragging(true)}
          onMouseUp={() => setIsDragging(false)}
          onMouseLeave={() => setIsDragging(false)}
          onMouseMove={handleMouseMove}
          onTouchMove={handleTouchMove}
          className="relative w-full h-[540px] rounded-[20px] overflow-hidden shadow-lg cursor-ew-resize select-none"
        >
          {/* After Image (Background layer) */}
          <img
            src={afterImage}
            alt={afterLabel}
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute top-6 right-6 bg-[#22201f]/85 backdrop-blur-[8px] text-white py-1.5 px-4 rounded-full text-xs font-semibold tracking-wider z-0">
            {afterLabel}
          </div>

          {/* Before Image (Clipped layer) */}
          <div
            className="absolute top-0 left-0 bottom-0 overflow-hidden z-10"
            style={{ width: `${sliderPos}%` }}
          >
            <img
              src={beforeImage}
              alt={beforeLabel}
              className="absolute top-0 left-0 h-full object-cover max-w-none"
              style={{ width: containerRef.current ? `${containerRef.current.clientWidth}px` : '100vw' }}
            />
            <div className="absolute top-6 left-6 bg-white/85 backdrop-blur-[8px] text-text-primary py-1.5 px-4 rounded-full text-xs font-semibold tracking-wider">
              {beforeLabel}
            </div>
          </div>

          {/* Handle bar */}
          <div
            className="absolute top-0 bottom-0 w-[3px] bg-white shadow-[0_0_10px_rgba(0,0,0,0.5)] z-20 -translate-x-1/2"
            style={{ left: `${sliderPos}%` }}
          >
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white text-text-primary shadow-[0_4px_14px_rgba(0,0,0,0.25)] flex items-center justify-center">
              <MoveHorizontal size={20} className="text-accent-gold" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
