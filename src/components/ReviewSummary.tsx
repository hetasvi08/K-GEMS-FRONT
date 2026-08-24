import React from 'react';
import { RatingStars } from './RatingStars';

interface ReviewSummaryProps {
  averageRating: number;
  totalReviews: number;
  ratingBreakdown: {
    5: number;
    4: number;
    3: number;
    2: number;
    1: number;
  };
  onWriteReview: () => void;
}

export const ReviewSummary: React.FC<ReviewSummaryProps> = ({
  averageRating,
  totalReviews,
  ratingBreakdown,
  onWriteReview,
}) => {
  const renderProgressBar = (stars: number, count: number) => {
    const percentage = totalReviews > 0 ? (count / totalReviews) * 100 : 0;
    
    return (
      <div key={stars} className="flex items-center gap-4 text-[0.85rem] text-text-secondary">
        <div className="w-[45px] flex items-center gap-1">
          <span>{stars}</span>
          <RatingStars rating={1} max={1} size={12} color="#A0A0A0" />
        </div>
        <div className="flex-1 h-1.5 bg-[#F0F0F0] rounded-full overflow-hidden">
          <div 
            className="h-full bg-accent-gold rounded-full"
            style={{ width: `${percentage}%` }}
          />
        </div>
        <div className="w-[30px] text-right">{count}</div>
      </div>
    );
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-[1fr_2fr_1fr] gap-10 items-center bg-white p-8 rounded-2xl shadow-[0_4px_24px_rgba(0,0,0,0.02)] border border-border-light mb-12">
      {/* Overall Score */}
      <div className="text-center md:text-left flex flex-col items-center md:items-start md:border-r border-border-light md:pr-10">
        <h3 className="font-heading text-6xl text-text-primary mb-2">
          {averageRating.toFixed(1)}
        </h3>
        <div className="mb-2">
          <RatingStars rating={averageRating} size={20} />
        </div>
        <p className="text-[0.85rem] text-text-secondary uppercase tracking-[0.1em]">
          Based on {totalReviews} reviews
        </p>
      </div>

      {/* Breakdown */}
      <div className="flex flex-col gap-3">
        {[5, 4, 3, 2, 1].map((stars) => 
          renderProgressBar(stars, ratingBreakdown[stars as keyof typeof ratingBreakdown] || 0)
        )}
      </div>

      {/* Action Button */}
      <div className="flex justify-center md:justify-end md:pl-10 md:border-l border-border-light">
        <button 
          onClick={onWriteReview}
          className="bg-[#2D2D2D] text-white px-8 py-3.5 text-[0.85rem] uppercase tracking-[0.15em] rounded-md hover:bg-black transition-colors whitespace-nowrap"
        >
          Write a Review
        </button>
      </div>
    </div>
  );
};
