import React from 'react';
import { ViewMode, TenseCategory, TenseId, VoiceMode, SpeechMode, TranslationLang } from '../types';
import { TENSES } from '../engine/grammarEngine';
import { ROLE_NAMES } from '../data/verbData';
import { Palette, Eye } from 'lucide-react';

interface TenseControlsBarProps {
  view: ViewMode;
  setView: (v: ViewMode) => void;

  category: TenseCategory;
  setCategory: (c: TenseCategory) => void;

  selectedTense: TenseId;
  setSelectedTense: (t: TenseId) => void;

  voice: VoiceMode;
  setVoice: (v: VoiceMode) => void;

  speech: SpeechMode;
  setSpeech: (s: SpeechMode) => void;

  lang: TranslationLang;
  setLang: (l: TranslationLang) => void;

  colorHighlight: boolean;
  setColorHighlight: (c: boolean) => void;
}

export const TenseControlsBar: React.FC<TenseControlsBarProps> = ({
  view,
  setView,
  category,
  setCategory,
  selectedTense,
  setSelectedTense,
  voice,
  setVoice,
  speech,
  setSpeech,
  lang,
  setLang,
  colorHighlight,
  setColorHighlight
}) => {
  return (
    <div className="sticky top-2 z-20 bg-surface/95 dark:bg-surface/95 backdrop-blur-md border border-line rounded-2xl p-3 sm:p-4 shadow-card flex flex-col gap-3 transition-colors">
      <div className="flex flex-wrap items-end justify-between gap-3 sm:gap-4">
        {/* View Mode Segmented Control */}
        <div className="flex flex-col gap-1">
          <span className="text-[11px] font-bold uppercase tracking-wider text-muted font-mono">
            View
          </span>
          <div className="inline-flex rounded-xl p-1 bg-surface2 border border-line">
            <button
              type="button"
              onClick={() => setView('tense')}
              className={`px-3 py-1.5 text-xs sm:text-sm font-semibold rounded-lg transition-all ${
                view === 'tense'
                  ? 'bg-accent text-accent-fg shadow-sm'
                  : 'text-muted hover:text-fg'
              }`}
            >
              By Tense
            </button>
            <button
              type="button"
              onClick={() => setView('subject')}
              className={`px-3 py-1.5 text-xs sm:text-sm font-semibold rounded-lg transition-all ${
                view === 'subject'
                  ? 'bg-accent text-accent-fg shadow-sm'
                  : 'text-muted hover:text-fg'
              }`}
            >
              By Subject
            </button>
          </div>
        </div>

        {/* Group Filter or Tense Dropdown depending on View */}
        {view === 'tense' ? (
          <div className="flex flex-col gap-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-muted font-mono">
              Group
            </span>
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => setCategory('present')}
                className={`px-3 py-1.5 text-xs sm:text-sm font-bold rounded-xl border transition-all ${
                  category === 'present'
                    ? 'bg-present-soft text-present border-present'
                    : 'bg-surface border-line text-muted hover:border-present/50'
                }`}
              >
                Present
              </button>
              <button
                type="button"
                onClick={() => setCategory('past')}
                className={`px-3 py-1.5 text-xs sm:text-sm font-bold rounded-xl border transition-all ${
                  category === 'past'
                    ? 'bg-past-soft text-past border-past'
                    : 'bg-surface border-line text-muted hover:border-past/50'
                }`}
              >
                Past
              </button>
              <button
                type="button"
                onClick={() => setCategory('future')}
                className={`px-3 py-1.5 text-xs sm:text-sm font-bold rounded-xl border transition-all ${
                  category === 'future'
                    ? 'bg-future-soft text-future border-future'
                    : 'bg-surface border-line text-muted hover:border-future/50'
                }`}
              >
                Future
              </button>
              <button
                type="button"
                onClick={() => setCategory('all')}
                className={`px-3 py-1.5 text-xs sm:text-sm font-bold rounded-xl border transition-all ${
                  category === 'all'
                    ? 'bg-surface2 text-fg border-fg'
                    : 'bg-surface border-line text-muted hover:border-fg/50'
                }`}
              >
                All 12
              </button>
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-muted font-mono">
              Select Tense
            </span>
            <select
              value={selectedTense}
              onChange={e => setSelectedTense(e.target.value as TenseId)}
              className="bg-surface border border-line rounded-xl px-3 py-1.5 text-xs sm:text-sm font-semibold text-fg outline-none focus:border-accent"
            >
              {TENSES.map(t => (
                <option key={t.id} value={t.id}>
                  {t.en} ({t.ur})
                </option>
              ))}
            </select>
          </div>
        )}

        {/* Voice Mode */}
        <div className="flex flex-col gap-1">
          <span className="text-[11px] font-bold uppercase tracking-wider text-muted font-mono">
            Voice
          </span>
          <div className="inline-flex rounded-xl p-1 bg-surface2 border border-line">
            <button
              type="button"
              onClick={() => setVoice('active')}
              className={`px-3 py-1.5 text-xs sm:text-sm font-semibold rounded-lg transition-all ${
                voice === 'active'
                  ? 'bg-accent text-accent-fg shadow-sm'
                  : 'text-muted hover:text-fg'
              }`}
            >
              Active
            </button>
            <button
              type="button"
              onClick={() => setVoice('passive')}
              className={`px-3 py-1.5 text-xs sm:text-sm font-semibold rounded-lg transition-all ${
                voice === 'passive'
                  ? 'bg-accent text-accent-fg shadow-sm'
                  : 'text-muted hover:text-fg'
              }`}
            >
              Passive
            </button>
          </div>
        </div>

        {/* Speech Mode */}
        <div className="flex flex-col gap-1">
          <span className="text-[11px] font-bold uppercase tracking-wider text-muted font-mono">
            Speech
          </span>
          <div className="inline-flex rounded-xl p-1 bg-surface2 border border-line">
            <button
              type="button"
              onClick={() => setSpeech('normal')}
              className={`px-2.5 sm:px-3 py-1.5 text-xs sm:text-sm font-semibold rounded-lg transition-all ${
                speech === 'normal'
                  ? 'bg-accent text-accent-fg shadow-sm'
                  : 'text-muted hover:text-fg'
              }`}
            >
              Normal
            </button>
            <button
              type="button"
              onClick={() => setSpeech('direct')}
              className={`px-2.5 sm:px-3 py-1.5 text-xs sm:text-sm font-semibold rounded-lg transition-all ${
                speech === 'direct'
                  ? 'bg-accent text-accent-fg shadow-sm'
                  : 'text-muted hover:text-fg'
              }`}
            >
              Direct
            </button>
            <button
              type="button"
              onClick={() => setSpeech('indirect')}
              className={`px-2.5 sm:px-3 py-1.5 text-xs sm:text-sm font-semibold rounded-lg transition-all ${
                speech === 'indirect'
                  ? 'bg-accent text-accent-fg shadow-sm'
                  : 'text-muted hover:text-fg'
              }`}
            >
              Indirect
            </button>
          </div>
        </div>

        {/* Translation Language */}
        <div className="flex flex-col gap-1">
          <span className="text-[11px] font-bold uppercase tracking-wider text-muted font-mono">
            Translation
          </span>
          <div className="inline-flex rounded-xl p-1 bg-surface2 border border-line">
            <button
              type="button"
              onClick={() => setLang('ur')}
              className={`px-2.5 sm:px-3 py-1.5 text-xs sm:text-sm font-bold font-urdu rounded-lg transition-all leading-tight ${
                lang === 'ur'
                  ? 'bg-accent text-accent-fg shadow-sm'
                  : 'text-muted hover:text-fg'
              }`}
            >
              اردو
            </button>
            <button
              type="button"
              onClick={() => setLang('hi')}
              className={`px-2.5 sm:px-3 py-1.5 text-xs sm:text-sm font-bold font-hindi rounded-lg transition-all ${
                lang === 'hi'
                  ? 'bg-accent text-accent-fg shadow-sm'
                  : 'text-muted hover:text-fg'
              }`}
            >
              हिन्दी
            </button>
            <button
              type="button"
              onClick={() => setLang('both')}
              className={`px-2.5 sm:px-3 py-1.5 text-xs sm:text-sm font-semibold rounded-lg transition-all ${
                lang === 'both'
                  ? 'bg-accent text-accent-fg shadow-sm'
                  : 'text-muted hover:text-fg'
              }`}
            >
              Both
            </button>
            <button
              type="button"
              onClick={() => setLang('off')}
              className={`px-2.5 sm:px-3 py-1.5 text-xs sm:text-sm font-semibold rounded-lg transition-all ${
                lang === 'off'
                  ? 'bg-accent text-accent-fg shadow-sm'
                  : 'text-muted hover:text-fg'
              }`}
            >
              Off
            </button>
          </div>
        </div>
      </div>

      {/* Word-level Grammatical Legend & Color Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-line/60 text-xs text-muted">
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          <span className="font-bold text-fg flex items-center gap-1">
            <Palette className="w-3.5 h-3.5 text-accent" />
            <span>Colours:</span>
          </span>
          {ROLE_NAMES.map(([role, label]) => (
            <span
              key={role}
              className={`w r-${role} text-[11px] font-medium px-2 py-0.5 rounded-md ${
                !colorHighlight ? 'opacity-40 grayscale' : ''
              }`}
            >
              {label}
            </span>
          ))}
        </div>

        <label className="flex items-center gap-1.5 cursor-pointer font-medium hover:text-fg select-none ml-auto">
          <input
            type="checkbox"
            checked={colorHighlight}
            onChange={e => setColorHighlight(e.target.checked)}
            className="accent-accent rounded cursor-pointer"
          />
          <Eye className="w-3.5 h-3.5" />
          <span>colours on</span>
        </label>
      </div>
    </div>
  );
};
