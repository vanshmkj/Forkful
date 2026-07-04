import { Link } from '../../router';
import { Package, Heart, MapPin, CreditCard, Bell, Settings, ChevronRight } from 'lucide-react';

const items = [
  { icon: Package, label: 'Order History', to: '/track', color: 'bg-primary-50 text-primary' },
  { icon: Heart, label: 'Favorites', to: '/profile', color: 'bg-error/10 text-error' },
  { icon: MapPin, label: 'Saved Addresses', to: '/profile', color: 'bg-success/10 text-success' },
  { icon: CreditCard, label: 'Payment Methods', to: '/profile', color: 'bg-accent-100 text-accent-600' },
  { icon: Bell, label: 'Notifications', to: '/profile', color: 'bg-primary-50 text-primary' },
  { icon: Settings, label: 'Settings', to: '/profile', color: 'bg-cream-200 text-ink-light' },
];

export function ProfileCard() {
  return (
    <div className="bg-white rounded-3xl p-6 shadow-card">
      <div className="flex items-center gap-4 mb-6 pb-6 border-b border-cream-200">
        <div className="w-16 h-16 rounded-2xl bg-primary-gradient flex items-center justify-center text-white font-bold text-xl font-heading">
          JD
        </div>
        <div>
          <h3 className="font-bold font-heading text-ink">Jamie Doe</h3>
          <p className="text-sm text-ink-light">jamie.doe@email.com</p>
          <span className="inline-block mt-1 text-xs font-bold text-accent-600 bg-accent-50 px-2 py-0.5 rounded-full">Gold Member</span>
        </div>
      </div>
      <div className="space-y-1">
        {items.map(item => (
          <Link
            key={item.label}
            to={item.to}
            className="flex items-center gap-3 p-3 rounded-2xl hover:bg-cream-100 transition-colors group"
          >
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${item.color}`}>
              <item.icon className="w-5 h-5" />
            </div>
            <span className="flex-1 font-semibold text-sm text-ink">{item.label}</span>
            <ChevronRight className="w-4 h-4 text-ink-light group-hover:text-primary transition-colors" />
          </Link>
        ))}
      </div>
    </div>
  );
}
