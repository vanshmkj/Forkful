import { useState } from 'react';
import { useCart } from '../cart';
import { Link, useRouter } from '../router';
import { addresses } from '../data/mock';
import { CheckoutSummary } from '../components/shared/CheckoutSummary';
import { Button } from '../components/ui/Button';
import { useToast } from '../toast';
import { Plus, CreditCard, Wallet, Banknote, ChevronLeft, Check, MessageSquare } from 'lucide-react';

export function CheckoutPage() {
  const { items, subtotal, clear } = useCart();
  const { navigate } = useRouter();
  const { show } = useToast();
  const [selectedAddr, setSelectedAddr] = useState(addresses[0].id);
  const [payment, setPayment] = useState('card');
  const [instructions, setInstructions] = useState('');
  const [promo, setPromo] = useState<string | undefined>();

  if (items.length === 0) {
    return (
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-3xl shadow-card p-12 text-center">
          <p className="text-ink-light mb-4">Your cart is empty.</p>
          <Link to="/restaurants"><Button>Browse Restaurants</Button></Link>
        </div>
      </div>
    );
  }

  const placeOrder = () => {
    clear();
    show('Order placed successfully!', 'success');
    navigate('/track');
  };

  const payments = [
    { id: 'card', label: 'Credit / Debit Card', icon: CreditCard, desc: 'Visa, Mastercard, Amex' },
    { id: 'wallet', label: 'Digital Wallet', icon: Wallet, desc: 'Apple Pay, Google Pay' },
    { id: 'cod', label: 'Cash on Delivery', icon: Banknote, desc: 'Pay when you receive' },
  ];

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link to="/cart" className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-light hover:text-primary mb-4">
        <ChevronLeft className="w-4 h-4" /> Back to cart
      </Link>
      <h1 className="text-3xl lg:text-4xl font-bold font-heading text-ink mb-8">Checkout</h1>

      <div className="grid lg:grid-cols-[1fr_380px] gap-6">
        <div className="space-y-6">
          {/* Address */}
          <section className="bg-white rounded-3xl p-6 shadow-card">
            <h2 className="font-bold font-heading text-lg text-ink mb-4">Delivery Address</h2>
            <div className="space-y-3">
              {addresses.map(addr => (
                <button
                  key={addr.id}
                  onClick={() => setSelectedAddr(addr.id)}
                  className={`w-full text-left p-4 rounded-2xl border-2 transition-all flex items-start gap-3 ${selectedAddr === addr.id ? 'border-primary bg-primary-50' : 'border-cream-200 hover:border-cream-300'}`}
                >
                  <div className={`w-5 h-5 rounded-full border-2 flex-shrink-0 mt-0.5 flex items-center justify-center ${selectedAddr === addr.id ? 'border-primary' : 'border-cream-300'}`}>
                    {selectedAddr === addr.id && <Check className="w-3 h-3 text-primary" />}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-ink text-sm">{addr.label}</span>
                      {addr.isDefault && <span className="text-[10px] font-bold text-primary bg-primary-50 px-2 py-0.5 rounded-full">DEFAULT</span>}
                    </div>
                    <p className="text-sm text-ink-light mt-1">{addr.line}, {addr.city} - {addr.pincode}</p>
                  </div>
                </button>
              ))}
              <button className="w-full p-4 rounded-2xl border-2 border-dashed border-cream-300 text-ink-light hover:border-primary hover:text-primary transition-colors flex items-center justify-center gap-2 text-sm font-semibold">
                <Plus className="w-4 h-4" /> Add New Address
              </button>
            </div>
          </section>

          {/* Delivery Instructions */}
          <section className="bg-white rounded-3xl p-6 shadow-card">
            <h2 className="font-bold font-heading text-lg text-ink mb-4 flex items-center gap-2"><MessageSquare className="w-5 h-5 text-primary" /> Delivery Instructions</h2>
            <div className="flex flex-wrap gap-2 mb-3">
              {['Leave at door', 'Contactless delivery', 'Ring the bell', 'Call on arrival'].map(tag => (
                <button key={tag} className="px-3 py-1.5 rounded-full bg-cream-100 text-sm font-medium text-ink hover:bg-primary-50 hover:text-primary transition-colors">
                  {tag}
                </button>
              ))}
            </div>
            <textarea
              value={instructions}
              onChange={e => setInstructions(e.target.value)}
              placeholder="Add any specific instructions for the delivery partner..."
              className="w-full bg-cream-100 rounded-xl p-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 resize-none"
              rows={3}
            />
          </section>

          {/* Payment */}
          <section className="bg-white rounded-3xl p-6 shadow-card">
            <h2 className="font-bold font-heading text-lg text-ink mb-4">Payment Method</h2>
            <div className="space-y-3">
              {payments.map(p => (
                <button
                  key={p.id}
                  onClick={() => setPayment(p.id)}
                  className={`w-full text-left p-4 rounded-2xl border-2 transition-all flex items-center gap-3 ${payment === p.id ? 'border-primary bg-primary-50' : 'border-cream-200 hover:border-cream-300'}`}
                >
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${payment === p.id ? 'bg-primary text-white' : 'bg-cream-100 text-ink-light'}`}>
                    <p.icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <p className="font-bold text-ink text-sm">{p.label}</p>
                    <p className="text-xs text-ink-light">{p.desc}</p>
                  </div>
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${payment === p.id ? 'border-primary' : 'border-cream-300'}`}>
                    {payment === p.id && <Check className="w-3 h-3 text-primary" />}
                  </div>
                </button>
              ))}
            </div>
          </section>
        </div>

        <div>
          <CheckoutSummary subtotal={subtotal} appliedPromo={promo} onApplyPromo={setPromo} />
          <Button fullWidth size="lg" className="mt-4" onClick={placeOrder}>
            Place Order • ${(subtotal * 0.5 + subtotal + 2.99 + subtotal * 0.08 - (promo ? subtotal * 0.5 : 0)).toFixed(2)}
          </Button>
          <p className="text-xs text-ink-light text-center mt-3">By placing your order, you agree to our Terms & Privacy Policy.</p>
        </div>
      </div>
    </div>
  );
}
