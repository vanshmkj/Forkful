import { useState, useMemo } from 'react';
import { restaurants } from '../data/mock';
import { RestaurantCard } from '../components/shared/RestaurantCard';
import { FilterSidebar } from '../components/shared/FilterSidebar';
import { Pagination } from '../components/ui/Pagination';
import { EmptyState } from '../components/ui/EmptyState';
import { SearchBar } from '../components/shared/SearchBar';
import { SlidersHorizontal, SearchX } from 'lucide-react';
import { Link } from '../router';
const allCuisines = Array.from(new Set(restaurants.flatMap(r => r.cuisines))).sort();
const PER_PAGE = 6;
export function RestaurantsPage() {
    const [filters, setFilters] = useState({
        cuisines: [], priceLevel: [], minRating: 0, maxDeliveryTime: 60, sort: 'recommended',
    });
    const [page, setPage] = useState(1);
    const [showMobileFilters, setShowMobileFilters] = useState(false);
    const filtered = useMemo(() => {
        let result = restaurants.filter(r => {
            if (filters.cuisines.length && !filters.cuisines.some(c => r.cuisines.includes(c)))
                return false;
            if (filters.priceLevel.length && !filters.priceLevel.includes(r.priceLevel))
                return false;
            if (r.rating < filters.minRating)
                return false;
            const maxTime = parseInt(r.deliveryTime);
            if (maxTime > filters.maxDeliveryTime)
                return false;
            return true;
        });
        switch (filters.sort) {
            case 'rating':
                result.sort((a, b) => b.rating - a.rating);
                break;
            case 'deliveryTime':
                result.sort((a, b) => parseInt(a.deliveryTime) - parseInt(b.deliveryTime));
                break;
            case 'priceLow':
                result.sort((a, b) => a.priceLevel - b.priceLevel);
                break;
            case 'priceHigh':
                result.sort((a, b) => b.priceLevel - a.priceLevel);
                break;
        }
        return result;
    }, [filters]);
    const totalPages = Math.ceil(filtered.length / PER_PAGE);
    const paged = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);
    return (<div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl lg:text-4xl font-bold font-heading text-ink mb-2">All Restaurants</h1>
        <p className="text-ink-light">Discover {restaurants.length} restaurants near you</p>
      </div>

      <div className="mb-6 flex flex-col sm:flex-row gap-3">
        <div className="flex-1"><SearchBar /></div>
        <button onClick={() => setShowMobileFilters(true)} className="lg:hidden flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-white shadow-soft font-semibold text-sm text-ink">
          <SlidersHorizontal className="w-4 h-4"/> Filters
        </button>
      </div>

      <div className="grid lg:grid-cols-[280px_1fr] gap-6">
        <aside className="hidden lg:block">
          <div className="sticky top-24">
            <FilterSidebar filters={filters} onChange={(f) => { setFilters(f); setPage(1); }} cuisines={allCuisines}/>
          </div>
        </aside>

        <div>
          <div className="flex items-center justify-between mb-4">
            <p className="text-sm text-ink-light"><span className="font-bold text-ink">{filtered.length}</span> restaurants found</p>
          </div>

          {paged.length === 0 ? (<EmptyState icon={<SearchX className="w-10 h-10"/>} title="No restaurants match your filters" description="Try removing some filters or expanding your search area to find more options." action={<Link to="/restaurants" className="text-primary font-semibold text-sm hover:underline" onClick={() => setFilters({ cuisines: [], priceLevel: [], minRating: 0, maxDeliveryTime: 60, sort: 'recommended' })}>Clear all filters</Link>}/>) : (<>
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {paged.map(r => <RestaurantCard key={r.id} restaurant={r}/>)}
              </div>
              <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage}/>
            </>)}
        </div>
      </div>

      {showMobileFilters && (<div className="fixed inset-0 z-[80] lg:hidden">
          <div className="absolute inset-0 bg-ink/40 backdrop-blur-sm" onClick={() => setShowMobileFilters(false)}/>
          <div className="absolute right-0 top-0 bottom-0 w-80 max-w-[85vw] bg-cream-100 overflow-y-auto p-4 animate-slide-in-right">
            <FilterSidebar filters={filters} onChange={(f) => { setFilters(f); setPage(1); }} cuisines={allCuisines} onClose={() => setShowMobileFilters(false)}/>
          </div>
        </div>)}
    </div>);
}
