import { useState, type ReactNode } from 'react';
import { Link, useRouter } from '../router';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { useToast } from '../toast';
import { Mail, Lock, Eye, EyeOff, Apple, Smartphone, ChevronLeft, Utensils } from 'lucide-react';

function AuthLayout({ children, title, subtitle }: { children: ReactNode; title: string; subtitle: string }) {
  return (
    <div className="min-h-[calc(100vh-5rem)] grid lg:grid-cols-2">
      {/* Left visual */}
      <div className="hidden lg:flex relative bg-hero-gradient items-center justify-center p-12 overflow-hidden">
        <div className="absolute top-10 right-10 w-72 h-72 rounded-full bg-primary/15 blur-3xl animate-float" />
        <div className="absolute bottom-10 left-10 w-64 h-64 rounded-full bg-accent/15 blur-3xl animate-float" style={{ animationDelay: '1s' }} />
        <div className="relative z-10 max-w-md text-center">
          <div className="w-20 h-20 rounded-3xl bg-primary-gradient flex items-center justify-center mx-auto mb-6 shadow-lift">
            <Utensils className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-3xl font-bold font-heading text-ink mb-4">Delicious food, delivered with love</h2>
          <p className="text-ink-light mb-8">Join millions of food lovers who trust Forkful for their daily cravings.</p>
          <div className="grid grid-cols-3 gap-4">
            {[['12M+', 'Orders'], ['8,500+', 'Restaurants'], ['4.8★', 'Rating']].map(([v, l]) => (
              <div key={l} className="glass rounded-2xl p-4">
                <p className="text-2xl font-bold font-heading text-primary">{v}</p>
                <p className="text-xs text-ink-light">{l}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right form */}
      <div className="flex items-center justify-center p-6 lg:p-12">
        <div className="w-full max-w-md">
          <Link to="/" className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-light hover:text-primary mb-8">
            <ChevronLeft className="w-4 h-4" /> Back to home
          </Link>
          <h1 className="text-3xl font-bold font-heading text-ink mb-2">{title}</h1>
          <p className="text-ink-light mb-8">{subtitle}</p>
          {children}
        </div>
      </div>
    </div>
  );
}

export function LoginPage() {
  const { navigate } = useRouter();
  const { show } = useToast();
  const [showPwd, setShowPwd] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    show('Welcome back!', 'success');
    navigate('/');
  };

  return (
    <AuthLayout title="Welcome back" subtitle="Sign in to your account to continue ordering">
      <form onSubmit={submit} className="space-y-4">
        <Input label="Email" type="email" placeholder="you@email.com" leftIcon={<Mail className="w-5 h-5" />} required />
        <Input
          label="Password"
          type={showPwd ? 'text' : 'password'}
          placeholder="••••••••"
          leftIcon={<Lock className="w-5 h-5" />}
          rightIcon={<button type="button" onClick={() => setShowPwd(!showPwd)}>{showPwd ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}</button>}
          required
        />
        <div className="flex items-center justify-between text-sm">
          <label className="flex items-center gap-2 text-ink-light cursor-pointer">
            <input type="checkbox" className="w-4 h-4 accent-primary" /> Remember me
          </label>
          <Link to="/forgot" className="font-semibold text-primary hover:underline">Forgot password?</Link>
        </div>
        <Button type="submit" fullWidth size="lg">Sign In</Button>
      </form>
      <div className="flex items-center gap-4 my-6">
        <div className="flex-1 h-px bg-cream-300" />
        <span className="text-xs text-ink-light font-semibold">OR CONTINUE WITH</span>
        <div className="flex-1 h-px bg-cream-300" />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <button className="flex items-center justify-center gap-2 py-3 rounded-2xl border-2 border-cream-300 hover:border-primary hover:bg-primary-50 transition-colors text-sm font-semibold text-ink">
          <Apple className="w-5 h-5" /> Apple
        </button>
        <button className="flex items-center justify-center gap-2 py-3 rounded-2xl border-2 border-cream-300 hover:border-primary hover:bg-primary-50 transition-colors text-sm font-semibold text-ink">
          <Smartphone className="w-5 h-5" /> Google
        </button>
      </div>
      <p className="text-center text-sm text-ink-light mt-6">
        Don't have an account? <Link to="/register" className="font-bold text-primary hover:underline">Sign up</Link>
      </p>
    </AuthLayout>
  );
}

export function RegisterPage() {
  const { navigate } = useRouter();
  const { show } = useToast();
  const [showPwd, setShowPwd] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    show('Account created! Verify your email.', 'success');
    navigate('/otp');
  };

  return (
    <AuthLayout title="Create your account" subtitle="Join Forkful and start ordering in minutes">
      <form onSubmit={submit} className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <Input label="First Name" placeholder="Jamie" required />
          <Input label="Last Name" placeholder="Doe" required />
        </div>
        <Input label="Email" type="email" placeholder="you@email.com" leftIcon={<Mail className="w-5 h-5" />} required />
        <Input
          label="Password"
          type={showPwd ? 'text' : 'password'}
          placeholder="Create a strong password"
          leftIcon={<Lock className="w-5 h-5" />}
          rightIcon={<button type="button" onClick={() => setShowPwd(!showPwd)}>{showPwd ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}</button>}
          hint="At least 8 characters with a number"
          required
        />
        <label className="flex items-start gap-2 text-sm text-ink-light cursor-pointer">
          <input type="checkbox" className="w-4 h-4 accent-primary mt-0.5" required />
          <span>I agree to the <a href="#/" className="text-primary font-semibold">Terms</a> and <a href="#/" className="text-primary font-semibold">Privacy Policy</a></span>
        </label>
        <Button type="submit" fullWidth size="lg">Create Account</Button>
      </form>
      <p className="text-center text-sm text-ink-light mt-6">
        Already have an account? <Link to="/login" className="font-bold text-primary hover:underline">Sign in</Link>
      </p>
    </AuthLayout>
  );
}

