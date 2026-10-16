import React, { useState } from 'react';
import { User, Mail, Award, Globe, Target, Flame, Check, Sparkles } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

export const ProfilePage: React.FC = () => {
  const { user, updateProfile } = useAuth();

  const [name, setName] = useState(user?.name || 'Hamza Khan');
  const [level, setLevel] = useState(user?.level || 'Intermediate');
  const [preferredLang, setPreferredLang] = useState<'ur' | 'hi' | 'both'>(user?.preferredLang || 'ur');
  const [dailyGoalMinutes, setDailyGoalMinutes] = useState(user?.dailyGoalMinutes || 15);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      name,
      level,
      preferredLang,
      dailyGoalMinutes
    });
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2000);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6 pb-12">
      <div>
        <h1 className="text-2xl sm:text-3xl font-display font-extrabold text-fg tracking-tight">
          Learner Profile
        </h1>
        <p className="text-sm text-muted mt-1">
          Manage your personal details, target languages, and study goals.
        </p>
      </div>

      <div className="bg-surface border border-line rounded-3xl p-6 sm:p-8 shadow-card space-y-6">
        {/* Profile Header */}
        <div className="flex flex-col sm:flex-row items-center gap-5 pb-6 border-b border-line text-center sm:text-left">
          <div className="w-20 h-20 rounded-2xl bg-board text-yellow font-display font-extrabold text-3xl flex items-center justify-center border-2 border-yellow/30 shadow-md">
            {name.charAt(0).toUpperCase()}
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-fg">{name}</h2>
            <p className="text-xs text-muted font-mono">{user?.email}</p>
            <div className="flex flex-wrap gap-2 mt-2 justify-center sm:justify-start">
              <span className="text-[10px] font-mono font-bold uppercase px-2.5 py-0.5 rounded-full bg-accent/10 text-accent">
                {level} Level
              </span>
              <span className="text-[10px] font-mono font-bold uppercase px-2.5 py-0.5 rounded-full bg-yellow/20 text-yellow">
                {user?.streakDays || 4} Day Streak 🔥
              </span>
            </div>
          </div>
        </div>

        {/* Edit Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-mono uppercase font-bold text-muted block mb-1">
                Display Name
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-muted absolute left-3 top-3 pointer-events-none" />
                <input
                  type="text"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  className="w-full bg-surface2/60 border border-line rounded-xl pl-9 pr-3 py-2 text-sm text-fg outline-none focus:border-accent"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-mono uppercase font-bold text-muted block mb-1">
                Email Address (Demo)
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-muted absolute left-3 top-3 pointer-events-none" />
                <input
                  type="email"
                  disabled
                  value={user?.email || 'learner@example.com'}
                  className="w-full bg-surface2/30 border border-line rounded-xl pl-9 pr-3 py-2 text-sm text-muted cursor-not-allowed"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="text-xs font-mono uppercase font-bold text-muted block mb-1">
                Learning Level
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
                Preferred Explanation Lang
              </label>
              <select
                value={preferredLang}
                onChange={e => setPreferredLang(e.target.value as any)}
                className="w-full bg-surface2/60 border border-line rounded-xl px-3 py-2 text-sm text-fg outline-none focus:border-accent"
              >
                <option value="ur">Urdu (اردو)</option>
                <option value="hi">Hindi (हिन्दी)</option>
                <option value="both">Both (اردو + हिन्दी)</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-mono uppercase font-bold text-muted block mb-1">
                Daily Goal (Minutes)
              </label>
              <input
                type="number"
                min="5"
                max="120"
                value={dailyGoalMinutes}
                onChange={e => setDailyGoalMinutes(Number(e.target.value))}
                className="w-full bg-surface2/60 border border-line rounded-xl px-3 py-2 text-sm text-fg outline-none focus:border-accent"
              />
            </div>
          </div>

          <div className="pt-4 flex items-center justify-between border-t border-line">
            <span className="text-xs text-muted">
              {savedSuccess ? (
                <span className="text-emerald-600 dark:text-emerald-400 font-bold flex items-center gap-1">
                  <Check className="w-4 h-4" />
                  <span>Profile updated locally!</span>
                </span>
              ) : (
                'Settings are saved in your local browser demo profile.'
              )}
            </span>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-accent text-accent-fg font-bold text-xs sm:text-sm shadow-md hover:bg-accent/90 transition-all cursor-pointer"
            >
              Save Profile
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
