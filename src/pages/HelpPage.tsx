import { useState } from 'react';
import { faqs, supportCategories } from '../data/mock';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { useToast } from '../toast';
import { Search, MessageCircle, Mail, Phone, ChevronDown, Package, CreditCard, Shield, Tag, Store, Monitor, Send, HelpCircle } from 'lucide-react';

const icons = { package: Package, 'credit-card': CreditCard, shield: Shield, tag: Tag, store: Store, monitor: Monitor };

export function HelpPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const { show } = useToast();

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Hero */}
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 bg-primary-50 px-4 py-2 rounded-full text-sm font-bold text-primary mb-4">
          <HelpCircle className="w-4 h-4" /> Help Center
        </div>
        <h1 className="text-3xl lg:text-4xl font-bold font-heading text-ink mb-3">How can we help you?</h1>
        <p className="text-ink-light max-w-xl mx-auto mb-6">Search our knowledge base or browse common topics below. We're here 24/7.</p>
        <div className="max-w-xl mx-auto">
          <Input leftIcon={<Search className="w-5 h-5" />} placeholder="Search for help..." />
        </div>
      </div>

      {/* Support categories */}
      <section className="mb-12">
        <h2 className="text-xl font-bold font-heading text-ink mb-5">Browse by Category</h2>
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
          {supportCategories.map(cat => {
            const Icon = icons[cat.icon as keyof typeof icons] || Package;
            return (
              <button key={cat.id} className="group bg-white rounded-3xl p-5 shadow-card hover:shadow-lift transition-all text-left hover:-translate-y-1">
                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${cat.color} flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-bold font-heading text-ink">{cat.title}</h3>
                <p className="text-sm text-ink-light mt-1">{cat.count} articles</p>
              </button>
            );
          })}
        </div>
      </section>

      <div className="grid lg:grid-cols-[1fr_380px] gap-6">
        {/* FAQ */}
        <section className="bg-white rounded-3xl p-6 shadow-card">
          <h2 className="text-xl font-bold font-heading text-ink mb-5">Frequently Asked Questions</h2>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <div key={i} className="border-2 border-cream-200 rounded-2xl overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full text-left p-4 flex items-center justify-between gap-4 hover:bg-cream-100 transition-colors"
                >
                  <span className="font-bold text-ink text-sm">{faq.q}</span>
                  <ChevronDown className={`w-5 h-5 text-ink-light flex-shrink-0 transition-transform ${openFaq === i ? 'rotate-180' : ''}`} />
                </button>
                {openFaq === i && (
                  <div className="px-4 pb-4 text-sm text-ink-light leading-relaxed animate-fade-in">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        <div className="space-y-6">
          {/* Live chat card */}
          <div className="bg-gradient-to-br from-primary to-accent rounded-3xl p-6 text-white shadow-lift relative overflow-hidden">
            <div className="absolute -right-8 -top-8 w-32 h-32 rounded-full bg-white/10" />
            <div className="relative">
              <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center mb-4">
                <MessageCircle className="w-6 h-6" />
              </div>
              <h3 className="font-bold font-heading text-lg mb-1">Chat with us</h3>
              <p className="text-sm text-white/80 mb-4">Average response time: 2 minutes</p>
              <Button variant="dark" size="sm" fullWidth onClick={() => show('Live chat is starting...', 'info')}>Start Live Chat</Button>
            </div>
          </div>

          {/* Contact options */}
          <div className="bg-white rounded-3xl p-6 shadow-card">
            <h3 className="font-bold font-heading text-lg text-ink mb-4">Other Ways to Reach Us</h3>
            <div className="space-y-3">
              <button className="w-full flex items-center gap-3 p-3 rounded-2xl bg-cream-100 hover:bg-cream-200 transition-colors text-left">
                <div className="w-10 h-10 rounded-xl bg-primary-50 flex items-center justify-center"><Mail className="w-5 h-5 text-primary" /></div>
                <div>
                  <p className="font-bold text-ink text-sm">Email Support</p>
                  <p className="text-xs text-ink-light">support@forkful.com</p>
                </div>
              </button>
              <button className="w-full flex items-center gap-3 p-3 rounded-2xl bg-cream-100 hover:bg-cream-200 transition-colors text-left">
                <div className="w-10 h-10 rounded-xl bg-success/10 flex items-center justify-center"><Phone className="w-5 h-5 text-success" /></div>
                <div>
                  <p className="font-bold text-ink text-sm">Call Us</p>
                  <p className="text-xs text-ink-light">1-800-FORKFUL</p>
                </div>
              </button>
            </div>
          </div>

          {/* Refund policy */}
          <div className="bg-white rounded-3xl p-6 shadow-card">
            <h3 className="font-bold font-heading text-lg text-ink mb-3">Refund Policy</h3>
            <p className="text-sm text-ink-light leading-relaxed mb-4">Not satisfied with your order? We offer full or partial refunds for orders that arrive late, damaged, or incorrect. Refunds are processed within 5-7 business days.</p>
            <button className="text-sm font-bold text-primary hover:underline">Read full policy →</button>
          </div>
        </div>
      </div>

      {/* Contact form */}
      <section className="mt-12 bg-white rounded-3xl p-6 lg:p-8 shadow-card">
        <h2 className="text-xl font-bold font-heading text-ink mb-5">Send Us a Message</h2>
        <form onSubmit={(e) => { e.preventDefault(); show('Message sent! We will get back to you soon.', 'success'); }} className="grid sm:grid-cols-2 gap-4">
          <Input label="Your Name" placeholder="Jamie Doe" required />
          <Input label="Email" type="email" placeholder="you@email.com" required />
          <div className="sm:col-span-2">
            <label className="block text-sm font-semibold text-ink mb-2">Subject</label>
            <select className="w-full bg-white border-2 border-cream-300 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:border-primary">
              <option>Order issue</option>
              <option>Refund request</option>
              <option>Account problem</option>
              <option>Partnership inquiry</option>
              <option>Other</option>
            </select>
          </div>
          <div className="sm:col-span-2">
            <label className="block text-sm font-semibold text-ink mb-2">Message</label>
            <textarea required placeholder="Tell us how we can help..." className="w-full bg-cream-100 rounded-2xl p-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 resize-none" rows={4} />
          </div>
          <div className="sm:col-span-2">
            <Button type="submit" rightIcon={<Send className="w-4 h-4" />}>Send Message</Button>
          </div>
        </form>
      </section>
    </div>
  );
}