export function ForgotPasswordPage() {
  const { navigate } = useRouter();
  const { show } = useToast();

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    show('Reset code sent to your email', 'success');
    navigate('/otp');
  };

  return (
    <AuthLayout title="Forgot password?" subtitle="Enter your email and we'll send you a reset code">
      <form onSubmit={submit} className="space-y-4">
        <Input label="Email" type="email" placeholder="you@email.com" leftIcon={<Mail className="w-5 h-5" />} required />
        <Button type="submit" fullWidth size="lg">Send Reset Code</Button>
      </form>
      <p className="text-center text-sm text-ink-light mt-6">
        Remember your password? <Link to="/login" className="font-bold text-primary hover:underline">Sign in</Link>
      </p>
    </AuthLayout>
  );
}

export function OtpPage() {
  const { navigate } = useRouter();
  const { show } = useToast();
  const [otp, setOtp] = useState(['', '', '', '']);

  const handleChange = (i: number, val: string) => {
    if (val.length > 1) return;
    const next = [...otp];
    next[i] = val;
    setOtp(next);
    if (val && i < 3) {
      const nextInput = document.getElementById(`otp-${i + 1}`);
      nextInput?.focus();
    }
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    show('Email verified successfully!', 'success');
    navigate('/login');
  };

  return (
    <AuthLayout title="Verify your email" subtitle="Enter the 4-digit code we sent to your email">
      <form onSubmit={submit} className="space-y-6">
        <div className="flex justify-center gap-3">
          {otp.map((digit, i) => (
            <input
              key={i}
              id={`otp-${i}`}
              type="text"
              maxLength={1}
              value={digit}
              onChange={e => handleChange(i, e.target.value)}
              className="w-14 h-14 text-center text-2xl font-bold bg-cream-100 rounded-2xl border-2 border-cream-300 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all"
              inputMode="numeric"
            />
          ))}
        </div>
        <Button type="submit" fullWidth size="lg">Verify Email</Button>
        <p className="text-center text-sm text-ink-light">
          Didn't receive the code? <button type="button" className="font-bold text-primary hover:underline">Resend in 0:42</button>
        </p>
      </form>
    </AuthLayout>
  );
}
