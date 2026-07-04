import { team, stats } from '../data/mock';
import { SectionHeading } from '../components/shared/SectionHeading';
import { useReveal } from '../hooks/useReveal';
import { Heart, Target, Leaf, Users, Award, Truck } from 'lucide-react';

function Reveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const { ref, visible } = useReveal();
  return <div ref={ref} className={`reveal ${visible ? 'is-visible' : ''}`} style={{ transitionDelay: `${delay}ms` }}>{children}</div>;
}

const values = [
  { icon: Heart, title: 'Customer First', desc: 'Every decision starts with what is best for the people we serve.' },
  { icon: Leaf, title: 'Sustainability', desc: 'Eco-friendly packaging and carbon-neutral delivery by 2027.' },
  { icon: Award, title: 'Quality', desc: 'We partner only with restaurants that meet our quality bar.' },
  { icon: Users, title: 'Community', desc: 'Supporting local restaurants and delivery partners alike.' },
];

export function AboutPage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative bg-hero-gradient overflow-hidden">
        <div className="absolute top-20 right-10 w-72 h-72 rounded-full bg-primary/10 blur-3xl" />
        <div className="relative max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 text-center">
          <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full text-sm font-semibold text-ink mb-6">
            <Heart className="w-4 h-4 text-primary" /> Our Story
          </div>
          <h1 className="text-4xl lg:text-5xl font-bold font-heading text-ink mb-5 max-w-3xl mx-auto text-balance">
            Connecting people through the food they love
          </h1>
          <p className="text-lg text-ink-light max-w-2xl mx-auto">
            Forkful started with a simple idea: great food should be accessible to everyone, delivered with care, and supported by local communities.
          </p>
        </div>
      </section>

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Story */}
        <section className="py-16">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <Reveal>
              <div className="relative">
                <img src="https://images.pexels.com/photos/3184360/pexels-3184360.jpeg?auto=compress&cs=tinysrgb&w=800" alt="Our team" className="rounded-3xl shadow-lift w-full aspect-[4/3] object-cover" />
                <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl p-5 shadow-glass hidden sm:block">
                  <p className="text-3xl font-bold font-heading text-primary">8</p>
                  <p className="text-sm text-ink-light">Years of serving</p>
                </div>
              </div>
            </Reveal>
            <Reveal delay={100}>
              <h2 className="text-3xl font-bold font-heading text-ink mb-4">From a small kitchen to a city-wide movement</h2>
              <p className="text-ink-light mb-4 leading-relaxed">
                In 2018, our founder Elena — a former restaurateur — noticed that amazing neighborhood restaurants were struggling to reach customers beyond their block. She believed technology could bridge that gap without losing the human touch.
              </p>
              <p className="text-ink-light leading-relaxed">
                What began as a pilot with 12 restaurants in one neighborhood has grown into Forkful: a platform serving 320+ cities, partnering with 8,500+ restaurants, and delivering over 12 million meals — all while staying true to our roots of quality, care, and community.
              </p>
            </Reveal>
          </div>
        </section>

        {/* Stats */}
        <section className="py-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 80}>
                <div className="bg-white rounded-3xl p-6 text-center shadow-card hover:shadow-lift transition-all hover:-translate-y-1">
                  <p className="text-3xl lg:text-4xl font-bold font-heading bg-primary-gradient bg-clip-text text-transparent">{s.value}</p>
                  <p className="text-sm text-ink-light mt-1">{s.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Mission */}
        <section className="py-16">
          <div className="relative overflow-hidden rounded-[2rem] bg-ink p-8 lg:p-16 text-center text-white">
            <div className="absolute -right-20 -top-20 w-80 h-80 rounded-full bg-primary/20 blur-3xl" />
            <div className="absolute -left-20 -bottom-20 w-80 h-80 rounded-full bg-accent/20 blur-3xl" />
            <div className="relative">
              <div className="w-16 h-16 rounded-2xl bg-primary-gradient flex items-center justify-center mx-auto mb-5">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-3xl font-bold font-heading mb-4">Our Mission</h2>
              <p className="text-lg text-white/70 max-w-2xl mx-auto leading-relaxed">
                To empower every restaurant to thrive in the digital age while giving every customer access to the best food their city has to offer — delivered fast, fresh, and with a smile.
              </p>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-12">
          <SectionHeading title="Our Values" subtitle="The principles that guide everything we do" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 80}>
                <div className="bg-white rounded-3xl p-6 shadow-card hover:shadow-lift transition-all hover:-translate-y-1 h-full">
                  <div className="w-12 h-12 rounded-2xl bg-primary-50 flex items-center justify-center mb-4">
                    <v.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-bold font-heading text-ink mb-2">{v.title}</h3>
                  <p className="text-sm text-ink-light leading-relaxed">{v.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Team */}
        <section className="py-16">
          <SectionHeading title="Meet the Team" subtitle="The people behind Forkful" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, i) => (
              <Reveal key={member.name} delay={i * 80}>
                <div className="group bg-white rounded-3xl overflow-hidden shadow-card hover:shadow-lift transition-all hover:-translate-y-1">
                  <div className="relative h-64 overflow-hidden">
                    <img src={member.image} alt={member.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" loading="lazy" />
                  </div>
                  <div className="p-5 text-center">
                    <h3 className="font-bold font-heading text-ink">{member.name}</h3>
                    <p className="text-sm text-primary font-semibold">{member.role}</p>
                    <p className="text-xs text-ink-light mt-2">{member.bio}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="py-12 pb-16">
          <div className="bg-white rounded-[2rem] p-8 lg:p-12 shadow-card text-center">
            <Truck className="w-12 h-12 text-primary mx-auto mb-4" />
            <h2 className="text-2xl lg:text-3xl font-bold font-heading text-ink mb-3">Partner with Forkful</h2>
            <p className="text-ink-light max-w-lg mx-auto mb-6">Are you a restaurant owner? Join 8,500+ partners and grow your business with Forkful.</p>
            <button className="bg-primary-gradient text-white font-semibold px-8 py-3.5 rounded-2xl shadow-soft hover:shadow-lift transition-all active:scale-95">
              Become a Partner
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
