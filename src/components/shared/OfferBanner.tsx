import { Gift, Truck, Sparkles, Utensils, Salad, Moon, type LucideIcon } from 'lucide-react';
import type { Offer } from '../../types';
import { useToast } from '../../toast';

const iconMap: Record<string, LucideIcon> = {
  gift: Gift, truck: Truck, sparkles: Sparkles, utensils: Utensils, salad: Salad, moon: Moon,
};

interface OfferBannerProps {
  offer: Offer;
  variant?: 'banner' | 'card';
}

export function OfferBanner({ offer, variant = 'card' }: OfferBannerProps) {
  const { show } = useToast();
  const Icon = iconMap[offer.icon] || Gift;

  const copyCode = () => {
    navigator.clipboard?.writeText(offer.code).catch(() => {});
    show(`Code "${offer.code}" copied!`, 'success');
  };

  if (variant === 'banner') {
    return (
      <div className={`relative overflow-hidden rounded-3xl bg-gradient-to-r ${offer.color} p-8 lg:p-10 text-white shadow-lift`}>
        <div className="absolute -right-8 -top-8 w-48 h-48 rounded-full bg-white/10" />
        <div className="absolute -right-4 -bottom-12 w-40 h-40 rounded-full bg-white/10" />
        <div className="relative z-10 max-w-lg">
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-3 py-1.5 rounded-full text-xs font-bold mb-4">
            <Icon className="w-3.5 h-3.5" />
            {offer.type.toUpperCase()}
          </div>
          <h3 className="text-2xl lg:text-3xl font-bold font-heading mb-2">{offer.title}</h3>
          <p className="text-white/80 text-sm mb-5">{offer.description}</p>
          <button
            onClick={copyCode}
            className="inline-flex items-center gap-2 bg-white text-ink font-bold px-5 py-2.5 rounded-xl text-sm hover:scale-105 transition-transform"
          >
            Code: {offer.code}
            <span className="text-primary">Copy</span>
          </button>
        </div>
        <div className="absolute right-8 top-1/2 -translate-y-1/2 hidden lg:block">
          <div className="w-28 h-28 rounded-full bg-white/15 backdrop-blur-sm flex items-center justify-center">
            <Icon className="w-14 h-14 text-white" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="group bg-white rounded-3xl overflow-hidden shadow-card hover:shadow-lift transition-all duration-500 hover:-translate-y-1">
      <div className={`relative h-32 bg-gradient-to-br ${offer.color} p-5 flex items-center justify-between overflow-hidden`}>
        <div className="absolute -right-6 -top-6 w-24 h-24 rounded-full bg-white/10" />
        <div className="relative z-10">
          <span className="text-white/80 text-xs font-bold uppercase tracking-wider">{offer.type}</span>
          <p className="text-white text-2xl font-bold font-heading mt-1">{offer.discount}</p>
        </div>
        <div className="relative z-10 w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
          <Icon className="w-7 h-7 text-white" />
        </div>
      </div>
      <div className="p-5">
        <h4 className="font-bold font-heading text-ink mb-1">{offer.title}</h4>
        <p className="text-sm text-ink-light line-clamp-2 mb-4">{offer.description}</p>
        <div className="flex items-center justify-between gap-2">
          <button
            onClick={copyCode}
            className="flex-1 border-2 border-dashed border-primary/40 rounded-xl px-3 py-2 text-sm font-bold text-primary hover:bg-primary-50 transition-colors"
          >
            {offer.code}
          </button>
          <span className="text-xs text-ink-light whitespace-nowrap">Min ${offer.minOrder}</span>
        </div>
      </div>
    </div>
  );
}
