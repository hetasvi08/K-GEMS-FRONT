import React from 'react';
import { RatingStars } from './RatingStars';
import { CheckCircle2 } from 'lucide-react';

interface ReviewUser {
  firstName: string;
  lastName: string;
  profileImage?: string;
}

export interface Review {
  _id: string;
  user: ReviewUser;
  rating: number;
  title: string;
  message: string;
  images?: { url: string; publicId: string }[];
  isRecommended?: boolean;
  createdAt: string;
}

export const ReviewCard: React.FC<{ review: Review }> = ({ review }) => {
  const formattedDate = new Date(review.createdAt).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const initials = `${review.user.firstName.charAt(0)}${review.user.lastName.charAt(0)}`.toUpperCase();

  return (
    <div className="bg-white rounded-2xl p-6 md:p-8 shadow-[0_4px_24px_rgba(0,0,0,0.04)] border border-border-light hover:shadow-[0_8px_32px_rgba(0,0,0,0.08)] transition-shadow">
      <div className="flex flex-col md:flex-row gap-6">
        {/* User Info Column */}
        <div className="md:w-[200px] flex-shrink-0 flex items-center md:items-start gap-4 md:flex-col md:gap-3">
          <div className="w-12 h-12 rounded-full bg-[#F5F5F5] flex items-center justify-center text-text-primary font-medium text-lg overflow-hidden">
            {review.user.profileImage ? (
              <img src={review.user.profileImage} alt={initials} className="w-full h-full object-cover" />
            ) : (
              initials
            )}
          </div>
          <div>
            <h4 className="font-heading text-lg text-text-primary">
              {review.user.firstName} {review.user.lastName}
            </h4>
            <span className="text-[0.8rem] text-text-secondary block mt-0.5">Verified Buyer</span>
          </div>
        </div>

        {/* Review Content Column */}
        <div className="flex-1">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-3">
            <RatingStars rating={review.rating} />
            <span className="text-[0.85rem] text-text-secondary">{formattedDate}</span>
          </div>

          <h5 className="font-medium text-text-primary text-[1.1rem] mb-2">{review.title}</h5>
          
          <p className="text-text-secondary text-[0.95rem] leading-[1.7] font-light mb-6">
            {review.message}
          </p>

          {review.images && review.images.length > 0 && (
            <div className="flex gap-3 mb-6 overflow-x-auto pb-2 scrollbar-hide">
              {review.images.map((img, idx) => (
                <div key={idx} className="w-20 h-20 rounded-lg overflow-hidden flex-shrink-0 bg-gray-50 border border-border-light">
                  <img src={img.url} alt={`Review image ${idx + 1}`} className="w-full h-full object-cover hover:scale-110 transition-transform cursor-pointer" />
                </div>
              ))}
            </div>
          )}

          {review.isRecommended && (
            <div className="flex items-center gap-2 text-[0.85rem] text-status-success bg-status-success/5 px-3 py-1.5 rounded-md inline-flex">
              <CheckCircle2 size={16} />
              <span>I recommend this product</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
