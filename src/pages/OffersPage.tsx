import { offers } from '../data/mock';
import { OfferBanner } from '../components/shared/OfferBanner';
import { CouponCard } from '../components/shared/CouponCard';
import { SectionHeading } from '../components/shared/SectionHeading';
import { useReveal } from '../hooks/useReveal';
import { Gift, Sparkles, PartyPopper, UtensilsCrossed } from 'lucide-react';

function Reveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const { ref, visible } = useReveal();
  return <div ref={ref} className={`reveal ${visible ? 'is-visible' : ''}`} style={{ transitionDelay: `${delay}ms` }}>{children}</div>;
}

const categories = [
  { icon: Sparkles, label: 'All Offers', count: offers.length, active: true },
  { icon: Gift, label: 'Promo Codes', count: offers.filter(o => o.type === 'promo').length },
  { icon: PartyPopper, label: 'Festival', count: offers.filter(o => o.type === 'festival').length },
  { icon: UtensilsCrossed, label: 'Combo Meals', count: offers.filter(o => o.type === 'combo').length },
];

export function OffersPage() {
  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-2 bg-primary-50 px-4 py-2 rounded-full text-sm font-bold text-primary mb-4">
          <Gift className="w-4 h-4" /> Exclusive Deals
        </div>
        <h1 className="text-3xl lg:text-4xl font-bold font-heading text-ink mb-3">Save More With Forkful Offers</h1>
        <p className="text-ink-light max-w-xl mx-auto">Handpicked deals, promo codes, and festival specials to make every order sweeter.</p>
      </div>

      <div className="flex flex-wrap justify-center gap-2 mb-10">
        {categories.map(cat => (
          <button
            key={cat.label}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-2xl text-sm font-semibold transition-all ${cat.active ? 'bg-primary-gradient text-white shadow-soft' : 'bg-white text-ink shadow-soft hover:shadow-card'}`}
          >
            <cat.icon className="w-4 h-4" />
            {cat.label}
            <span className={`text-xs px-1.5 py-0.5 rounded-full ${cat.active ? 'bg-white/20' : 'bg-cream-100'}`}>{cat.count}</span>
          </button>
        ))}
      </div>

      <section className="mb-12">
        <SectionHeading title="Featured Offers" subtitle="Limited time deals you don't want to miss" />
        <div className="grid lg:grid-cols-2 gap-6">
          <Reveal><OfferBanner offer={offers[0]} variant="banner" /></Reveal>
          <Reveal delay={100}><OfferBanner offer={offers[2]} variant="banner" /></Reveal>
        </div>
      </section>

      <section className="mb-12">
        <SectionHeading title="All Coupons" subtitle="Copy and paste at checkout" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {offers.map((o, i) => (
            <Reveal key={o.id} delay={i * 60}><CouponCard offer={o} /></Reveal>
          ))}
        </div>
      </section>

      <section>
        <SectionHeading title="Combo Meals" subtitle="More food, less money" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {offers.filter(o => o.type === 'combo' || o.type === 'festival').map((o, i) => (
            <Reveal key={o.id} delay={i * 80}><OfferBanner offer={o} /></Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
