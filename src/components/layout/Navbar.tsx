import { useState, useEffect } from 'react';
import { Link, useRouter } from '../../router';
import { useCart } from '../../cart';
import { Menu, X, ShoppingBag, MapPin, ChevronDown, User } from 'lucide-react';

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Restaurants', to: '/restaurants' },
  { label: 'Offers', to: '/offers' },
  { label: 'About', to: '/about' },
  { label: 'Help', to: '/help' },
];

export function Navbar() {
  const { path } = useRouter();
  const { count } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setMobileOpen(false); }, [path]);

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? 'glass shadow-soft' : 'bg-transparent'}`}>
      <nav className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-10 h-10 rounded-2xl bg-primary-gradient flex items-center justify-center shadow-soft group-hover:scale-110 transition-transform">
              <span className="text-white font-bold text-lg font-heading">F</span>
            </div>
            <span className="text-xl font-bold font-heading text-ink">Forkful</span>
          </Link>

          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map(link => (
              <Link
                key={link.to}
                to={link.to}
                className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${path === link.to ? 'text-primary bg-primary-50' : 'text-ink hover:text-primary hover:bg-cream-100'}`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-3">
            <button className="flex items-center gap-1.5 text-sm font-medium text-ink-light hover:text-primary transition-colors">
              <MapPin className="w-4 h-4" />
              <span>San Francisco</span>
              <ChevronDown className="w-4 h-4" />
            </button>
            <Link to="/cart" className="relative w-11 h-11 rounded-2xl bg-cream-100 hover:bg-cream-200 flex items-center justify-center transition-colors group">
              <ShoppingBag className="w-5 h-5 text-ink group-hover:text-primary transition-colors" />
              {count > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-primary text-white text-xs font-bold flex items-center justify-center animate-fade-in-scale">
                  {count}
                </span>
              )}
            </Link>
            <Link to="/login" className="w-11 h-11 rounded-2xl bg-primary-gradient flex items-center justify-center shadow-soft hover:shadow-lift transition-all">
              <User className="w-5 h-5 text-white" />
            </Link>
          </div>

          <div className="flex lg:hidden items-center gap-2">
            <Link to="/cart" className="relative w-10 h-10 rounded-xl bg-cream-100 flex items-center justify-center">
              <ShoppingBag className="w-5 h-5 text-ink" />
              {count > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-primary text-white text-xs font-bold flex items-center justify-center">
                  {count}
                </span>
              )}
            </Link>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="w-10 h-10 rounded-xl bg-cream-100 flex items-center justify-center"
              aria-label="Menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="lg:hidden pb-4 animate-slide-up">
            <div className="glass rounded-3xl p-4 flex flex-col gap-1">
              {navLinks.map(link => (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`px-4 py-3 rounded-2xl text-sm font-semibold transition-all ${path === link.to ? 'text-primary bg-primary-50' : 'text-ink hover:bg-cream-100'}`}
                >
                  {link.label}
                </Link>
              ))}
              <Link to="/login" className="px-4 py-3 rounded-2xl text-sm font-semibold text-ink hover:bg-cream-100 flex items-center gap-2">
                <User className="w-4 h-4" /> Sign In
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
