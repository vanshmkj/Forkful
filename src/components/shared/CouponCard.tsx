import { Ticket, Copy, Check } from 'lucide-react';
import type { Offer } from '../../types';
import { useState } from 'react';
import { useToast } from '../../toast';

export function CouponCard({ offer }: { offer: Offer }) {
  const [copied, setCopied] = useState(false);
  const { show } = useToast();

  const copy = () => {
    navigator.clipboard?.writeText(offer.code).catch(() => {});
    setCopied(true);
    show(`Code "${offer.code}" copied!`, 'success');
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative bg-white rounded-3xl overflow-hidden shadow-card hover:shadow-lift transition-all duration-300 group">
      <div className="flex items-stretch">
        <div className="flex-1 p-5">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-9 h-9 rounded-xl bg-primary-50 flex items-center justify-center">
              <Ticket className="w-4 h-4 text-primary" />
            </div>
            <span className="text-xs font-bold text-primary uppercase tracking-wider">{offer.type}</span>
          </div>
          <h4 className="font-bold font-heading text-ink mb-1">{offer.title}</h4>
          <p className="text-xs text-ink-light mb-3 line-clamp-2">{offer.description}</p>
          <div className="flex items-center gap-2">
            <code className="text-sm font-bold text-primary bg-primary-50 px-3 py-1.5 rounded-lg">{offer.code}</code>
            <button
              onClick={copy}
              className="w-8 h-8 rounded-lg bg-cream-100 hover:bg-primary-50 flex items-center justify-center transition-colors"
              aria-label="Copy code"
            >
              {copied ? <Check className="w-4 h-4 text-success" /> : <Copy className="w-4 h-4 text-ink-light" />}
            </button>
          </div>
        </div>
        <div className="w-24 bg-primary-gradient flex flex-col items-center justify-center text-white p-3 relative">
          <div className="absolute -left-2 top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-cream-100" />
          <span className="text-2xl font-bold font-heading">{offer.discount.replace('% OFF', '%').replace('Free Delivery', 'FREE').replace('BOGO', 'B1G1')}</span>
          <span className="text-[10px] uppercase tracking-wider mt-1">OFF</span>
        </div>
      </div>
    </div>
  );
}
