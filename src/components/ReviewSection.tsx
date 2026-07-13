import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, Send, CheckCircle, ThumbsUp, MessageSquare, AlertCircle } from 'lucide-react';
import { User, Booking, TourBooking, BookingReview } from '../types';

interface ReviewSectionProps {
  currentUser: User | null;
  booking: Booking | TourBooking;
  bookingType: 'hotel' | 'tour';
  onReviewSubmitted?: (review: BookingReview) => void;
}

export default function ReviewSection({
  currentUser,
  booking,
  bookingType,
  onReviewSubmitted
}: ReviewSectionProps) {
  const [rating, setRating] = useState<number>(5);
  const [hoverRating, setHoverRating] = useState<number | null>(null);
  const [comment, setComment] = useState<string>('');
  const [existingReview, setExistingReview] = useState<BookingReview | null>(null);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  // Target ID for the review (hotelId or operatorId)
  const targetId = bookingType === 'hotel' 
    ? (booking as Booking).hotelId 
    : (booking as TourBooking).operatorId;

  // Retrieve existing review on load
  useEffect(() => {
    const fetchExistingReview = () => {
      try {
        const storedReviews = localStorage.getItem('travila_reviews');
        if (storedReviews) {
          const reviewsList: BookingReview[] = JSON.parse(storedReviews);
          const review = reviewsList.find((r) => r.bookingId === booking.id);
          if (review) {
            setExistingReview(review);
          }
        }
      } catch (e) {
        console.error('Failed to parse reviews from localStorage', e);
      }
    };
    fetchExistingReview();
  }, [booking.id]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!currentUser) {
      setError('You must be logged in to submit a review.');
      return;
    }

    if (!comment.trim()) {
      setError('Please provide a comment for your experience.');
      return;
    }

    if (rating < 1 || rating > 5) {
      setError('Please provide a rating between 1 and 5 stars.');
      return;
    }

    const newReview: BookingReview = {
      id: 'REV-' + Math.random().toString(36).substr(2, 9).toUpperCase(),
      bookingId: booking.id,
      targetId: targetId,
      targetType: bookingType,
      userName: currentUser.name || booking.guestName,
      userEmail: currentUser.email || booking.guestEmail,
      rating,
      comment: comment.trim(),
      reviewDate: '2026-07-12', // Static localized system date
      likes: 0
    };

    try {
      const storedReviews = localStorage.getItem('travila_reviews') || '[]';
      const reviewsList: BookingReview[] = JSON.parse(storedReviews);
      
      // Double check to prevent duplicate reviews for the same booking
      const duplicate = reviewsList.find((r) => r.bookingId === booking.id);
      if (duplicate) {
        setError('You have already submitted a review for this booking.');
        return;
      }

      const updatedReviews = [newReview, ...reviewsList];
      localStorage.setItem('travila_reviews', JSON.stringify(updatedReviews));
      
      setExistingReview(newReview);
      setIsSubmitted(true);
      setComment('');

      // Also trigger updating general rating & reviewCount for the hotel or operator if needed
      updateTargetMetrics(targetId, bookingType, rating);

      if (onReviewSubmitted) {
        onReviewSubmitted(newReview);
      }
    } catch (err) {
      console.error('Failed to save review', err);
      setError('An error occurred while saving your review. Please try again.');
    }
  };

  // Dynamically update the rating & reviewCount of hotel/tour operator in localStorage
  const updateTargetMetrics = (tId: string, type: 'hotel' | 'tour', newRating: number) => {
    try {
      if (type === 'hotel') {
        const hotelsStr = localStorage.getItem('travila_hotels');
        if (hotelsStr) {
          const hotels = JSON.parse(hotelsStr);
          const updated = hotels.map((h: any) => {
            if (h.id === tId) {
              const currentCount = h.reviewCount || 0;
              const currentRating = h.rating || 0;
              const nextCount = currentCount + 1;
              const nextRating = parseFloat(((currentRating * currentCount + newRating) / nextCount).toFixed(1));
              return { ...h, rating: nextRating, reviewCount: nextCount };
            }
            return h;
          });
          localStorage.setItem('travila_hotels', JSON.stringify(updated));
        }
      } else {
        const opsStr = localStorage.getItem('travila_tourops');
        if (opsStr) {
          const operators = JSON.parse(opsStr);
          const updated = operators.map((op: any) => {
            if (op.id === tId) {
              const currentCount = op.reviewCount || 0;
              const currentRating = op.rating || 0;
              const nextCount = currentCount + 1;
              const nextRating = parseFloat(((currentRating * currentCount + newRating) / nextCount).toFixed(1));
              return { ...op, rating: nextRating, reviewCount: nextCount };
            }
            return op;
          });
          localStorage.setItem('travila_tourops', JSON.stringify(updated));
        }
      }
    } catch (e) {
      console.error('Failed to update target metrics', e);
    }
  };

  const handleLikeExistingReview = () => {
    if (!existingReview) return;
    try {
      const storedReviews = localStorage.getItem('travila_reviews');
      if (storedReviews) {
        const reviewsList: BookingReview[] = JSON.parse(storedReviews);
        const updated = reviewsList.map((r) => {
          if (r.id === existingReview.id) {
            return { ...r, likes: r.likes + 1 };
          }
          return r;
        });
        localStorage.setItem('travila_reviews', JSON.stringify(updated));
        setExistingReview({ ...existingReview, likes: existingReview.likes + 1 });
      }
    } catch (e) {
      console.error('Failed to update likes', e);
    }
  };

  if (existingReview) {
    return (
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mt-4 rounded-2xl bg-emerald-50/50 border border-emerald-100 p-4 font-sans space-y-3"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CheckCircle className="h-4 w-4 text-emerald-600" />
            <span className="text-xs font-black text-emerald-800 uppercase tracking-wider">
              Review Submitted
            </span>
          </div>
          <span className="text-[10px] text-slate-400 font-medium">
            Reviewed On: {existingReview.reviewDate}
          </span>
        </div>

        <div className="space-y-2">
          <div className="flex items-center gap-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={`h-3.5 w-3.5 ${
                  i < existingReview.rating
                    ? 'fill-amber-400 text-amber-400'
                    : 'text-slate-200'
                }`}
              />
            ))}
            <span className="text-[10px] font-black text-emerald-700 ml-1.5 bg-emerald-100/50 px-2 py-0.5 rounded-full">
              {existingReview.rating}.0 Rating
            </span>
          </div>
          <p className="text-xs text-slate-600 bg-white/60 p-3 rounded-xl border border-emerald-50 leading-relaxed italic">
            "{existingReview.comment}"
          </p>
        </div>

        <div className="flex justify-between items-center pt-1">
          <span className="text-[9px] font-black uppercase text-emerald-600 tracking-wider">
            ✓ Verified Traveler feedback
          </span>
          <button
            onClick={handleLikeExistingReview}
            className="flex items-center gap-1 text-[10px] font-black text-slate-500 hover:text-emerald-700 bg-white hover:bg-slate-50 px-2.5 py-1 rounded-lg border border-slate-100 transition-colors shadow-3xs cursor-pointer"
          >
            <ThumbsUp className="h-3 w-3" />
            <span>Helpful ({existingReview.likes})</span>
          </button>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="mt-4 rounded-2xl bg-slate-50/80 border border-slate-200 p-4 font-sans space-y-4">
      <div className="flex items-center gap-2 border-b border-slate-150 pb-2">
        <MessageSquare className="h-4 w-4 text-slate-500" />
        <h4 className="text-xs font-black text-slate-700 uppercase tracking-wider">
          Rate & Review Your Experience
        </h4>
      </div>

      <form onSubmit={handleSubmit} className="space-y-3">
        {/* Rating Star Selection */}
        <div className="flex items-center gap-3">
          <span className="text-xs font-bold text-slate-500">Your Rating:</span>
          <div className="flex gap-1">
            {[1, 2, 3, 4, 5].map((starIdx) => {
              const currentStar = starIdx;
              const isFilled = hoverRating !== null
                ? currentStar <= hoverRating
                : currentStar <= rating;

              return (
                <button
                  key={starIdx}
                  type="button"
                  onClick={() => setRating(currentStar)}
                  onMouseEnter={() => setHoverRating(currentStar)}
                  onMouseLeave={() => setHoverRating(null)}
                  className="p-0.5 hover:scale-110 transition-transform cursor-pointer"
                >
                  <Star
                    className={`h-5 w-5 ${
                      isFilled
                        ? 'fill-amber-400 text-amber-400'
                        : 'text-slate-300'
                    }`}
                  />
                </button>
              );
            })}
          </div>
          <span className="text-xs font-black text-emerald-600 min-w-[70px]">
            {rating === 5 && 'Excellent!'}
            {rating === 4 && 'Good'}
            {rating === 3 && 'Average'}
            {rating === 2 && 'Below Average'}
            {rating === 1 && 'Poor'}
          </span>
        </div>

        {/* Comment Text Area */}
        <div>
          <textarea
            rows={2}
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder={`Share feedback on ${bookingType === 'hotel' ? 'rooms, cleanliness, view and staff' : 'the guide, tour security, and activities'}...`}
            className="w-full text-xs rounded-xl border border-slate-200 bg-white py-2 px-3 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 focus:outline-none transition-all placeholder:text-slate-400"
            required
          />
        </div>

        {/* Error Feedback */}
        <AnimatePresence>
          {error && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="flex items-center gap-1.5 text-[10px] font-bold text-red-600 bg-red-50 p-2 rounded-lg border border-red-100"
            >
              <AlertCircle className="h-3.5 w-3.5" />
              <span>{error}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Action Button */}
        <div className="flex justify-end pt-1">
          <button
            type="submit"
            className="rounded-xl bg-slate-900 hover:bg-emerald-600 text-white font-black text-xs py-2 px-4 transition-all flex items-center gap-1.5 shadow-sm shadow-slate-900/10 hover:shadow-emerald-600/10 cursor-pointer"
          >
            <Send className="h-3.5 w-3.5" />
            <span>Submit Review</span>
          </button>
        </div>
      </form>
    </div>
  );
}
