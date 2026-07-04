/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#FF6B35',
          50: '#FFF4EF',
          100: '#FFE3D6',
          200: '#FFC4AD',
          300: '#FF9F7E',
          400: '#FF8C42',
          500: '#FF6B35',
          600: '#ED4F18',
          700: '#C43D0E',
          800: '#9A320F',
          900: '#7C2C10',
        },
        accent: {
          DEFAULT: '#FFC857',
          50: '#FFFBEF',
          100: '#FFF4D6',
          200: '#FFE8AD',
          300: '#FFD97E',
          400: '#FFC857',
          500: '#F5B025',
          600: '#D8900F',
          700: '#A86C0B',
        },
        cream: {
          DEFAULT: '#FFF8F4',
          50: '#FFFCFA',
          100: '#FFF8F4',
          200: '#FFF0E6',
          300: '#FFE4D2',
        },
        ink: {
          DEFAULT: '#1F2937',
          light: '#6B7280',
          muted: '#9CA3AF',
        },
        success: { DEFAULT: '#22C55E', dark: '#16A34A' },
        error: { DEFAULT: '#EF4444', dark: '#DC2626' },
      },
      fontFamily: {
        heading: ['Poppins', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        xl: '16px',
        '2xl': '20px',
        '3xl': '24px',
        '4xl': '32px',
      },
      boxShadow: {
        soft: '0 2px 8px -2px rgba(31, 41, 55, 0.06), 0 4px 16px -4px rgba(31, 41, 55, 0.04)',
        card: '0 4px 24px -8px rgba(31, 41, 55, 0.08), 0 1px 3px rgba(31, 41, 55, 0.04)',
        lift: '0 12px 40px -12px rgba(255, 107, 53, 0.25), 0 4px 16px -4px rgba(31, 41, 55, 0.08)',
        glow: '0 0 0 4px rgba(255, 107, 53, 0.12)',
        glass: '0 8px 32px -8px rgba(31, 41, 55, 0.12)',
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(135deg, #FFF8F4 0%, #FFE4D2 50%, #FFD97E 100%)',
        'primary-gradient': 'linear-gradient(135deg, #FF6B35 0%, #FF8C42 100%)',
        'warm-gradient': 'linear-gradient(135deg, #FFC857 0%, #FF6B35 100%)',
        'glass-light': 'linear-gradient(135deg, rgba(255,255,255,0.7) 0%, rgba(255,255,255,0.3) 100%)',
      },
      keyframes: {
        'fade-in': {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in-scale': {
          '0%': { opacity: '0', transform: 'scale(0.96)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        'slide-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'slide-in-right': {
          '0%': { opacity: '0', transform: 'translateX(24px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        'shimmer': {
          '0%': { backgroundPosition: '-1000px 0' },
          '100%': { backgroundPosition: '1000px 0' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        'pulse-soft': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.6' },
        },
        'spin-slow': {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        'bounce-soft': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-4px)' },
        },
      },
      animation: {
        'fade-in': 'fade-in 0.5s ease-out forwards',
        'fade-in-scale': 'fade-in-scale 0.4s ease-out forwards',
        'slide-up': 'slide-up 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'slide-in-right': 'slide-in-right 0.4s ease-out forwards',
        'shimmer': 'shimmer 2s infinite linear',
        'float': 'float 3s ease-in-out infinite',
        'pulse-soft': 'pulse-soft 2s ease-in-out infinite',
        'spin-slow': 'spin-slow 8s linear infinite',
        'bounce-soft': 'bounce-soft 2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
