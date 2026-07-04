import { type ReactNode } from 'react';
import { Link } from '../../router';
import { ArrowRight } from 'lucide-react';
import { useReveal } from '../../hooks/useReveal';

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  linkTo?: string;
  linkLabel?: string;
  children?: ReactNode;
}

export function SectionHeading({ title, subtitle, linkTo, linkLabel, children }: SectionHeadingProps) {
  const { ref, visible } = useReveal();
  return (
    <div ref={ref} className={`reveal ${visible ? 'is-visible' : ''} flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8`}>
      <div>
        <h2 className="text-2xl lg:text-3xl font-bold font-heading text-ink">{title}</h2>
        {subtitle && <p className="text-ink-light mt-1.5">{subtitle}</p>}
      </div>
      <div className="flex items-center gap-4">
        {children}
        {linkTo && linkLabel && (
          <Link to={linkTo} className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:gap-2.5 transition-all">
            {linkLabel}
            <ArrowRight className="w-4 h-4" />
          </Link>
        )}
      </div>
    </div>
  );
}
