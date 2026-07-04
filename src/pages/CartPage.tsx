import { useState } from 'react';
import { useCart } from '../cart';
import { Link } from '../router';
import { CartItem } from '../components/shared/CartItem';
import { CheckoutSummary } from '../components/shared/CheckoutSummary';
import { EmptyState } from '../components/ui/EmptyState';
import { Button } from '../components/ui/Button';
import { ShoppingBag, ArrowRight, Tag } from 'lucide-react';

export function CartPage() {
  const { items, subtotal, clear } = useCart();
  const [promo, setPromo] = useState<string | undefined>();

  if (items.length === 0) {
    return (
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl lg:text-4xl font-bold font-heading text-ink mb-8">Your Cart</h1>
        <div className="bg-white rounded-3xl shadow-card">
          <EmptyState
            icon={<ShoppingBag className="w-10 h-10" />}
            title="Your cart is empty"
            description="Looks like you haven't added anything yet. Explore our delicious restaurants and treats!"
            action={<Link to="/restaurants"><Button rightIcon={<ArrowRight className="w-4 h-4" />}>Browse Restaurants</Button></Link>}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl lg:text-4xl font-bold font-heading text-ink">Your Cart</h1>
        <button onClick={clear} className="text-sm font-semibold text-ink-light hover:text-error transition-colors">Clear cart</button>
      </div>

      <div className="grid lg:grid-cols-[1fr_380px] gap-6">
        <div className="space-y-4">
          {items.map(item => <CartItem key={item.id} item={item} />)}

          {/* Suggested offers */}
          <div className="bg-gradient-to-r from-primary-50 to-accent-50 rounded-2xl p-5 border border-primary/10">
            <h3 className="font-bold font-heading text-ink mb-3 flex items-center gap-2"><Tag className="w-4 h-4 text-primary" /> Available Offers</h3>
            <div className="space-y-2">
              <div className="flex items-center justify-between bg-white rounded-xl p-3">
                <div>
                  <p className="text-sm font-bold text-ink">WELCOME50 — 50% off</p>
                  <p className="text-xs text-ink-light">On orders above $15</p>
                </div>
                <button onClick={() => setPromo('WELCOME50')} className="text-sm font-bold text-primary hover:underline">Apply</button>
              </div>
              <div className="flex items-center justify-between bg-white rounded-xl p-3">
                <div>
                  <p className="text-sm font-bold text-ink">FREEDEL — Free delivery</p>
                  <p className="text-xs text-ink-light">On orders above $10</p>
                </div>
                <button className="text-sm font-bold text-primary hover:underline">Apply</button>
              </div>
            </div>
          </div>
        </div>

        <div>
          <CheckoutSummary subtotal={subtotal} appliedPromo={promo} onApplyPromo={setPromo} />
          <Link to="/checkout" className="block mt-4">
            <Button fullWidth size="lg" rightIcon={<ArrowRight className="w-5 h-5" />}>Proceed to Checkout</Button>
          </Link>
          <Link to="/restaurants" className="block mt-3 text-center text-sm font-semibold text-ink-light hover:text-primary transition-colors">
            Continue shopping
          </Link>
        </div>
      </div>
    </div>
  );
}
