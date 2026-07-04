import { type InputHTMLAttributes, type ReactNode, forwardRef } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  error?: string;
  hint?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, leftIcon, rightIcon, error, hint, className = '', id, ...props }, ref) => {
    const inputId = id || props.name;
    return (
      <div className="w-full">
        {label && (
          <label htmlFor={inputId} className="block text-sm font-semibold text-ink mb-2">
            {label}
          </label>
        )}
        <div className="relative">
          {leftIcon && (
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-light pointer-events-none">
              {leftIcon}
            </span>
          )}
          <input
            ref={ref}
            id={inputId}
            className={`w-full bg-white border-2 rounded-2xl px-4 py-3 text-sm text-ink placeholder:text-ink-muted transition-all duration-200 focus:outline-none ${leftIcon ? 'pl-12' : ''} ${rightIcon ? 'pr-12' : ''} ${error ? 'border-error focus:border-error' : 'border-cream-300 focus:border-primary'} ${className}`}
            {...props}
          />
          {rightIcon && (
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-ink-light">
              {rightIcon}
            </span>
          )}
        </div>
        {error && <p className="mt-1.5 text-xs font-medium text-error">{error}</p>}
        {hint && !error && <p className="mt-1.5 text-xs text-ink-light">{hint}</p>}
      </div>
    );
  }
);
Input.displayName = 'Input';
