import { Plus, Minus, Trash2 } from 'lucide-react';
import type { CartItem as CartItemType } from '../../types';
import { useCart } from '../../cart';

export function CartItem({ item }: { item: CartItemType }) {
  const { updateQty, removeItem } = useCart();
  const { food, quantity } = item;

  return (
    <div className="flex gap-4 bg-white rounded-2xl p-4 shadow-soft">
      <img src={food.image} alt={food.name} className="w-20 h-20 rounded-xl object-cover flex-shrink-0" />
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <h4 className="font-bold font-heading text-ink text-sm truncate">{food.name}</h4>
            {food.restaurantName && <p className="text-xs text-ink-light mt-0.5">{food.restaurantName}</p>}
          </div>
          <button
            onClick={() => removeItem(item.id)}
            className="text-ink-light hover:text-error transition-colors flex-shrink-0"
            aria-label="Remove"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
        <div className="flex items-center justify-between mt-3">
          <div className="flex items-center gap-1 bg-cream-100 rounded-xl p-1">
            <button
              onClick={() => updateQty(item.id, quantity - 1)}
              className="w-7 h-7 rounded-lg bg-white shadow-soft flex items-center justify-center hover:bg-primary-50 transition-colors"
              aria-label="Decrease"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <span className="w-8 text-center font-bold text-sm">{quantity}</span>
            <button
              onClick={() => updateQty(item.id, quantity + 1)}
              className="w-7 h-7 rounded-lg bg-white shadow-soft flex items-center justify-center hover:bg-primary-50 transition-colors"
              aria-label="Increase"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>
          <span className="font-bold text-ink">${(food.price * quantity).toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
}
