import { orderSteps } from '../data/mock';
import { OrderTracker } from '../components/shared/OrderTracker';
import { Button } from '../components/ui/Button';
import { Phone, MessageSquare, MapPin, Star, Navigation, Bike } from 'lucide-react';

export function OrderTrackingPage() {
  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl lg:text-4xl font-bold font-heading text-ink mb-2">Track Your Order</h1>
        <p className="text-ink-light">Order #FK-4821 • Placed at 7:02 PM</p>
      </div>

      <div className="grid lg:grid-cols-[1fr_380px] gap-6">
        <div className="space-y-6">
          {/* Map placeholder */}
          <div className="relative h-80 lg:h-96 rounded-3xl overflow-hidden shadow-card bg-gradient-to-br from-cream-200 to-cream-300">
            {/* Stylized map */}
            <div className="absolute inset-0 opacity-50">
              <svg className="w-full h-full" viewBox="0 0 400 300" preserveAspectRatio="none">
                <path d="M0,80 Q100,60 200,100 T400,80" stroke="#FFC4AD" strokeWidth="3" fill="none" />
                <path d="M0,150 Q150,130 250,170 T400,150" stroke="#FFC4AD" strokeWidth="3" fill="none" />
                <path d="M50,0 L50,300 M150,0 L150,300 M250,0 L250,300 M350,0 L350,300" stroke="#FFE4D2" strokeWidth="2" />
                <path d="M0,50 L400,50 M0,120 L400,120 M0,200 L400,200 M0,250 L400,250" stroke="#FFE4D2" strokeWidth="2" />
              </svg>
            </div>
            {/* Route line */}
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 300" preserveAspectRatio="none">
              <path d="M60,240 Q150,180 200,150 T340,60" stroke="#FF6B35" strokeWidth="4" fill="none" strokeDasharray="8 4" className="animate-pulse-soft" />
            </svg>
            {/* Restaurant marker */}
            <div className="absolute top-[20%] right-[15%] flex flex-col items-center">
              <div className="w-10 h-10 rounded-full bg-white shadow-glass flex items-center justify-center">
                <MapPin className="w-5 h-5 text-primary" />
              </div>
              <span className="text-xs font-bold text-ink bg-white/80 px-2 py-0.5 rounded-full mt-1">Restaurant</span>
            </div>
            {/* Delivery partner marker */}
            <div className="absolute top-[50%] left-[50%] flex flex-col items-center animate-bounce-soft">
              <div className="w-12 h-12 rounded-full bg-primary-gradient shadow-lift flex items-center justify-center">
                <Bike className="w-6 h-6 text-white" />
              </div>
              <span className="text-xs font-bold text-white bg-primary px-2 py-0.5 rounded-full mt-1">On the way</span>
            </div>
            {/* Home marker */}
            <div className="absolute bottom-[15%] left-[15%] flex flex-col items-center">
              <div className="w-10 h-10 rounded-full bg-white shadow-glass flex items-center justify-center">
                <Navigation className="w-5 h-5 text-success" />
              </div>
              <span className="text-xs font-bold text-ink bg-white/80 px-2 py-0.5 rounded-full mt-1">Your home</span>
            </div>
            {/* ETA badge */}
            <div className="absolute top-4 left-4 glass rounded-2xl px-4 py-3 shadow-glass">
              <p className="text-xs text-ink-light">Estimated Arrival</p>
              <p className="text-xl font-bold font-heading text-primary">12 min</p>
            </div>
          </div>

          {/* Delivery partner card */}
          <div className="bg-white rounded-3xl p-6 shadow-card">
            <h3 className="font-bold font-heading text-lg text-ink mb-4">Your Delivery Partner</h3>
            <div className="flex items-center gap-4">
              <div className="relative">
                <img src="https://images.pexels.com/photos/1681010/pexels-1681010.jpeg?auto=compress&cs=tinysrgb&w=200" alt="Delivery partner" className="w-16 h-16 rounded-2xl object-cover" />
                <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-success flex items-center justify-center border-2 border-white">
                  <span className="w-2 h-2 rounded-full bg-white" />
                </div>
              </div>
              <div className="flex-1">
                <h4 className="font-bold font-heading text-ink">Michael R.</h4>
                <div className="flex items-center gap-1 text-sm text-ink-light">
                  <Star className="w-3.5 h-3.5 text-accent-500 fill-accent-500" />
                  <span className="font-bold text-ink">4.9</span>
                  <span>• 1,240 deliveries</span>
                </div>
                <p className="text-xs text-ink-light mt-0.5">Riding a scooter • License plate 8FK-220</p>
              </div>
              <div className="flex gap-2">
                <button className="w-11 h-11 rounded-2xl bg-success/10 flex items-center justify-center text-success hover:bg-success hover:text-white transition-all" aria-label="Call">
                  <Phone className="w-5 h-5" />
                </button>
                <button className="w-11 h-11 rounded-2xl bg-primary-50 flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all" aria-label="Chat">
                  <MessageSquare className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          {/* Order items recap */}
          <div className="bg-white rounded-3xl p-6 shadow-card">
            <h3 className="font-bold font-heading text-lg text-ink mb-4">Order Summary</h3>
            <div className="space-y-3">
              {[
                { name: 'Margherita Classic', qty: 2, price: 12.99 },
                { name: 'Truffle Mushroom', qty: 1, price: 18.50 },
                { name: 'Tiramisu', qty: 2, price: 7.99 },
              ].map(item => (
                <div key={item.name} className="flex items-center justify-between text-sm">
                  <span className="text-ink-light">{item.qty}× {item.name}</span>
                  <span className="font-semibold text-ink">${(item.qty * item.price).toFixed(2)}</span>
                </div>
              ))}
            </div>
            <div className="flex justify-between pt-3 mt-3 border-t border-cream-200">
              <span className="font-bold text-ink">Total Paid</span>
              <span className="font-bold text-primary">$73.44</span>
            </div>
          </div>
        </div>

        <div>
          <OrderTracker steps={orderSteps} />
          <div className="mt-4 bg-primary-50 rounded-3xl p-5 text-center">
            <p className="text-sm text-ink mb-3">Having an issue with your order?</p>
            <Button variant="outline" size="sm" fullWidth>Get Help</Button>
          </div>
        </div>
      </div>
    </div>
  );
}
