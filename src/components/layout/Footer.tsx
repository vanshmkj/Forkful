import { Link } from '../../router';
import { Instagram, Twitter, Facebook, Linkedin, Apple, Smartphone } from 'lucide-react';

const sections = [
  { title: 'Company', links: [{ label: 'About Us', to: '/about' }, { label: 'Careers', to: '/about' }, { label: 'Blog', to: '/about' }, { label: 'Press', to: '/about' }] },
  { title: 'Discover', links: [{ label: 'Restaurants', to: '/restaurants' }, { label: 'Offers', to: '/offers' }, { label: 'Search', to: '/search' }, { label: 'Help Center', to: '/help' }] },
  { title: 'Account', links: [{ label: 'Profile', to: '/profile' }, { label: 'Orders', to: '/track' }, { label: 'Cart', to: '/cart' }, { label: 'Sign In', to: '/login' }] },
];

export function Footer() {
  return (
    <footer className="bg-ink text-white mt-20">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2.5 mb-5">
              <div className="w-10 h-10 rounded-2xl bg-primary-gradient flex items-center justify-center">
                <span className="text-white font-bold text-lg font-heading">F</span>
              </div>
              <span className="text-xl font-bold font-heading">Forkful</span>
            </Link>
            <p className="text-white/60 text-sm leading-relaxed max-w-sm mb-6">
              Premium food delivery from the city's best restaurants. Fresh, fast, and always delicious — delivered to your door.
            </p>
            <div className="flex gap-3">
              {[Instagram, Twitter, Facebook, Linkedin].map((Icon, i) => (
                <a key={i} href="#/" className="w-10 h-10 rounded-xl bg-white/10 hover:bg-primary flex items-center justify-center transition-colors">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {sections.map(section => (
            <div key={section.title}>
              <h4 className="font-bold font-heading mb-4">{section.title}</h4>
              <ul className="space-y-3">
                {section.links.map(link => (
                  <li key={link.label}>
                    <Link to={link.to} className="text-sm text-white/60 hover:text-primary transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-sm text-white/50">© 2026 Forkful. All rights reserved.</p>
          <div className="flex gap-3">
            <a href="#/" className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-white/10 hover:bg-white/15 transition-colors">
              <Apple className="w-5 h-5" />
              <div className="text-left">
                <p className="text-[10px] text-white/50">Download on</p>
                <p className="text-sm font-semibold">App Store</p>
              </div>
            </a>
            <a href="#/" className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-white/10 hover:bg-white/15 transition-colors">
              <Smartphone className="w-5 h-5" />
              <div className="text-left">
                <p className="text-[10px] text-white/50">Get it on</p>
                <p className="text-sm font-semibold">Google Play</p>
              </div>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
