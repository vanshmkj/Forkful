import { Star } from 'lucide-react';

interface RatingBadgeProps {
  rating: number;
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
  reviewCount?: number;
}

export function RatingBadge({ rating, size = 'md', showLabel, reviewCount }: RatingBadgeProps) {
  const sizes = {
    sm: 'text-xs px-2 py-0.5 gap-1',
    md: 'text-sm px-2.5 py-1 gap-1',
    lg: 'text-base px-3 py-1.5 gap-1.5',
  };
  const starSizes = { sm: 'w-3 h-3', md: 'w-3.5 h-3.5', lg: 'w-4 h-4' };

  const color = rating >= 4.5 ? 'bg-success' : rating >= 4 ? 'bg-accent-500' : 'bg-error';

  return (
    <div className="inline-flex items-center">
      <span className={`inline-flex items-center font-bold text-white rounded-lg ${color} ${sizes[size]}`}>
        <Star className={`${starSizes[size]} fill-white`} />
        {rating.toFixed(1)}
      </span>
      {showLabel && reviewCount !== undefined && (
        <span className="ml-1.5 text-xs text-ink-light">({reviewCount.toLocaleString()})</span>
      )}
    </div>
  );
}
