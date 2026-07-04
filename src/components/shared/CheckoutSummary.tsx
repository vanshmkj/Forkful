import { Tag, Bike, Receipt } from 'lucide-react';
import { useState } from 'react';
import { useToast } from '../../toast';

interface CheckoutSummaryProps {
  subtotal: number;
  deliveryFee?: number;
  showPromo?: boolean;
  appliedPromo?: string;
  onApplyPromo?: (code: string) => void;
}

export function CheckoutSummary({ subtotal, deliveryFee = 2.99, showPromo = true, appliedPromo, onApplyPromo }: CheckoutSummaryProps) {
  const [promo, setPromo] = useState(appliedPromo || '');
  const { show } = useToast();

  const tax = subtotal * 0.08;
  const discount = appliedPromo ? subtotal * 0.5 : 0;
  const total = subtotal + deliveryFee + tax - discount;

  const handleApply = () => {
    if (!promo.trim()) return;
    if (promo.toUpperCase() === 'WELCOME50') {
      onApplyPromo?.(promo);
      show('Promo applied — 50% off!', 'success');
    } else {
      show('Invalid promo code', 'error');
    }
  };

  return (
    <div className="bg-white rounded-3xl p-6 shadow-card sticky top-24">
      <h3 className="font-bold font-heading text-lg text-ink mb-5">Order Summary</h3>

      {showPromo && (
        <div className="mb-5">
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Tag className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-light" />
              <input
                type="text"
                value={promo}
                onChange={e => setPromo(e.target.value)}
                placeholder="Promo code"
                className="w-full bg-cream-100 rounded-xl pl-9 pr-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
              />
            </div>
            <button
              onClick={handleApply}
              className="px-4 py-2.5 rounded-xl bg-ink text-white text-sm font-semibold hover:bg-ink/90 transition-colors"
            >
              Apply
            </button>
          </div>
          {appliedPromo && (
            <p className="text-xs text-success font-medium mt-2 flex items-center gap-1">
              <Tag className="w-3 h-3" /> {appliedPromo} applied — 50% off
            </p>
          )}
        </div>
      )}

      <div className="space-y-3 py-4 border-t border-cream-200">
        <div className="flex justify-between text-sm">
          <span className="text-ink-light">Subtotal</span>
          <span className="font-semibold text-ink">${subtotal.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-ink-light flex items-center gap-1.5"><Bike className="w-4 h-4" /> Delivery Fee</span>
          <span className="font-semibold text-ink">{deliveryFee === 0 ? 'FREE' : `$${deliveryFee.toFixed(2)}`}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-ink-light flex items-center gap-1.5"><Receipt className="w-4 h-4" /> Taxes (8%)</span>
          <span className="font-semibold text-ink">${tax.toFixed(2)}</span>
        </div>
        {discount > 0 && (
          <div className="flex justify-between text-sm">
            <span className="text-success font-medium">Discount</span>
            <span className="font-semibold text-success">-${discount.toFixed(2)}</span>
          </div>
        )}
      </div>

      <div className="flex justify-between items-center pt-4 border-t border-cream-200">
        <span className="font-bold font-heading text-ink">Total</span>
        <span className="font-bold font-heading text-2xl text-primary">${total.toFixed(2)}</span>
      </div>
    </div>
  );
}
