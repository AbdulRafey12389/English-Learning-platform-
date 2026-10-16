import React, { useState } from 'react';
import { Settings, Sun, Moon, Monitor, Globe, Eye, Volume2, ShieldCheck, RotateCcw } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';
import { useAuth } from '@/context/AuthContext';

export const SettingsPage: React.FC = () => {
  const { theme, setTheme } = useTheme();
  const { user, updateProfile } = useAuth();

  const [soundEffects, setSoundEffects] = useState(true);
  const [autoPronounce, setAutoPronounce] = useState(false);
  const [resetDone, setResetDone] = useState(false);

  const handleResetDefaults = () => {
    setTheme('system');
    updateProfile({ preferredLang: 'ur', dailyGoalMinutes: 15 });
    setResetDone(true);
    setTimeout(() => setResetDone(false), 2000);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6 pb-12">
      <div>
        <h1 className="text-2xl sm:text-3xl font-display font-extrabold text-fg tracking-tight">
          Application Settings
        </h1>
        <p className="text-sm text-muted mt-1">
          Customize themes, linguistic preferences, audio behavior, and privacy.
        </p>
      </div>

      <div className="bg-surface border border-line rounded-3xl p-6 sm:p-8 shadow-card space-y-8">
        {/* 1. Theme Preferences */}
        <div className="space-y-3">
          <h2 className="text-sm font-mono uppercase font-bold text-muted tracking-wider flex items-center gap-2">
            <Sun className="w-4 h-4 text-accent" />
            <span>Appearance & Theme</span>
          </h2>

          <div className="grid grid-cols-3 gap-3">
            <button
              type="button"
              onClick={() => setTheme('light')}
              className={`p-4 rounded-2xl border text-center font-bold text-xs sm:text-sm flex flex-col items-center gap-2 transition-all cursor-pointer ${
                theme === 'light'
                  ? 'bg-accent/10 border-accent text-accent shadow-sm'
                  : 'bg-surface2/50 border-line text-muted hover:border-fg/40'
              }`}
            >
              <Sun className="w-5 h-5" />
              <span>Light Theme</span>
            </button>

            <button
              type="button"
              onClick={() => setTheme('dark')}
              className={`p-4 rounded-2xl border text-center font-bold text-xs sm:text-sm flex flex-col items-center gap-2 transition-all cursor-pointer ${
                theme === 'dark'
                  ? 'bg-accent/10 border-accent text-accent shadow-sm'
                  : 'bg-surface2/50 border-line text-muted hover:border-fg/40'
              }`}
            >
              <Moon className="w-5 h-5" />
              <span>Dark Theme</span>
            </button>

            <button
              type="button"
              onClick={() => setTheme('system')}
              className={`p-4 rounded-2xl border text-center font-bold text-xs sm:text-sm flex flex-col items-center gap-2 transition-all cursor-pointer ${
                theme === 'system'
                  ? 'bg-accent/10 border-accent text-accent shadow-sm'
                  : 'bg-surface2/50 border-line text-muted hover:border-fg/40'
              }`}
            >
              <Monitor className="w-5 h-5" />
              <span>System Auto</span>
            </button>
          </div>
        </div>

        {/* 2. Translation & Language */}
        <div className="space-y-3 pt-4 border-t border-line">
          <h2 className="text-sm font-mono uppercase font-bold text-muted tracking-wider flex items-center gap-2">
            <Globe className="w-4 h-4 text-accent" />
            <span>Default Translation Language</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <button
              type="button"
              onClick={() => updateProfile({ preferredLang: 'ur' })}
              className={`p-3.5 rounded-xl border font-bold text-xs sm:text-sm flex items-center justify-between transition-all cursor-pointer ${
                user?.preferredLang === 'ur'
                  ? 'bg-accent/10 border-accent text-accent'
                  : 'bg-surface2/50 border-line text-muted'
              }`}
            >
              <span>Urdu (اردو)</span>
              <span className="font-urdu text-sm" dir="rtl">اردو</span>
            </button>

            <button
              type="button"
              onClick={() => updateProfile({ preferredLang: 'hi' })}
              className={`p-3.5 rounded-xl border font-bold text-xs sm:text-sm flex items-center justify-between transition-all cursor-pointer ${
                user?.preferredLang === 'hi'
                  ? 'bg-accent/10 border-accent text-accent'
                  : 'bg-surface2/50 border-line text-muted'
              }`}
            >
              <span>Hindi (हिन्दी)</span>
              <span className="font-hindi text-sm">हिन्दी</span>
            </button>

            <button
              type="button"
              onClick={() => updateProfile({ preferredLang: 'both' })}
              className={`p-3.5 rounded-xl border font-bold text-xs sm:text-sm flex items-center justify-between transition-all cursor-pointer ${
                user?.preferredLang === 'both'
                  ? 'bg-accent/10 border-accent text-accent'
                  : 'bg-surface2/50 border-line text-muted'
              }`}
            >
              <span>Both (Urdu + Hindi)</span>
              <span className="text-xs font-mono">Both</span>
            </button>
          </div>
        </div>

        {/* 3. Audio & Pronunciation */}
        <div className="space-y-4 pt-4 border-t border-line">
          <h2 className="text-sm font-mono uppercase font-bold text-muted tracking-wider flex items-center gap-2">
            <Volume2 className="w-4 h-4 text-accent" />
            <span>Audio & Speech Synthesis</span>
          </h2>

          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-fg">Text-to-Speech Engine</p>
              <p className="text-xs text-muted">Use native web speech synthesis for English pronunciation.</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={soundEffects}
                onChange={e => setSoundEffects(e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-surface2 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-accent"></div>
            </label>
          </div>
        </div>

        {/* 4. Privacy & Source Protection */}
        <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-800/40 text-xs text-muted space-y-1.5">
          <div className="flex items-center gap-2 font-bold text-emerald-800 dark:text-emerald-300">
            <ShieldCheck className="w-4 h-4" />
            <span>Privacy & Local Processing Guaranteed</span>
          </div>
          <p className="leading-relaxed">
            All sentence generation, grammar formulas, and bilingual translations execute locally in your browser. No private sentences or user inputs are tracked or shared with third-party advertising services.
          </p>
        </div>

        {/* Reset to Defaults */}
        <div className="pt-4 flex items-center justify-between border-t border-line">
          <span className="text-xs text-muted">
            {resetDone ? 'Settings successfully reset to default.' : 'Need to start over?'}
          </span>
          <button
            type="button"
            onClick={handleResetDefaults}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl border border-line text-xs font-semibold text-muted hover:text-fg hover:bg-surface2 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset All to Defaults</span>
          </button>
        </div>
      </div>
    </div>
  );
};
