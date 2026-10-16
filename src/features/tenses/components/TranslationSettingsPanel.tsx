import React, { useState } from 'react';
import { Settings2, RotateCcw, ChevronDown, ChevronUp, Sparkles, HelpCircle } from 'lucide-react';
import { TranslationPartsOverride, ParseState } from '../types';
import { autoParts, makeUrCtx } from '../engine/translationEngine';

interface TranslationSettingsPanelProps {
  parseState: ParseState;
  speakerGender: 'm' | 'f';
  setSpeakerGender: (g: 'm' | 'f') => void;
  sincePhrase: string;
  setSincePhrase: (s: string) => void;
  shallOption: boolean;
  setShallOption: (s: boolean) => void;
  subjGender: string;
  setSubjGender: (g: string) => void;
  objGender: string;
  setObjGender: (g: string) => void;
  objNumber: string;
  setObjNumber: (n: string) => void;
  overrides: {
    ur: TranslationPartsOverride;
    hi: TranslationPartsOverride;
  };
  onOverrideChange: (lang: 'ur' | 'hi', field: keyof TranslationPartsOverride, val: string) => void;
  onResetOverrides: () => void;
}

export const TranslationSettingsPanel: React.FC<TranslationSettingsPanelProps> = ({
  parseState,
  speakerGender,
  setSpeakerGender,
  sincePhrase,
  setSincePhrase,
  shallOption,
  setShallOption,
  subjGender,
  setSubjGender,
  objGender,
  setObjGender,
  objNumber,
  setObjNumber,
  overrides,
  onOverrideChange,
  onResetOverrides
}) => {
  const [isOpen, setIsOpen] = useState(false);

  // Compute auto-derived parts for placeholders
  const urCtx = makeUrCtx(parseState, {
    speaker: speakerGender === 'f' ? 'she' : 'he',
    speakerG: speakerGender,
    since: sincePhrase,
    subjG: subjGender,
    objG: objGender,
    objN: objNumber
  });

  const autoUr = autoParts(urCtx, 'ur');
  const autoHi = autoParts(urCtx, 'hi');

  return (
    <div className="bg-surface border border-line rounded-2xl shadow-card overflow-hidden transition-all">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full p-4 sm:px-6 flex items-center justify-between text-left hover:bg-surface2/30 transition-colors cursor-pointer"
      >
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-accent/10 text-accent flex items-center justify-center">
            <Settings2 className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-sm sm:text-base font-bold text-fg flex items-center gap-2">
              <span>Translation & Grammar Settings</span>
              <span className="font-urdu text-muted font-normal text-sm" dir="rtl">
                اردو / ہندی کے الفاظ درست کریں
              </span>
            </h4>
            <p className="text-xs text-muted">
              Customize grammatical gender, speaker, and fine-tune word translations in real time.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-muted">
          <span className="text-xs font-mono hidden sm:inline-block">
            {isOpen ? 'Hide settings' : 'Show settings'}
          </span>
          {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </div>
      </button>

      {isOpen && (
        <div className="p-4 sm:p-6 border-t border-line bg-surface2/20 flex flex-col gap-6">
          <div className="flex items-start justify-between gap-4 p-3 rounded-xl bg-accent/5 border border-accent/20 text-xs text-muted">
            <div className="flex items-start gap-2">
              <Sparkles className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
              <span>
                Urdu and Hindi sentences are built by grammar rules from these components. If any word is imperfect, type your preferred word: all 12 tenses update instantly! Leave any box empty to use the auto-generated word.
              </span>
            </div>
            <button
              type="button"
              onClick={onResetOverrides}
              className="flex items-center gap-1 text-xs text-muted hover:text-accent font-semibold px-2.5 py-1 rounded-md border border-line bg-surface hover:bg-surface2 transition-colors flex-shrink-0"
              title="Reset all word overrides"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          </div>

          {/* Grammar & Agreement Selectors */}
          <div>
            <h5 className="text-xs font-mono uppercase font-bold text-muted tracking-wider mb-3 flex items-center gap-1.5">
              <span>Agreement & Perspective Controls</span>
              <HelpCircle className="w-3.5 h-3.5 text-muted/60" />
            </h5>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
              {/* Speaker Gender */}
              <div className="flex flex-col gap-1">
                <label className="text-[11px] font-bold uppercase tracking-wider text-muted font-mono">
                  Speaker (I / we)
                </label>
                <select
                  value={speakerGender}
                  onChange={e => setSpeakerGender(e.target.value as 'm' | 'f')}
                  className="bg-surface border border-line rounded-lg px-2.5 py-1.5 text-xs text-fg font-medium outline-none focus:border-accent"
                >
                  <option value="m">Boy / Man (مذکر)</option>
                  <option value="f">Girl / Woman (مؤنث)</option>
                </select>
              </div>

              {/* Since/for phrase */}
              <div className="flex flex-col gap-1">
                <label className="text-[11px] font-bold uppercase tracking-wider text-muted font-mono">
                  Since / for phrase
                </label>
                <input
                  type="text"
                  value={sincePhrase}
                  onChange={e => setSincePhrase(e.target.value)}
                  placeholder="since morning"
                  className="bg-surface border border-line rounded-lg px-2.5 py-1.5 text-xs text-fg font-medium outline-none focus:border-accent"
                />
              </div>

              {/* Name Gender */}
              <div className="flex flex-col gap-1">
                <label className="text-[11px] font-bold uppercase tracking-wider text-muted font-mono">
                  Subject Gender
                </label>
                <select
                  value={subjGender}
                  onChange={e => setSubjGender(e.target.value)}
                  className="bg-surface border border-line rounded-lg px-2.5 py-1.5 text-xs text-fg font-medium outline-none focus:border-accent"
                >
                  <option value="auto">Auto Detect</option>
                  <option value="m">Male (مذکر)</option>
                  <option value="f">Female (مؤنث)</option>
                </select>
              </div>

              {/* Object Gender */}
              <div className="flex flex-col gap-1">
                <label className="text-[11px] font-bold uppercase tracking-wider text-muted font-mono">
                  Object Gender
                </label>
                <select
                  value={objGender}
                  onChange={e => setObjGender(e.target.value)}
                  className="bg-surface border border-line rounded-lg px-2.5 py-1.5 text-xs text-fg font-medium outline-none focus:border-accent"
                >
                  <option value="auto">Auto Detect</option>
                  <option value="m">Masculine (مذکر)</option>
                  <option value="f">Feminine (مؤنث)</option>
                </select>
              </div>

              {/* Object Number */}
              <div className="flex flex-col gap-1">
                <label className="text-[11px] font-bold uppercase tracking-wider text-muted font-mono">
                  Object Number
                </label>
                <select
                  value={objNumber}
                  onChange={e => setObjNumber(e.target.value)}
                  className="bg-surface border border-line rounded-lg px-2.5 py-1.5 text-xs text-fg font-medium outline-none focus:border-accent"
                >
                  <option value="auto">Auto Detect</option>
                  <option value="s">Singular (واحد)</option>
                  <option value="p">Plural (جمع)</option>
                </select>
              </div>

              {/* Future Modal */}
              <div className="flex flex-col gap-1">
                <label className="text-[11px] font-bold uppercase tracking-wider text-muted font-mono">
                  I / we Future
                </label>
                <select
                  value={shallOption ? 'yes' : 'no'}
                  onChange={e => setShallOption(e.target.value === 'yes')}
                  className="bg-surface border border-line rounded-lg px-2.5 py-1.5 text-xs text-fg font-medium outline-none focus:border-accent"
                >
                  <option value="no">will</option>
                  <option value="yes">shall</option>
                </select>
              </div>
            </div>
          </div>

          {/* Urdu Vocabulary Overrides */}
          <div className="p-4 rounded-xl bg-surface border border-line">
            <h5 className="text-xs font-mono uppercase font-bold text-muted tracking-wider mb-3 flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-accent"></span>
                <span>Urdu Vocabulary Overrides</span>
              </span>
              <span className="font-urdu text-sm text-accent" dir="rtl">
                اردو الفاظ کی تدوین
              </span>
            </h5>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
              <div className="flex flex-col gap-1">
                <label className="text-[11px] font-bold uppercase tracking-wider text-muted font-mono">
                  Subject name
                </label>
                <input
                  type="text"
                  dir="rtl"
                  value={overrides.ur.subj || ''}
                  onChange={e => onOverrideChange('ur', 'subj', e.target.value)}
                  placeholder={autoUr.subj.text || 'مثلاً: علی'}
                  className="bg-surface2/60 border border-line rounded-lg px-3 py-1.5 text-sm font-urdu outline-none focus:border-accent text-right"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-[11px] font-bold uppercase tracking-wider text-muted font-mono">
                  Object
                </label>
                <input
                  type="text"
                  dir="rtl"
                  value={overrides.ur.obj || ''}
                  onChange={e => onOverrideChange('ur', 'obj', e.target.value)}
                  placeholder={autoUr.obj?.text || 'مثلاً: برگر'}
                  className="bg-surface2/60 border border-line rounded-lg px-3 py-1.5 text-sm font-urdu outline-none focus:border-accent text-right"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-[11px] font-bold uppercase tracking-wider text-muted font-mono">
                  Place / time
                </label>
                <input
                  type="text"
                  dir="rtl"
                  value={overrides.ur.adv || ''}
                  onChange={e => onOverrideChange('ur', 'adv', e.target.value)}
                  placeholder={autoUr.adv.text || 'مثلاً: کے ایف سی میں'}
                  className="bg-surface2/60 border border-line rounded-lg px-3 py-1.5 text-sm font-urdu outline-none focus:border-accent text-right"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-[11px] font-bold uppercase tracking-wider text-muted font-mono">
                  Since / for
                </label>
                <input
                  type="text"
                  dir="rtl"
                  value={overrides.ur.since || ''}
                  onChange={e => onOverrideChange('ur', 'since', e.target.value)}
                  placeholder={autoUr.since.text || 'مثلاً: صبح سے'}
                  className="bg-surface2/60 border border-line rounded-lg px-3 py-1.5 text-sm font-urdu outline-none focus:border-accent text-right"
                />
              </div>
            </div>
          </div>

          {/* Hindi Vocabulary Overrides */}
          <div className="p-4 rounded-xl bg-surface border border-line">
            <h5 className="text-xs font-mono uppercase font-bold text-muted tracking-wider mb-3 flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-orange-500"></span>
                <span>Hindi Vocabulary Overrides</span>
              </span>
              <span className="font-hindi text-sm text-orange-600">
                हिन्दी शब्दावली संशोधन
              </span>
            </h5>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
              <div className="flex flex-col gap-1">
                <label className="text-[11px] font-bold uppercase tracking-wider text-muted font-mono">
                  Subject name
                </label>
                <input
                  type="text"
                  value={overrides.hi.subj || ''}
                  onChange={e => onOverrideChange('hi', 'subj', e.target.value)}
                  placeholder={autoHi.subj.text || 'जैसे: अली'}
                  className="bg-surface2/60 border border-line rounded-lg px-3 py-1.5 text-sm font-hindi outline-none focus:border-accent"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-[11px] font-bold uppercase tracking-wider text-muted font-mono">
                  Object
                </label>
                <input
                  type="text"
                  value={overrides.hi.obj || ''}
                  onChange={e => onOverrideChange('hi', 'obj', e.target.value)}
                  placeholder={autoHi.obj?.text || 'जैसे: बर्गर'}
                  className="bg-surface2/60 border border-line rounded-lg px-3 py-1.5 text-sm font-hindi outline-none focus:border-accent"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-[11px] font-bold uppercase tracking-wider text-muted font-mono">
                  Place / time
                </label>
                <input
                  type="text"
                  value={overrides.hi.adv || ''}
                  onChange={e => onOverrideChange('hi', 'adv', e.target.value)}
                  placeholder={autoHi.adv.text || 'जैसे: केएफसी में'}
                  className="bg-surface2/60 border border-line rounded-lg px-3 py-1.5 text-sm font-hindi outline-none focus:border-accent"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-[11px] font-bold uppercase tracking-wider text-muted font-mono">
                  Since / for
                </label>
                <input
                  type="text"
                  value={overrides.hi.since || ''}
                  onChange={e => onOverrideChange('hi', 'since', e.target.value)}
                  placeholder={autoHi.since.text || 'जैसे: सुबह से'}
                  className="bg-surface2/60 border border-line rounded-lg px-3 py-1.5 text-sm font-hindi outline-none focus:border-accent"
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
