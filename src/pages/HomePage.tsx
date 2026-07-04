import { Link } from '../router';
import { SearchBar } from '../components/shared/SearchBar';
import { CategoryCard } from '../components/shared/CategoryCard';
import { RestaurantCard } from '../components/shared/RestaurantCard';
import { FoodCard } from '../components/shared/FoodCard';
import { OfferBanner } from '../components/shared/OfferBanner';
import { ReviewCard } from '../components/shared/ReviewCard';
import { SectionHeading } from '../components/shared/SectionHeading';
import { Button } from '../components/ui/Button';
import { useReveal } from '../hooks/useReveal';
import { categories, restaurants, trendingDishes, reviews, offers, collections } from '../data/mock';
import { Star, Download, Smartphone, Apple, ArrowRight, Sparkles, Clock, Bike } from 'lucide-react';

function Reveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const { ref, visible } = useReveal();
  return (
    <div ref={ref} className={`reveal ${visible ? 'is-visible' : ''}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

export function HomePage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-hero-gradient">
        <div className="absolute top-20 right-10 w-72 h-72 rounded-full bg-primary/10 blur-3xl animate-float" />
        <div className="absolute bottom-10 left-10 w-64 h-64 rounded-full bg-accent/10 blur-3xl animate-float" style={{ animationDelay: '1s' }} />
        <div className="relative max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-12 lg:pt-20 pb-16 lg:pb-24">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full text-sm font-semibold text-ink mb-6 animate-fade-in">
                <Sparkles className="w-4 h-4 text-primary" />
                #1 rated food delivery in the city
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-heading text-ink leading-[1.1] mb-5 text-balance">
                Delicious food, <br />
                <span className="bg-primary-gradient bg-clip-text text-transparent">delivered with love</span>
              </h1>
              <p className="text-lg text-ink-light mb-8 max-w-lg mx-auto lg:mx-0">
                Order from your favorite restaurants and get fresh, hot meals delivered to your door in 30 minutes or less.
              </p>
              <div className="max-w-xl mx-auto lg:mx-0">
                <SearchBar variant="hero" />
              </div>
              <div className="flex items-center justify-center lg:justify-start gap-6 mt-8 text-sm text-ink-light">
                <span className="flex items-center gap-1.5"><Clock className="w-4 h-4 text-primary" /> 30 min avg</span>
                <span className="flex items-center gap-1.5"><Star className="w-4 h-4 text-accent-500 fill-accent-500" /> 4.8 rating</span>
                <span className="flex items-center gap-1.5"><Bike className="w-4 h-4 text-primary" /> 8,500+ restaurants</span>
              </div>
            </div>
            <div className="relative hidden lg:block">
              <div className="relative w-full aspect-square max-w-lg mx-auto">
                <div className="absolute inset-0 rounded-[3rem] overflow-hidden shadow-lift animate-fade-in-scale">
                  <img src="https://images.pexels.com/photos/1640777/pexels-1640777.jpeg?auto=compress&cs=tinysrgb&w=800" alt="Delicious food" className="w-full h-full object-cover" />
                </div>
                <div className="absolute -top-4 -left-4 glass rounded-2xl p-4 shadow-glass animate-float">
                  <div className="flex items-center gap-2">
                    <div className="w-10 h-10 rounded-xl bg-success/15 flex items-center justify-center">
                      <Bike className="w-5 h-5 text-success" />
                    </div>
                    <div>
                      <p className="text-xs text-ink-light">On the way</p>
                      <p className="text-sm font-bold text-ink">12 min away</p>
                    </div>
                  </div>
                </div>
                <div className="absolute -bottom-4 -right-4 glass rounded-2xl p-4 shadow-glass animate-float" style={{ animationDelay: '0.5s' }}>
                  <div className="flex items-center gap-2">
                    <div className="w-10 h-10 rounded-xl bg-accent/15 flex items-center justify-center">
                      <Star className="w-5 h-5 text-accent-500 fill-accent-500" />
                    </div>
                    <div>
                      <p className="text-xs text-ink-light">Top rated</p>
                      <p className="text-sm font-bold text-ink">4.9 / 5.0</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Categories */}
        <section className="py-16">
          <SectionHeading title="Explore by Category" subtitle="What are you craving today?" linkTo="/restaurants" linkLabel="View all" />
          <div className="flex gap-6 overflow-x-auto no-scrollbar pb-4 -mx-4 px-4">
            {categories.map(cat => <CategoryCard key={cat.id} category={cat} />)}
          </div>
        </section>

        {/* Popular Restaurants */}
        <section className="py-8">
          <SectionHeading title="Popular Restaurants" subtitle="Loved by foodies near you" linkTo="/restaurants" linkLabel="See all restaurants" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {restaurants.slice(0, 4).map((r, i) => (
              <Reveal key={r.id} delay={i * 80}><RestaurantCard restaurant={r} /></Reveal>
            ))}
          </div>
        </section>

        {/* Today's Offers */}
        <section className="py-16">
          <SectionHeading title="Today's Offers" subtitle="Save big on your favorite meals" linkTo="/offers" linkLabel="All offers" />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Reveal><OfferBanner offer={offers[0]} variant="banner" /></Reveal>
            <Reveal delay={100}><OfferBanner offer={offers[1]} variant="banner" /></Reveal>
          </div>
        </section>

        {/* Trending Dishes */}
        <section className="py-8">
          <SectionHeading title="Trending Dishes" subtitle="What everyone is ordering right now" linkTo="/search" linkLabel="Browse all" />
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 lg:gap-6">
            {trendingDishes.slice(0, 5).map((f, i) => (
              <Reveal key={f.id} delay={i * 60}><FoodCard food={f} /></Reveal>
            ))}
          </div>
        </section>

        {/* Featured Collections */}
        <section className="py-16">
          <SectionHeading title="Featured Collections" subtitle="Curated lists for every occasion" />
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
            {collections.slice(0, 6).map((col, i) => (
              <Reveal key={col.id} delay={i * 80}>
                <Link to="/restaurants" className="group block relative h-48 rounded-3xl overflow-hidden shadow-card hover:shadow-lift transition-all">
                  <img src={col.image} alt={col.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" loading="lazy" />
                  <div className={`absolute inset-0 bg-gradient-to-t ${col.gradient}`} />
                  <div className="absolute bottom-0 left-0 p-5 text-white">
                    <h3 className="font-bold font-heading text-lg">{col.title}</h3>
                    <p className="text-sm text-white/80">{col.subtitle}</p>
                    <p className="text-xs mt-1.5 font-semibold">{col.count} places</p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Reviews */}
        <section className="py-8">
          <SectionHeading title="What Our Customers Say" subtitle="Real reviews from real food lovers" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reviews.slice(0, 6).map((r, i) => (
              <Reveal key={r.id} delay={i * 80}><ReviewCard review={r} /></Reveal>
            ))}
          </div>
        </section>

        {/* Download App */}
        <section className="py-16">
          <div className="relative overflow-hidden rounded-[2rem] bg-ink p-8 lg:p-16">
            <div className="absolute -right-20 -top-20 w-80 h-80 rounded-full bg-primary/20 blur-3xl" />
            <div className="absolute -left-20 -bottom-20 w-80 h-80 rounded-full bg-accent/20 blur-3xl" />
            <div className="relative grid lg:grid-cols-2 gap-8 items-center">
              <div className="text-white">
                <div className="inline-flex items-center gap-2 bg-white/10 px-3 py-1.5 rounded-full text-xs font-bold mb-4">
                  <Download className="w-3.5 h-3.5" /> MOBILE APP
                </div>
                <h2 className="text-3xl lg:text-4xl font-bold font-heading mb-4">Get the Forkful app for faster ordering</h2>
                <p className="text-white/70 mb-6 max-w-md">Exclusive app-only deals, real-time tracking, and a smoother experience. Download now and your first order is on us.</p>
                <div className="flex flex-wrap gap-3">
                  <a href="#/" className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-white text-ink hover:scale-105 transition-transform">
                    <Apple className="w-6 h-6" />
                    <div className="text-left">
                      <p className="text-[10px] text-ink-light">Download on the</p>
                      <p className="text-sm font-bold">App Store</p>
                    </div>
                  </a>
                  <a href="#/" className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-white text-ink hover:scale-105 transition-transform">
                    <Smartphone className="w-6 h-6" />
                    <div className="text-left">
                      <p className="text-[10px] text-ink-light">Get it on</p>
                      <p className="text-sm font-bold">Google Play</p>
                    </div>
                  </a>
                </div>
              </div>
              <div className="hidden lg:flex justify-center">
                <div className="relative w-48 h-96 rounded-[2rem] bg-primary-gradient p-2 shadow-lift animate-float">
                  <div className="w-full h-full rounded-[1.5rem] bg-cream-100 flex flex-col items-center justify-center gap-3 p-6 text-center">
                    <div className="w-16 h-16 rounded-2xl bg-white flex items-center justify-center text-3xl">🍔</div>
                    <p className="font-bold font-heading text-ink">Forkful</p>
                    <div className="w-full bg-white rounded-xl p-3 text-left">
                      <p className="text-xs font-bold text-ink">Order #4821</p>
                      <p className="text-[10px] text-ink-light">Arriving in 12 min</p>
                      <div className="mt-2 h-1.5 bg-cream-200 rounded-full overflow-hidden">
                        <div className="h-full w-3/4 bg-primary-gradient rounded-full" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Newsletter */}
        <section className="py-8 pb-16">
          <div className="bg-white rounded-[2rem] p-8 lg:p-12 shadow-card text-center max-w-2xl mx-auto">
            <div className="w-14 h-14 rounded-2xl bg-primary-50 flex items-center justify-center mx-auto mb-4">
              <Sparkles className="w-7 h-7 text-primary" />
            </div>
            <h2 className="text-2xl font-bold font-heading text-ink mb-2">Never miss a delicious deal</h2>
            <p className="text-ink-light mb-6">Subscribe to get exclusive offers and new restaurant updates in your inbox.</p>
            <form onSubmit={(e) => e.preventDefault()} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input type="email" placeholder="you@email.com" className="flex-1 bg-cream-100 rounded-2xl px-5 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30" />
              <Button type="submit" rightIcon={<ArrowRight className="w-4 h-4" />}>Subscribe</Button>
            </form>
          </div>
        </section>
      </div>
    </div>
  );
}
