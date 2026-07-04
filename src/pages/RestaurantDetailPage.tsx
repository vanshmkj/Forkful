import { useState } from 'react';
import { useRouter, Link } from '../router';
import { restaurants, reviews } from '../data/mock';
import { FoodCard } from '../components/shared/FoodCard';
import { ReviewCard } from '../components/shared/ReviewCard';
import { RatingBadge } from '../components/ui/RatingBadge';
import { Modal } from '../components/ui/Modal';
import { Button } from '../components/ui/Button';
import { useCart } from '../cart';
import { useToast } from '../toast';
import { Star, Clock, MapPin, Phone, Bike, Share2, Heart, ChevronLeft, Plus, Minus, Leaf, Flame } from 'lucide-react';
import type { FoodItem } from '../types';

export function RestaurantDetailPage() {
  const { params } = useRouter();
  const restaurant = restaurants.find(r => r.id === params.id) || restaurants[0];
  const { addItem, count, subtotal } = useCart();
  const { show } = useToast();
  const [activeCat, setActiveCat] = useState(restaurant.menu[0]?.id);
  const [customizeItem, setCustomizeItem] = useState<FoodItem | null>(null);
  const [qty, setQty] = useState(1);
  const [liked, setLiked] = useState(false);

  const restaurantReviews = reviews.slice(0, 3);
  const recommended = restaurant.menu.flatMap(c => c.items).filter(i => i.isPopular).slice(0, 4);

  const handleAdd = (food: FoodItem) => {
    if (food.customizable) {
      setCustomizeItem(food);
      setQty(1);
    } else {
      addItem(food);
      show(`${food.name} added to cart`, 'success');
    }
  };

  const confirmCustomize = () => {
    if (customizeItem) {
      addItem(customizeItem, qty);
      show(`${customizeItem.name} added to cart`, 'success');
      setCustomizeItem(null);
    }
  };

  return (
    <div>
      {/* Header */}
      <div className="relative h-64 lg:h-80 overflow-hidden">
        <img src={restaurant.image} alt={restaurant.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/30 to-transparent" />
        <div className="absolute top-4 left-4">
          <Link to="/restaurants" className="glass px-4 py-2 rounded-xl text-sm font-semibold text-ink flex items-center gap-1.5 hover:bg-white transition-colors">
            <ChevronLeft className="w-4 h-4" /> Back
          </Link>
        </div>
        <div className="absolute top-4 right-4 flex gap-2">
          <button onClick={() => setLiked(!liked)} className="w-10 h-10 glass rounded-xl flex items-center justify-center hover:bg-white transition-colors">
            <Heart className={`w-5 h-5 ${liked ? 'fill-primary text-primary' : 'text-ink'}`} />
          </button>
          <button className="w-10 h-10 glass rounded-xl flex items-center justify-center hover:bg-white transition-colors">
            <Share2 className="w-5 h-5 text-ink" />
          </button>
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Info */}
        <div className="relative -mt-20 mb-8">
          <div className="bg-white rounded-3xl shadow-glass p-6 lg:p-8">
            <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
              <div>
                <h1 className="text-2xl lg:text-3xl font-bold font-heading text-ink mb-2">{restaurant.name}</h1>
                <p className="text-ink-light mb-3 max-w-2xl">{restaurant.description}</p>
                <div className="flex flex-wrap items-center gap-4 text-sm">
                  <RatingBadge rating={restaurant.rating} size="md" showLabel reviewCount={restaurant.reviewCount} />
                  <span className="flex items-center gap-1.5 text-ink-light"><Clock className="w-4 h-4 text-primary" /> {restaurant.deliveryTime}</span>
                  <span className="flex items-center gap-1.5 text-ink-light"><Bike className="w-4 h-4 text-primary" /> {restaurant.deliveryFee === 0 ? 'Free delivery' : `$${restaurant.deliveryFee}`}</span>
                  <span className="flex items-center gap-1.5 text-ink-light"><MapPin className="w-4 h-4 text-primary" /> {restaurant.distance}</span>
                </div>
              </div>
              <div className="flex flex-col gap-2 text-sm text-ink-light">
                <span className="flex items-center gap-2"><MapPin className="w-4 h-4 text-primary" /> {restaurant.address}</span>
                <span className="flex items-center gap-2"><Phone className="w-4 h-4 text-primary" /> {restaurant.phone}</span>
                <span className="flex items-center gap-2"><Clock className="w-4 h-4 text-primary" /> {restaurant.hours}</span>
              </div>
            </div>
            {restaurant.offers.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-5 pt-5 border-t border-cream-200">
                {restaurant.offers.map(o => (
                  <span key={o} className="bg-primary-50 text-primary text-xs font-bold px-3 py-1.5 rounded-full">{o}</span>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="grid lg:grid-cols-[1fr_320px] gap-8">
          <div>
            {/* Menu category tabs */}
            <div className="sticky top-20 bg-cream-100/80 backdrop-blur-md rounded-2xl p-2 mb-6 flex gap-1 overflow-x-auto no-scrollbar z-30">
              {restaurant.menu.map(cat => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCat(cat.id)}
                  className={`px-4 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap transition-all ${activeCat === cat.id ? 'bg-white text-primary shadow-soft' : 'text-ink-light hover:text-ink'}`}
                >
                  {cat.name}
                </button>
              ))}
            </div>

            {/* Menu items */}
            {restaurant.menu.filter(c => activeCat === c.id || true).map(cat => (
              <div key={cat.id} className="mb-10">
                <h2 className="text-xl font-bold font-heading text-ink mb-4">{cat.name}</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  {cat.items.map(food => (
                    <div key={food.id} className="bg-white rounded-2xl p-4 shadow-soft hover:shadow-card transition-all flex gap-4 group">
                      <img src={food.image} alt={food.name} className="w-24 h-24 rounded-xl object-cover flex-shrink-0 group-hover:scale-105 transition-transform" />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start gap-2 mb-1">
                          {food.isVeg ? <Leaf className="w-4 h-4 text-success flex-shrink-0 mt-0.5" /> : <Flame className="w-4 h-4 text-error flex-shrink-0 mt-0.5" />}
                          <h4 className="font-bold font-heading text-ink text-sm leading-tight">{food.name}</h4>
                        </div>
                        <div className="flex items-center gap-1 mb-1.5">
                          <Star className="w-3 h-3 text-accent-500 fill-accent-500" />
                          <span className="text-xs font-bold text-ink">{food.rating}</span>
                          {food.isBestseller && <span className="text-[10px] font-bold text-primary bg-primary-50 px-1.5 py-0.5 rounded">Bestseller</span>}
                        </div>
                        <p className="text-xs text-ink-light line-clamp-2 mb-2">{food.description}</p>
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-ink">${food.price.toFixed(2)}</span>
                          <button
                            onClick={() => handleAdd(food)}
                            className="bg-primary-gradient text-white text-xs font-semibold px-4 py-2 rounded-xl shadow-soft hover:shadow-lift active:scale-95 transition-all"
                          >
                            {food.customizable ? 'Customize' : 'Add'}
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}

            {/* Reviews */}
            <div className="mb-10">
              <h2 className="text-xl font-bold font-heading text-ink mb-4">Customer Reviews</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {restaurantReviews.map(r => <ReviewCard key={r.id} review={r} />)}
              </div>
            </div>

            {/* Recommended */}
            {recommended.length > 0 && (
              <div>
                <h2 className="text-xl font-bold font-heading text-ink mb-4">You Might Also Like</h2>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  {recommended.map(f => <FoodCard key={f.id} food={f} compact />)}
                </div>
              </div>
            )}
          </div>

          {/* Sticky cart sidebar */}
          <aside className="hidden lg:block">
            <div className="sticky top-24 bg-white rounded-3xl p-6 shadow-card">
              <h3 className="font-bold font-heading text-lg text-ink mb-4">Your Cart</h3>
              {count === 0 ? (
                <div className="text-center py-8">
                  <div className="w-16 h-16 rounded-full bg-cream-200 flex items-center justify-center mx-auto mb-3">
                    <Bike className="w-7 h-7 text-ink-light" />
                  </div>
                  <p className="text-sm text-ink-light">Your cart is empty. Add some delicious food!</p>
                </div>
              ) : (
                <>
                  <p className="text-sm text-ink-light mb-3">{count} item{count > 1 ? 's' : ''} in cart</p>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-ink-light">Subtotal</span>
                    <span className="font-bold text-ink">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm mb-4">
                    <span className="text-ink-light">Delivery</span>
                    <span className="font-bold text-ink">{restaurant.deliveryFee === 0 ? 'FREE' : `$${restaurant.deliveryFee}`}</span>
                  </div>
                  <Link to="/cart"><Button fullWidth>View Cart</Button></Link>
                </>
              )}
            </div>
          </aside>
        </div>
      </div>

      {/* Sticky mobile add to cart bar */}
      {count > 0 && (
        <div className="fixed bottom-4 left-4 right-4 lg:hidden z-40">
          <Link to="/cart" className="block bg-primary-gradient text-white rounded-2xl p-4 shadow-lift flex items-center justify-between">
            <span className="font-semibold">{count} item{count > 1 ? 's' : ''} • ${subtotal.toFixed(2)}</span>
            <span className="font-bold">View Cart →</span>
          </Link>
        </div>
      )}

      {/* Customization Modal */}
      <Modal open={!!customizeItem} onClose={() => setCustomizeItem(null)} title="Customize Your Order" size="md">
        {customizeItem && (
          <div>
            <div className="flex gap-4 mb-5">
              <img src={customizeItem.image} alt={customizeItem.name} className="w-24 h-24 rounded-2xl object-cover" />
              <div>
                <h4 className="font-bold font-heading text-ink">{customizeItem.name}</h4>
                <p className="text-sm text-ink-light mt-1">{customizeItem.description}</p>
                <p className="font-bold text-primary mt-2">${customizeItem.price.toFixed(2)}</p>
              </div>
            </div>
            <div className="space-y-4">
              <div>
                <p className="text-sm font-bold text-ink mb-2">Spice Level</p>
                <div className="flex gap-2">
                  {['Mild', 'Medium', 'Hot'].map((s, i) => (
                    <button key={s} className={`flex-1 py-2.5 rounded-xl text-sm font-semibold border-2 transition-all ${i === 1 ? 'border-primary bg-primary-50 text-primary' : 'border-cream-300 text-ink-light hover:border-primary'}`}>{s}</button>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-sm font-bold text-ink mb-2">Add Extras</p>
                <div className="space-y-2">
                  {['Extra Cheese (+$2)', 'Extra Sauce (+$1)', 'Gluten-Free (+$3)'].map(e => (
                    <label key={e} className="flex items-center gap-3 p-3 rounded-xl bg-cream-100 cursor-pointer hover:bg-cream-200 transition-colors">
                      <input type="checkbox" className="w-4 h-4 accent-primary" />
                      <span className="text-sm font-medium text-ink">{e}</span>
                    </label>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-sm font-bold text-ink mb-2">Special Instructions</p>
                <textarea placeholder="e.g. no onions, extra crispy..." className="w-full bg-cream-100 rounded-xl p-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 resize-none" rows={2} />
              </div>
            </div>
            <div className="flex items-center justify-between mt-6 pt-5 border-t border-cream-200">
              <div className="flex items-center gap-2 bg-cream-100 rounded-xl p-1">
                <button onClick={() => setQty(Math.max(1, qty - 1))} className="w-8 h-8 rounded-lg bg-white shadow-soft flex items-center justify-center"><Minus className="w-4 h-4" /></button>
                <span className="w-8 text-center font-bold">{qty}</span>
                <button onClick={() => setQty(qty + 1)} className="w-8 h-8 rounded-lg bg-white shadow-soft flex items-center justify-center"><Plus className="w-4 h-4" /></button>
              </div>
              <Button onClick={confirmCustomize} className="flex-1 ml-4">
                Add to Cart • ${(customizeItem.price * qty).toFixed(2)}
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
