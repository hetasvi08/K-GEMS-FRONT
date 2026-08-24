import React, { useState } from 'react';
import { RatingStars } from './RatingStars';
import { X, Upload, Loader } from 'lucide-react';

interface ReviewFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: { rating: number; title: string; message: string; isRecommended: boolean }) => Promise<void>;
  productName: string;
}

export const ReviewForm: React.FC<ReviewFormProps> = ({
  isOpen,
  onClose,
  onSubmit,
  productName,
}) => {
  const [rating, setRating] = useState(0);
  const [title, setTitle] = useState('');
  const [message, setMessage] = useState('');
  const [isRecommended, setIsRecommended] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (rating === 0) {
      setError('Please select a rating');
      return;
    }

    if (message.length < 10) {
      setError('Review message must be at least 10 characters');
      return;
    }

    try {
      setIsSubmitting(true);
      await onSubmit({ rating, title, message, isRecommended });
      // Reset form on success
      setRating(0);
      setTitle('');
      setMessage('');
      setIsRecommended(true);
      onClose();
    } catch (err: any) {
      setError(err.response?.data?.message || err.message || 'Failed to submit review');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl relative max-h-[90vh] overflow-y-auto animate-[fadeIn_0.3s_ease-out]">
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 text-text-secondary hover:text-text-primary transition-colors"
        >
          <X size={24} />
        </button>

        <div className="p-8 md:p-12">
          <div className="text-center mb-10">
            <h2 className="font-heading text-3xl text-text-primary mb-2">Write a Review</h2>
            <p className="text-text-secondary text-sm">Share your experience with {productName}</p>
          </div>

          {error && (
            <div className="bg-red-50 text-red-600 p-4 rounded-lg mb-6 text-sm text-center">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-6">
            <div className="flex flex-col items-center gap-3 pb-6 border-b border-border-light">
              <label className="text-sm font-medium text-text-primary uppercase tracking-widest">
                Overall Rating *
              </label>
              <RatingStars 
                rating={rating} 
                isInteractive 
                onRatingChange={setRating} 
                size={32}
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-[0.8rem] text-text-primary uppercase tracking-wider font-medium">
                Review Title *
              </label>
              <input 
                required 
                type="text" 
                value={title} 
                onChange={(e) => setTitle(e.target.value)} 
                placeholder="Summarize your experience"
                className="w-full p-4 rounded-lg border border-border-medium bg-[#FAFAFA] focus:outline-none focus:border-text-primary transition-colors text-sm" 
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-[0.8rem] text-text-primary uppercase tracking-wider font-medium">
                Review Message *
              </label>
              <textarea 
                required 
                rows={5}
                value={message} 
                onChange={(e) => setMessage(e.target.value)} 
                placeholder="Tell us what you liked or disliked about this product. (Min. 10 characters)"
                className="w-full p-4 rounded-lg border border-border-medium bg-[#FAFAFA] focus:outline-none focus:border-text-primary transition-colors text-sm resize-none"
              />
            </div>

            {/* Optional Image Upload Placeholder */}
            <div className="flex flex-col gap-2">
              <label className="text-[0.8rem] text-text-primary uppercase tracking-wider font-medium">
                Add Photos (Optional)
              </label>
              <div className="border-2 border-dashed border-border-medium rounded-lg p-8 flex flex-col items-center justify-center gap-2 cursor-pointer hover:bg-[#FAFAFA] transition-colors">
                <Upload size={24} className="text-text-secondary" />
                <span className="text-sm text-text-secondary">Click to upload images (Max 5)</span>
                <span className="text-xs text-gray-400">Functionality to be connected</span>
              </div>
            </div>

            <div className="flex items-center gap-3 pt-4 border-t border-border-light">
              <input 
                type="checkbox" 
                id="recommend" 
                checked={isRecommended}
                onChange={(e) => setIsRecommended(e.target.checked)}
                className="w-5 h-5 accent-text-primary cursor-pointer"
              />
              <label htmlFor="recommend" className="text-sm text-text-primary cursor-pointer">
                I recommend this product
              </label>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="mt-4 w-full bg-[#2D2D2D] text-white py-4 rounded-lg font-medium text-[0.9rem] uppercase tracking-widest hover:bg-black transition-colors flex items-center justify-center gap-2 disabled:opacity-70"
            >
              {isSubmitting ? <Loader className="animate-spin" size={18} /> : 'Submit Review'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
