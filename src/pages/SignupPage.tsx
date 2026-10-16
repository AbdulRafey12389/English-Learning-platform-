import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Mail, Lock, Eye, EyeOff, ArrowRight } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

export const SignupPage: React.FC = () => {
  const { signup } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [level, setLevel] = useState<'Beginner' | 'Intermediate' | 'Advanced'>('Intermediate');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) {
      setError('Please provide your name and email address.');
      return;
    }
    await signup(name, email, level);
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
        <h2 className="text-xl font-bold text-fg">Create your free learning account</h2>
        <p className="text-xs text-muted">
          Already have an account?{' '}
          <Link to="/login" className="text-accent font-semibold hover:underline">
            Sign in
          </Link>
        </p>
      </div>

      <div className="mt-6 sm:mx-auto sm:w-full sm:max-w-md px-4">
        <div className="bg-surface border border-line rounded-3xl p-6 sm:p-8 shadow-card space-y-5">
          {error && (
            <div className="p-3 rounded-xl bg-err-bg text-err-fg text-xs font-medium">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-xs font-mono uppercase font-bold text-muted block mb-1">
                Your Full Name
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-muted absolute left-3 top-3 pointer-events-none" />
                <input
                  type="text"
                  required
                  value={name}
                  onChange={e => setName(e.target.value)}
                  placeholder="e.g. Ali Ahmed"
                  className="w-full bg-surface2/60 border border-line rounded-xl pl-9 pr-3 py-2 text-sm text-fg outline-none focus:border-accent"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-mono uppercase font-bold text-muted block mb-1">
                Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-muted absolute left-3 top-3 pointer-events-none" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full bg-surface2/60 border border-line rounded-xl pl-9 pr-3 py-2 text-sm text-fg outline-none focus:border-accent"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-mono uppercase font-bold text-muted block mb-1">
                Grammar Level
              </label>
              <select
                value={level}
                onChange={e => setLevel(e.target.value as any)}
                className="w-full bg-surface2/60 border border-line rounded-xl px-3 py-2 text-sm text-fg outline-none focus:border-accent"
              >
                <option value="Beginner">Beginner (A1-A2)</option>
                <option value="Intermediate">Intermediate (B1-B2)</option>
                <option value="Advanced">Advanced (C1-C2)</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-mono uppercase font-bold text-muted block mb-1">
                Create Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-muted absolute left-3 top-3 pointer-events-none" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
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
              <span>Create Account</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <p className="text-[11px] text-muted text-center leading-relaxed">
            By creating an account, you agree to our local privacy terms. No data is stored externally without explicit consent.
          </p>
        </div>
      </div>
    </div>
  );
};
