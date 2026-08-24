import React from 'react';
import { Star, StarHalf } from 'lucide-react';

interface RatingStarsProps {
  rating: number;
  max?: number;
  size?: number;
  color?: string;
  isInteractive?: boolean;
  onRatingChange?: (rating: number) => void;
  className?: string;
}

export const RatingStars: React.FC<RatingStarsProps> = ({
  rating,
  max = 5,
  size = 16,
  color = '#C9A46C', // Gold accent
  isInteractive = false,
  onRatingChange,
  className = '',
}) => {
  const [hoverRating, setHoverRating] = React.useState(0);

  const handleMouseEnter = (index: number) => {
    if (isInteractive) setHoverRating(index);
  };

  const handleMouseLeave = () => {
    if (isInteractive) setHoverRating(0);
  };

  const handleClick = (index: number) => {
    if (isInteractive && onRatingChange) onRatingChange(index);
  };

  const currentRating = isInteractive && hoverRating > 0 ? hoverRating : rating;

  return (
    <div className={`flex items-center gap-1 ${className}`}>
      {Array.from({ length: max }).map((_, i) => {
        const index = i + 1;
        const isFull = currentRating >= index;
        const isHalf = !isFull && currentRating >= index - 0.5;

        return (
          <div
            key={i}
            className={`${isInteractive ? 'cursor-pointer transition-transform hover:scale-110' : ''}`}
            onMouseEnter={() => handleMouseEnter(index)}
            onMouseLeave={handleMouseLeave}
            onClick={() => handleClick(index)}
          >
            {isFull ? (
              <Star size={size} fill={color} color={color} strokeWidth={1} />
            ) : isHalf ? (
              <div className="relative">
                <Star size={size} color={color} strokeWidth={1} />
                <div className="absolute top-0 left-0 overflow-hidden" style={{ width: '50%' }}>
                  <Star size={size} fill={color} color={color} strokeWidth={1} />
                </div>
              </div>
            ) : (
              <Star size={size} color={color} strokeWidth={1} />
            )}
          </div>
        );
      })}
    </div>
  );
};
