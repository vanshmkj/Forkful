import { ThumbsUp, Star } from 'lucide-react';
import type { Review } from '../../types';

export function ReviewCard({ review }: { review: Review }) {
  return (
    <div className="bg-white rounded-3xl p-6 shadow-card hover:shadow-lift transition-all duration-300">
      <div className="flex items-start gap-4 mb-4">
        <img src={review.avatar} alt={review.name} className="w-12 h-12 rounded-full object-cover" loading="lazy" />
        <div className="flex-1">
          <div className="flex items-center justify-between">
            <h4 className="font-bold font-heading text-ink">{review.name}</h4>
            <span className="text-xs text-ink-light">{review.date}</span>
          </div>
          {review.restaurantName && (
            <p className="text-xs text-ink-light mt-0.5">Dined at {review.restaurantName}</p>
          )}
        </div>
      </div>
      <div className="flex items-center gap-0.5 mb-3">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} className={`w-4 h-4 ${i < review.rating ? 'text-accent-500 fill-accent-500' : 'text-cream-300'}`} />
        ))}
      </div>
      <p className="text-sm text-ink leading-relaxed mb-4">{review.text}</p>
      <button className="flex items-center gap-1.5 text-xs font-medium text-ink-light hover:text-primary transition-colors">
        <ThumbsUp className="w-3.5 h-3.5" />
        Helpful ({review.helpful})
      </button>
    </div>
  );
}
