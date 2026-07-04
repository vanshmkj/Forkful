import { Star, Plus, Leaf, Flame } from 'lucide-react';
import type { FoodItem } from '../../types';
import { useCart } from '../../cart';
import { useToast } from '../../toast';

interface FoodCardProps {
  food: FoodItem;
  compact?: boolean;
}

export function FoodCard({ food, compact }: FoodCardProps) {
  const { addItem } = useCart();
  const { show } = useToast();

  const handleAdd = () => {
    addItem(food);
    show(`${food.name} added to cart`, 'success');
  };

  return (
    <div className="bg-white rounded-3xl overflow-hidden shadow-card hover:shadow-lift transition-all duration-500 hover:-translate-y-1 group">
      <div className={`relative overflow-hidden ${compact ? 'h-32' : 'h-44'}`}>
        <img
          src={food.image}
          alt={food.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          loading="lazy"
        />
        <div className="absolute top-2.5 left-2.5 flex gap-1.5">
          {food.isVeg ? (
            <span className="w-6 h-6 rounded-lg bg-success/90 flex items-center justify-center" title="Vegetarian">
              <Leaf className="w-3.5 h-3.5 text-white" />
            </span>
          ) : (
            <span className="w-6 h-6 rounded-lg bg-error/90 flex items-center justify-center" title="Non-veg">
              <Flame className="w-3.5 h-3.5 text-white" />
            </span>
          )}
          {food.isBestseller && (
            <span className="bg-primary-gradient text-white text-[10px] font-bold px-2 py-1 rounded-lg uppercase">
              Bestseller
            </span>
          )}
        </div>
        {food.rating && (
          <div className="absolute bottom-2.5 left-2.5 bg-white/95 backdrop-blur-sm rounded-lg px-2 py-0.5 flex items-center gap-1">
            <Star className="w-3 h-3 text-accent-500 fill-accent-500" />
            <span className="text-xs font-bold text-ink">{food.rating}</span>
          </div>
        )}
      </div>
      <div className="p-4">
        <h4 className="font-bold font-heading text-ink text-sm leading-tight mb-1 group-hover:text-primary transition-colors">
          {food.name}
        </h4>
        {!compact && <p className="text-xs text-ink-light line-clamp-2 mb-3">{food.description}</p>}
        <div className="flex items-center justify-between gap-2">
          <span className="font-bold text-ink">${food.price.toFixed(2)}</span>
          <button
            onClick={handleAdd}
            className="w-9 h-9 rounded-xl bg-primary-gradient text-white flex items-center justify-center shadow-soft hover:shadow-lift hover:scale-110 active:scale-95 transition-all"
            aria-label={`Add ${food.name} to cart`}
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
