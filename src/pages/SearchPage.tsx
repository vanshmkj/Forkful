import { useState, useMemo } from 'react';
import { useRouter, Link } from '../router';
import { restaurants, trendingDishes, popularSearches, recentSearches } from '../data/mock';
import { SearchBar } from '../components/shared/SearchBar';
import { RestaurantCard } from '../components/shared/RestaurantCard';
import { FoodCard } from '../components/shared/FoodCard';
import { EmptyState } from '../components/ui/EmptyState';
import { SearchX, Clock, TrendingUp, X } from 'lucide-react';

export function SearchPage() {
  const { params, navigate } = useRouter();
  const [query, setQuery] = useState(params.q || '');
  const [activeTab, setActiveTab] = useState<'all' | 'restaurants' | 'dishes'>('all');

  const q = (query || params.q || '').toLowerCase();

  const restaurantResults = useMemo(() => {
    if (!q) return [];
    return restaurants.filter(r =>
      r.name.toLowerCase().includes(q) ||
      r.cuisines.some(c => c.toLowerCase().includes(q)) ||
      r.tags.some(t => t.toLowerCase().includes(q))
    );
  }, [q]);

  const foodResults = useMemo(() => {
    if (!q) return [];
    return trendingDishes.filter(f =>
      f.name.toLowerCase().includes(q) ||
      f.description.toLowerCase().includes(q) ||
      f.category.toLowerCase().includes(q)
    );
  }, [q]);

  const hasResults = restaurantResults.length > 0 || foodResults.length > 0;

  const handleSearch = (val: string) => {
    setQuery(val);
    navigate(`/search?q=${encodeURIComponent(val)}`);
  };

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl lg:text-4xl font-bold font-heading text-ink mb-6">Search</h1>

      <div className="max-w-2xl mb-8">
        <SearchBar onSearch={handleSearch} />
      </div>

      {!q ? (
        <div className="space-y-8">
          {recentSearches.length > 0 && (
            <div>
              <h3 className="text-sm font-bold text-ink mb-3 flex items-center gap-2"><Clock className="w-4 h-4 text-primary" /> Recent Searches</h3>
              <div className="flex flex-wrap gap-2">
                {recentSearches.map(s => (
                  <button key={s} onClick={() => handleSearch(s)} className="px-4 py-2 rounded-full bg-white shadow-soft text-sm font-medium text-ink hover:bg-primary-50 hover:text-primary transition-colors flex items-center gap-2">
                    {s} <X className="w-3 h-3 text-ink-light" />
                  </button>
                ))}
              </div>
            </div>
          )}
          <div>
            <h3 className="text-sm font-bold text-ink mb-3 flex items-center gap-2"><TrendingUp className="w-4 h-4 text-primary" /> Popular Searches</h3>
            <div className="flex flex-wrap gap-2">
              {popularSearches.map(s => (
                <button key={s} onClick={() => handleSearch(s)} className="px-4 py-2 rounded-full bg-cream-100 text-sm font-medium text-ink hover:bg-primary-50 hover:text-primary transition-colors">
                  {s}
                </button>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-sm font-bold text-ink mb-3">Search Suggestions</h3>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              {['Pizza near me', 'Healthy lunch', 'Late night food', 'Family dinner', 'Vegan options', 'Spicy curry', 'Fresh sushi', 'Quick burgers'].map(s => (
                <button key={s} onClick={() => handleSearch(s)} className="text-left p-4 bg-white rounded-2xl shadow-soft hover:shadow-card transition-all text-sm font-medium text-ink hover:text-primary">
                  {s}
                </button>
              ))}
            </div>
          </div>
        </div>
      ) : !hasResults ? (
        <EmptyState
          icon={<SearchX className="w-10 h-10" />}
          title={`No results for "${query}"`}
          description="We couldn't find any restaurants or dishes matching your search. Try a different keyword or browse popular searches."
          action={<Link to="/restaurants" className="inline-flex items-center gap-2 bg-primary-gradient text-white font-semibold px-6 py-3 rounded-2xl text-sm">Browse all restaurants</Link>}
        />
      ) : (
        <div>
          <div className="flex gap-2 mb-6">
            {[
              { v: 'all', l: `All (${restaurantResults.length + foodResults.length})` },
              { v: 'restaurants', l: `Restaurants (${restaurantResults.length})` },
              { v: 'dishes', l: `Dishes (${foodResults.length})` },
            ].map(tab => (
              <button
                key={tab.v}
                onClick={() => setActiveTab(tab.v as typeof activeTab)}
                className={`px-4 py-2.5 rounded-xl text-sm font-semibold transition-all ${activeTab === tab.v ? 'bg-primary text-white shadow-soft' : 'bg-white text-ink-light hover:text-ink shadow-soft'}`}
              >
                {tab.l}
              </button>
            ))}
          </div>

          {(activeTab === 'all' || activeTab === 'restaurants') && restaurantResults.length > 0 && (
            <section className="mb-10">
              <h2 className="text-xl font-bold font-heading text-ink mb-4">Restaurants</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {restaurantResults.map(r => <RestaurantCard key={r.id} restaurant={r} />)}
              </div>
            </section>
          )}

          {(activeTab === 'all' || activeTab === 'dishes') && foodResults.length > 0 && (
            <section>
              <h2 className="text-xl font-bold font-heading text-ink mb-4">Dishes</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 lg:gap-6">
                {foodResults.map(f => <FoodCard key={f.id} food={f} />)}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
}
