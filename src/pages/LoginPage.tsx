import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

export const LoginPage: React.FC = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) {
      setError('Please enter your email address.');
      return;
    }
    await login(email, password);
    navigate('/dashboard');
  };

  const handleDemoSignIn = async () => {
    await login('hamza@example.com', 'demo123');
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-bg text-fg font-body flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center space-y-3">
        <Link to="/" className="inline-flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-board flex items-center justify-center text-yellow font-display font-black text-2xl shadow-md border border-yellow/20">
            12
          </div>
          <span className="font-display font-extrabold text-2xl tracking-tight text-fg">
            Tenses Master
          </span>
        </Link>
        <h2 className="text-xl font-bold text-fg">Sign in to your learning account</h2>
        <p className="text-xs text-muted">
          Don't have an account yet?{' '}
          <Link to="/signup" className="text-accent font-semibold hover:underline">
            Sign up free
          </Link>
        </p>
      </div>

      <div className="mt-6 sm:mx-auto sm:w-full sm:max-w-md px-4">
        <div className="bg-surface border border-line rounded-3xl p-6 sm:p-8 shadow-card space-y-5">
          {/* Quick Demo Sign In Button */}
          <button
            type="button"
            onClick={handleDemoSignIn}
            className="w-full flex items-center justify-center gap-2 p-3 rounded-xl bg-accent/10 border border-accent/30 text-accent font-bold text-xs sm:text-sm hover:bg-accent/20 transition-all cursor-pointer"
          >
            <Sparkles className="w-4 h-4 text-accent" />
            <span>Instant Demo Sign In (1-Click)</span>
          </button>

          <div className="relative flex items-center justify-center">
            <span className="w-full border-t border-line"></span>
            <span className="bg-surface px-3 text-[11px] font-mono text-muted uppercase">
              Or with email
            </span>
          </div>

          {error && (
            <div className="p-3 rounded-xl bg-err-bg text-err-fg text-xs font-medium">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-xs font-mono uppercase font-bold text-muted block mb-1">
                Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-muted absolute left-3 top-3 pointer-events-none" />
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full bg-surface2/60 border border-line rounded-xl pl-9 pr-3 py-2 text-sm text-fg outline-none focus:border-accent"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="text-xs font-mono uppercase font-bold text-muted block">
                  Password
                </label>
                <Link to="/forgot-password" className="text-[11px] text-accent font-medium hover:underline">
                  Forgot password?
                </Link>
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-muted absolute left-3 top-3 pointer-events-none" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-surface2/60 border border-line rounded-xl pl-9 pr-10 py-2 text-sm text-fg outline-none focus:border-accent"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-2.5 text-muted hover:text-fg"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-accent text-accent-fg font-extrabold text-sm shadow-md hover:bg-accent/90 transition-all cursor-pointer"
            >
              <span>Sign In</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <p className="text-[11px] text-muted text-center leading-relaxed">
            Note: This application runs with demo session management and is pre-configured for future backend authentication.
          </p>
        </div>
      </div>
    </div>
  );
};
