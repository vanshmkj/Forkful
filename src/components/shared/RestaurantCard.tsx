import { Link } from '../../router';
import { Star, Clock, MapPin, Bike, Heart } from 'lucide-react';
import type { Restaurant } from '../../types';
import { RatingBadge } from '../ui/RatingBadge';
import { useState } from 'react';

export function RestaurantCard({ restaurant }: { restaurant: Restaurant }) {
  const [liked, setLiked] = useState(false);
  const priceSymbols = '$'.repeat(restaurant.priceLevel);

  return (
    <Link to={`/restaurant?id=${restaurant.id}`} className="group block">
      <div className="bg-white rounded-3xl overflow-hidden shadow-card hover:shadow-lift transition-all duration-500 hover:-translate-y-1">
        <div className="relative h-48 overflow-hidden">
          <img
            src={restaurant.image}
            alt={restaurant.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/40 to-transparent" />
          {restaurant.badge && (
            <span className="absolute top-3 left-3 glass px-3 py-1.5 rounded-full text-xs font-bold text-ink flex items-center gap-1.5">
              {restaurant.deliveryFee === 0 && <Bike className="w-3.5 h-3.5 text-primary" />}
              {restaurant.badge}
            </span>
          )}
          <button
            onClick={(e) => { e.preventDefault(); setLiked(!liked); }}
            className="absolute top-3 right-3 w-9 h-9 glass rounded-full flex items-center justify-center hover:scale-110 transition-transform"
            aria-label="Save"
          >
            <Heart className={`w-4 h-4 ${liked ? 'fill-primary text-primary' : 'text-ink'}`} />
          </button>
          {restaurant.promoted && (
            <span className="absolute bottom-3 left-3 bg-primary-gradient text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
              Promoted
            </span>
          )}
        </div>
        <div className="p-5">
          <div className="flex items-start justify-between gap-2 mb-1.5">
            <h3 className="font-bold font-heading text-ink text-lg leading-tight group-hover:text-primary transition-colors">
              {restaurant.name}
            </h3>
            <RatingBadge rating={restaurant.rating} size="sm" />
          </div>
          <p className="text-sm text-ink-light mb-3">
            {restaurant.cuisines.join(' • ')} • {priceSymbols}
          </p>
          <div className="flex items-center gap-4 text-xs text-ink-light pt-3 border-t border-cream-200">
            <span className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-primary" />
              {restaurant.deliveryTime}
            </span>
            <span className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-primary" />
              {restaurant.distance}
            </span>
            <span className="flex items-center gap-1.5">
              <Star className="w-3.5 h-3.5 text-accent-500 fill-accent-500" />
              {restaurant.reviewCount.toLocaleString()}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
