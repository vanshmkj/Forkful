import { type ReactNode } from 'react';

interface EmptyStateProps {
  icon: ReactNode;
  title: string;
  description: string;
  action?: ReactNode;
}

export function EmptyState({ icon, title, description, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-16 px-6">
      <div className="w-24 h-24 rounded-full bg-cream-200 flex items-center justify-center mb-6 text-primary animate-float">
        {icon}
      </div>
      <h3 className="text-xl font-bold font-heading text-ink mb-2">{title}</h3>
      <p className="text-ink-light max-w-sm mb-6">{description}</p>
      {action}
    </div>
  );
}
