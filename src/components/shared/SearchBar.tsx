import { useState, type ReactNode } from 'react';
import { Search, X, Clock, TrendingUp } from 'lucide-react';
import { popularSearches, recentSearches } from '../../data/mock';
import { useRouter } from '../../router';

interface SearchBarProps {
  variant?: 'hero' | 'compact';
  placeholder?: string;
  onSearch?: (q: string) => void;
  className?: string;
}

export function SearchBar({ variant = 'compact', placeholder = 'Search for restaurants, dishes, cuisines...', onSearch, className = '' }: SearchBarProps) {
  const { navigate } = useRouter();
  const [query, setQuery] = useState('');
  const [focused, setFocused] = useState(false);

  const handleSearch = (q: string) => {
    if (!q.trim()) return;
    if (onSearch) onSearch(q);
    else navigate(`/search?q=${encodeURIComponent(q)}`);
    setFocused(false);
  };

  const hero = variant === 'hero';

  return (
    <div className={`relative ${className}`}>
      <div className={`relative flex items-center bg-white rounded-2xl transition-all duration-300 ${hero ? 'shadow-card' : 'shadow-soft'} ${focused ? 'ring-2 ring-primary/30' : ''}`}>
        <Search className={`absolute left-5 text-ink-light ${hero ? 'w-6 h-6' : 'w-5 h-5'}`} />
        <input
          type="text"
          value={query}
          onChange={e => setQuery(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setTimeout(() => setFocused(false), 200)}
          onKeyDown={e => e.key === 'Enter' && handleSearch(query)}
          placeholder={placeholder}
          className={`w-full bg-transparent ${hero ? 'py-4 pl-14 pr-32 text-base' : 'py-3 pl-12 pr-4 text-sm'} text-ink placeholder:text-ink-muted focus:outline-none`}
        />
        {query && (
          <button onClick={() => setQuery('')} className="absolute right-24 text-ink-light hover:text-ink">
            <X className="w-4 h-4" />
          </button>
        )}
        {hero && (
          <button
            onClick={() => handleSearch(query)}
            className="absolute right-2 bg-primary-gradient text-white font-semibold text-sm px-6 py-2.5 rounded-xl shadow-soft hover:shadow-lift transition-all active:scale-95"
          >
            Search
          </button>
        )}
      </div>

      {focused && (
        <div className="absolute top-full mt-3 w-full bg-white rounded-3xl shadow-glass border border-cream-200 p-5 z-50 animate-fade-in-scale">
          {recentSearches.length > 0 && (
            <div className="mb-4">
              <p className="text-xs font-bold text-ink-light uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" /> Recent Searches
              </p>
              <div className="flex flex-wrap gap-2">
                {recentSearches.map(s => (
                  <button
                    key={s}
                    onClick={() => handleSearch(s)}
                    className="px-3 py-1.5 rounded-full bg-cream-100 hover:bg-primary-50 text-sm text-ink hover:text-primary transition-colors"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}
          <div>
            <p className="text-xs font-bold text-ink-light uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <TrendingUp className="w-3.5 h-3.5" /> Popular Searches
            </p>
            <div className="flex flex-wrap gap-2">
              {popularSearches.map(s => (
                <button
                  key={s}
                  onClick={() => handleSearch(s)}
                  className="px-3 py-1.5 rounded-full bg-cream-100 hover:bg-primary-50 text-sm text-ink hover:text-primary transition-colors"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export function SearchSuggestions({ query: _query }: { query: string }): ReactNode {
  return null;
}
