import { useState } from 'react';
import { ProfileCard } from '../components/shared/ProfileCard';
import { addresses } from '../data/mock';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { MapPin, Plus, CreditCard, Bell, Package, Heart, Pencil, Trash2 } from 'lucide-react';

type Tab = 'info' | 'addresses' | 'payments' | 'orders' | 'favorites' | 'notifications' | 'settings';

const tabs: { id: Tab; label: string }[] = [
  { id: 'info', label: 'Personal Info' },
  { id: 'addresses', label: 'Addresses' },
  { id: 'payments', label: 'Payment Methods' },
  { id: 'orders', label: 'Order History' },
  { id: 'favorites', label: 'Favorites' },
  { id: 'notifications', label: 'Notifications' },
  { id: 'settings', label: 'Settings' },
];

export function ProfilePage() {
  const [tab, setTab] = useState<Tab>('info');

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl lg:text-4xl font-bold font-heading text-ink mb-8">My Profile</h1>

      <div className="grid lg:grid-cols-[320px_1fr] gap-6">
        <div className="space-y-6">
          <ProfileCard />
        </div>

        <div>
          <div className="flex gap-2 overflow-x-auto no-scrollbar mb-6 pb-1">
            {tabs.map(t => (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`px-4 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap transition-all ${tab === t.id ? 'bg-primary text-white shadow-soft' : 'bg-white text-ink-light shadow-soft hover:text-ink'}`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-card">
            {tab === 'info' && (
              <div>
                <h2 className="font-bold font-heading text-xl text-ink mb-5">Personal Information</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  <Input label="First Name" defaultValue="Jamie" />
                  <Input label="Last Name" defaultValue="Doe" />
                  <Input label="Email" type="email" defaultValue="jamie.doe@email.com" />
                  <Input label="Phone" defaultValue="+1 (415) 555-0123" />
                  <Input label="Date of Birth" type="date" defaultValue="1995-06-15" />
                  <div>
                    <label className="block text-sm font-semibold text-ink mb-2">Gender</label>
                    <select className="w-full bg-white border-2 border-cream-300 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:border-primary">
                      <option>Prefer not to say</option>
                      <option>Male</option>
                      <option>Female</option>
                      <option>Non-binary</option>
                    </select>
                  </div>
                </div>
                <Button className="mt-6">Save Changes</Button>
              </div>
            )}

            {tab === 'addresses' && (
              <div>
                <div className="flex items-center justify-between mb-5">
                  <h2 className="font-bold font-heading text-xl text-ink">Saved Addresses</h2>
                  <Button size="sm" leftIcon={<Plus className="w-4 h-4" />}>Add New</Button>
                </div>
                <div className="space-y-3">
                  {addresses.map(addr => (
                    <div key={addr.id} className="p-4 rounded-2xl border-2 border-cream-200 flex items-start gap-3">
                      <div className="w-10 h-10 rounded-xl bg-primary-50 flex items-center justify-center flex-shrink-0">
                        <MapPin className="w-5 h-5 text-primary" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-ink text-sm">{addr.label}</span>
                          {addr.isDefault && <span className="text-[10px] font-bold text-primary bg-primary-50 px-2 py-0.5 rounded-full">DEFAULT</span>}
                        </div>
                        <p className="text-sm text-ink-light mt-1">{addr.line}, {addr.city} - {addr.pincode}</p>
                      </div>
                      <div className="flex gap-1">
                        <button className="w-8 h-8 rounded-lg bg-cream-100 flex items-center justify-center text-ink-light hover:text-primary"><Pencil className="w-3.5 h-3.5" /></button>
                        <button className="w-8 h-8 rounded-lg bg-cream-100 flex items-center justify-center text-ink-light hover:text-error"><Trash2 className="w-3.5 h-3.5" /></button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {tab === 'payments' && (
              <div>
                <div className="flex items-center justify-between mb-5">
                  <h2 className="font-bold font-heading text-xl text-ink">Payment Methods</h2>
                  <Button size="sm" leftIcon={<Plus className="w-4 h-4" />}>Add Card</Button>
                </div>
                <div className="space-y-3">
                  {[
                    { type: 'Visa', last4: '4242', expiry: '08/27', default: true },
                    { type: 'Mastercard', last4: '8888', expiry: '11/26', default: false },
                  ].map(card => (
                    <div key={card.last4} className="p-5 rounded-2xl bg-gradient-to-r from-ink to-ink/80 text-white flex items-center gap-4">
                      <CreditCard className="w-8 h-8" />
                      <div className="flex-1">
                        <p className="font-bold">•••• •••• •••• {card.last4}</p>
                        <p className="text-sm text-white/60">{card.type} • Expires {card.expiry}</p>
                      </div>
                      {card.default && <span className="text-xs font-bold bg-white/15 px-2 py-1 rounded-full">DEFAULT</span>}
                    </div>
                  ))}
                  <div className="p-4 rounded-2xl border-2 border-dashed border-cream-300 text-center text-ink-light text-sm font-semibold">
                    + Add Apple Pay / Google Pay
                  </div>
                </div>
              </div>
            )}

            {tab === 'orders' && (
              <div>
                <h2 className="font-bold font-heading text-xl text-ink mb-5">Order History</h2>
                <div className="space-y-3">
                  {[
                    { id: 'FK-4821', restaurant: 'Bella Tavola', date: 'Today, 7:02 PM', total: '$73.44', status: 'On the way' },
                    { id: 'FK-4799', restaurant: 'Sakura House', date: 'Yesterday, 1:15 PM', total: '$42.20', status: 'Delivered' },
                    { id: 'FK-4755', restaurant: 'Spice Route', date: '3 days ago', total: '$28.99', status: 'Delivered' },
                    { id: 'FK-4701', restaurant: 'The Burger Atelier', date: '1 week ago', total: '$19.50', status: 'Delivered' },
                  ].map(order => (
                    <div key={order.id} className="p-4 rounded-2xl border-2 border-cream-200 flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-primary-50 flex items-center justify-center"><Package className="w-5 h-5 text-primary" /></div>
                      <div className="flex-1">
                        <p className="font-bold text-ink text-sm">{order.restaurant}</p>
                        <p className="text-xs text-ink-light">{order.id} • {order.date}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-ink text-sm">{order.total}</p>
                        <span className={`text-xs font-bold ${order.status === 'Delivered' ? 'text-success' : 'text-primary'}`}>{order.status}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {tab === 'favorites' && (
              <div>
                <h2 className="font-bold font-heading text-xl text-ink mb-5">Your Favorites</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  {['Margherita Classic', 'Truffle Mushroom', 'Tiramisu', 'Spicy Arrabbiata'].map(f => (
                    <div key={f} className="p-4 rounded-2xl border-2 border-cream-200 flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-error/10 flex items-center justify-center"><Heart className="w-5 h-5 text-error fill-error" /></div>
                      <span className="font-semibold text-ink text-sm flex-1">{f}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {tab === 'notifications' && (
              <div>
                <h2 className="font-bold font-heading text-xl text-ink mb-5">Notification Preferences</h2>
                <div className="space-y-3">
                  {[
                    { label: 'Order updates', desc: 'Get notified about your order status', on: true },
                    { label: 'Promotions & offers', desc: 'Receive deals and exclusive offers', on: true },
                    { label: 'New restaurants', desc: 'Be the first to know about new spots', on: false },
                    { label: 'Newsletter', desc: 'Weekly digest of food trends', on: false },
                  ].map(n => (
                    <div key={n.label} className="flex items-center justify-between p-4 rounded-2xl bg-cream-100">
                      <div className="flex items-center gap-3">
                        <Bell className="w-5 h-5 text-primary" />
                        <div>
                          <p className="font-bold text-ink text-sm">{n.label}</p>
                          <p className="text-xs text-ink-light">{n.desc}</p>
                        </div>
                      </div>
                      <button className={`w-12 h-7 rounded-full transition-colors relative ${n.on ? 'bg-primary' : 'bg-cream-300'}`}>
                        <span className={`absolute top-1 w-5 h-5 rounded-full bg-white transition-all ${n.on ? 'left-6' : 'left-1'}`} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {tab === 'settings' && (
              <div>
                <h2 className="font-bold font-heading text-xl text-ink mb-5">Settings</h2>
                <div className="space-y-3">
                  {['Language', 'Currency', 'Privacy & Data', 'Change Password', 'Delete Account'].map((s, i) => (
                    <button key={s} className={`w-full text-left p-4 rounded-2xl flex items-center justify-between transition-colors ${i === 4 ? 'bg-error/5 hover:bg-error/10' : 'bg-cream-100 hover:bg-cream-200'}`}>
                      <span className={`font-semibold text-sm ${i === 4 ? 'text-error' : 'text-ink'}`}>{s}</span>
                      <span className="text-ink-light">›</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
