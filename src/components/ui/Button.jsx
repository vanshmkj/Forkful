const variants = {
    primary: 'bg-primary-gradient text-white shadow-soft hover:shadow-lift',
    secondary: 'bg-accent-100 text-primary-700 hover:bg-accent-200',
    ghost: 'text-ink hover:bg-cream-200',
    outline: 'border-2 border-primary text-primary hover:bg-primary-50',
    dark: 'bg-ink text-white hover:bg-ink/90',
    success: 'bg-success text-white hover:bg-success-dark',
};
const sizes = {
    sm: 'px-4 py-2 text-sm rounded-xl',
    md: 'px-6 py-3 text-sm rounded-2xl',
    lg: 'px-8 py-4 text-base rounded-2xl',
};
export function Button({ variant = 'primary', size = 'md', children, fullWidth, leftIcon, rightIcon, className = '', ...props }) {
    return (<button className={`inline-flex items-center justify-center gap-2 font-semibold font-body transition-all duration-300 active:scale-[0.97] disabled:opacity-50 disabled:pointer-events-none ${variants[variant]} ${sizes[size]} ${fullWidth ? 'w-full' : ''} ${className}`} {...props}>
      {leftIcon}
      {children}
      {rightIcon}
    </button>);
}
