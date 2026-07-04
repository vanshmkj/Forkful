import { Star, Clock, DollarSign, X } from 'lucide-react';

export interface Filters {
  cuisines: string[];
  priceLevel: number[];
  minRating: number;
  maxDeliveryTime: number;
  sort: 'recommended' | 'rating' | 'deliveryTime' | 'priceLow' | 'priceHigh';
}

interface FilterSidebarProps {
  filters: Filters;
  onChange: (filters: Filters) => void;
  cuisines: string[];
  onClose?: () => void;
}

export function FilterSidebar({ filters, onChange, cuisines, onClose }: FilterSidebarProps) {
  const toggleCuisine = (c: string) => {
    onChange({
      ...filters,
      cuisines: filters.cuisines.includes(c)
        ? filters.cuisines.filter(x => x !== c)
        : [...filters.cuisines, c],
    });
  };

  const togglePrice = (p: number) => {
    onChange({
      ...filters,
      priceLevel: filters.priceLevel.includes(p)
        ? filters.priceLevel.filter(x => x !== p)
        : [...filters.priceLevel, p],
    });
  };

  return (
    <div className="bg-white rounded-3xl p-6 shadow-card">
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-bold font-heading text-lg text-ink">Filters</h3>
        {onClose && (
          <button onClick={onClose} className="lg:hidden w-8 h-8 rounded-lg bg-cream-100 flex items-center justify-center">
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      <div className="mb-6">
        <p className="text-sm font-bold text-ink mb-3">Sort by</p>
        <div className="grid grid-cols-2 gap-2">
          {[
            { v: 'recommended', l: 'Recommended' },
            { v: 'rating', l: 'Top Rated' },
            { v: 'deliveryTime', l: 'Fastest' },
            { v: 'priceLow', l: 'Price: Low' },
          ].map(opt => (
            <button
              key={opt.v}
              onClick={() => onChange({ ...filters, sort: opt.v as Filters['sort'] })}
              className={`px-3 py-2 rounded-xl text-xs font-semibold transition-all ${filters.sort === opt.v ? 'bg-primary text-white' : 'bg-cream-100 text-ink hover:bg-cream-200'}`}
            >
              {opt.l}
            </button>
          ))}
        </div>
      </div>

      <div className="mb-6">
        <p className="text-sm font-bold text-ink mb-3">Cuisine</p>
        <div className="flex flex-wrap gap-2">
          {cuisines.map(c => (
            <button
              key={c}
              onClick={() => toggleCuisine(c)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${filters.cuisines.includes(c) ? 'bg-primary text-white' : 'bg-cream-100 text-ink hover:bg-cream-200'}`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="mb-6">
        <p className="text-sm font-bold text-ink mb-3 flex items-center gap-1.5">
          <DollarSign className="w-4 h-4 text-primary" /> Price
        </p>
        <div className="flex gap-2">
          {[1, 2, 3].map(p => (
            <button
              key={p}
              onClick={() => togglePrice(p)}
              className={`flex-1 py-2.5 rounded-xl text-sm font-bold transition-all ${filters.priceLevel.includes(p) ? 'bg-primary text-white' : 'bg-cream-100 text-ink hover:bg-cream-200'}`}
            >
              {'$'.repeat(p)}
            </button>
          ))}
        </div>
      </div>

      <div className="mb-6">
        <p className="text-sm font-bold text-ink mb-3 flex items-center gap-1.5">
          <Star className="w-4 h-4 text-primary" /> Minimum Rating
        </p>
        <div className="flex gap-2">
          {[4.5, 4, 3.5].map(r => (
            <button
              key={r}
              onClick={() => onChange({ ...filters, minRating: r })}
              className={`flex-1 py-2.5 rounded-xl text-sm font-bold transition-all ${filters.minRating === r ? 'bg-primary text-white' : 'bg-cream-100 text-ink hover:bg-cream-200'}`}
            >
              {r}+
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="text-sm font-bold text-ink mb-3 flex items-center gap-1.5">
          <Clock className="w-4 h-4 text-primary" /> Max Delivery Time
        </p>
        <input
          type="range"
          min={20}
          max={60}
          step={5}
          value={filters.maxDeliveryTime}
          onChange={e => onChange({ ...filters, maxDeliveryTime: Number(e.target.value) })}
          className="w-full accent-primary"
        />
        <div className="flex justify-between text-xs text-ink-light mt-1">
          <span>20 min</span>
          <span className="font-bold text-primary">{filters.maxDeliveryTime} min</span>
          <span>60 min</span>
        </div>
      </div>

      <button
        onClick={() => onChange({ cuisines: [], priceLevel: [], minRating: 0, maxDeliveryTime: 60, sort: 'recommended' })}
        className="w-full mt-6 py-2.5 rounded-xl text-sm font-semibold text-ink-light hover:text-primary hover:bg-cream-100 transition-colors"
      >
        Clear all filters
      </button>
    </div>
  );
}
