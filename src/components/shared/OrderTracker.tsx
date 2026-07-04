import { CheckCircle2, Package, ChefHat, Bike, Home } from 'lucide-react';
import type { OrderStep } from '../../types';

const stepIcons = {
  confirmed: Package,
  preparing: ChefHat,
  picked: Bike,
  onway: Bike,
  delivered: Home,
};

export function OrderTracker({ steps }: { steps: OrderStep[] }) {
  const currentIdx = steps.findIndex(s => !s.done);
  const activeIdx = currentIdx === -1 ? steps.length - 1 : currentIdx - 1;

  return (
    <div className="bg-white rounded-3xl p-6 shadow-card">
      <h3 className="font-bold font-heading text-lg text-ink mb-6">Order Status</h3>
      <div className="relative">
        {steps.map((step, i) => {
          const Icon = stepIcons[step.status];
          const isDone = step.done;
          const isActive = i === activeIdx;
          const isLast = i === steps.length - 1;
          return (
            <div key={step.status} className="relative flex gap-4 pb-8 last:pb-0">
              {!isLast && (
                <div className={`absolute left-6 top-12 w-0.5 h-full ${i < activeIdx ? 'bg-success' : 'bg-cream-200'}`} />
              )}
              <div className={`relative z-10 w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 transition-all ${isDone ? 'bg-success text-white' : isActive ? 'bg-primary-gradient text-white animate-pulse-soft' : 'bg-cream-100 text-ink-light'}`}>
                {isDone ? <CheckCircle2 className="w-6 h-6" /> : <Icon className="w-5 h-5" />}
              </div>
              <div className="pt-2">
                <p className={`font-bold font-heading ${isDone || isActive ? 'text-ink' : 'text-ink-light'}`}>
                  {step.label}
                </p>
                <p className="text-sm text-ink-light mt-0.5">{step.time}</p>
                {isActive && (
                  <span className="inline-block mt-1.5 text-xs font-semibold text-primary bg-primary-50 px-2.5 py-1 rounded-full">
                    In progress
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
