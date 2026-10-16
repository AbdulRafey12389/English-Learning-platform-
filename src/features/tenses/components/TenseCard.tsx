import React, { useState } from 'react';
import {
  TenseDefinition,
  VoiceMode,
  SpeechMode,
  TranslationLang,
  ParseState,
  SentenceForm,
  TranslationPartsOverride
} from '../types';

import {
  genSegs,
  formulaSegs,
  FORMS
} from '../engine/grammarEngine';

import {
  urTranslate,
  makeUrCtx,
  gtrans
} from '../engine/translationEngine';

import { Volume2, Copy, Check, Bookmark, ChevronDown, ChevronUp } from 'lucide-react';
import { useLearningState } from '@/context/LearningStateContext';

interface TenseCardProps {
  tense: TenseDefinition;
  parseState: ParseState;
  voice: VoiceMode;
  speech: SpeechMode;
  lang: TranslationLang;
  speakerGender: 'm' | 'f';
  sincePhrase: string;
  shallOption: boolean;
  subjGender: string;
  objGender: string;
  objNumber: string;
  overrides: {
    ur: TranslationPartsOverride;
    hi: TranslationPartsOverride;
  };
  colorHighlight: boolean;
  copiedText: string | null;
  onSpeak: (text: string, lang?: string) => void;
  onCopy: (text: string) => void;
}

export const TenseCard: React.FC<TenseCardProps> = ({
  tense,
  parseState,
  voice,
  speech,
  lang,
  speakerGender,
  sincePhrase,
  shallOption,
  subjGender,
  objGender,
  objNumber,
  overrides,
  colorHighlight,
  copiedText,
  onSpeak,
  onCopy
}) => {
  const { toggleBookmark, isBookmarked } = useLearningState();
  const [isExpanded, setIsExpanded] = useState(true);
  const [fallbackTranslations, setFallbackTranslations] = useState<Record<string, string>>({});

  const isMarked = isBookmarked(tense.id);

  // Translation context
  const ctx = makeUrCtx(parseState, {
    speaker: speakerGender === 'f' ? 'she' : 'he',
    speakerG: speakerGender,
    since: sincePhrase,
    subjG: subjGender,
    objG: objGender,
    objN: objNumber,
    ov: overrides
  });

  const genOpts = {
    speaker: speakerGender === 'f' ? ('she' as const) : ('he' as const),
    since: sincePhrase,
    shall: shallOption
  };

  const activeLangs: ('ur' | 'hi')[] = lang === 'both' ? ['ur', 'hi'] : lang === 'off' ? [] : [lang];

  // Category styles
  const headerCatStyle =
    tense.cat === 'present'
      ? 'bg-present-soft/80 border-b border-present/20 text-present'
      : tense.cat === 'past'
      ? 'bg-past-soft/80 border-b border-past/20 text-past'
      : 'bg-future-soft/80 border-b border-future/20 text-future';

  const badgeStyle =
    tense.cat === 'present'
      ? 'bg-present text-white'
      : tense.cat === 'past'
      ? 'bg-past text-white'
      : 'bg-future text-white';

  const handleFetchFallback = async (key: string, text: string, l: 'ur' | 'hi') => {
    try {
      const res = await gtrans(text, l);
      setFallbackTranslations(prev => ({ ...prev, [key]: res }));
    } catch {
      setFallbackTranslations(prev => ({
        ...prev,
        [key]: 'Translation unavailable offline. You can edit this in Translation Settings.'
      }));
    }
  };

  return (
    <article
      className="bg-surface border border-line rounded-2xl overflow-hidden shadow-card hover:shadow-md transition-all duration-200"
      data-cat={tense.cat}
    >
      {/* Header */}
      <div className={`p-4 sm:px-5 flex items-center justify-between gap-3 ${headerCatStyle}`}>
        <div className="flex items-center gap-2.5 min-w-0">
          <span className={`text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full ${badgeStyle}`}>
            {tense.cat}
          </span>
          <h3 className="text-base sm:text-lg font-display font-bold tracking-tight truncate">
            {tense.en}
          </h3>
          <span className="font-urdu text-base sm:text-lg text-muted/90 font-medium" dir="rtl">
            {tense.ur}
          </span>
        </div>

        <div className="flex items-center gap-1.5 flex-shrink-0">
          <button
            type="button"
            onClick={() =>
              toggleBookmark({
                id: tense.id,
                title: `${tense.en} (${tense.ur})`,
                type: 'tense',
                path: `/tenses?t=${tense.id}`
              })
            }
            className={`p-1.5 rounded-lg border transition-colors ${
              isMarked
                ? 'bg-yellow text-[#12392f] border-yellow'
                : 'bg-surface/80 border-line text-muted hover:text-fg'
            }`}
            title={isMarked ? 'Bookmarked' : 'Bookmark this tense'}
          >
            <Bookmark className="w-3.5 h-3.5" fill={isMarked ? 'currentColor' : 'none'} />
          </button>

          <button
            type="button"
            onClick={() => setIsExpanded(!isExpanded)}
            className="p-1.5 rounded-lg bg-surface/80 border border-line text-muted hover:text-fg transition-colors"
            title={isExpanded ? 'Collapse card' : 'Expand card'}
          >
            {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {/* Formula & Urdu Recognition Hint Box */}
      <div className="p-3.5 sm:px-5 bg-surface2/50 border-b border-line flex flex-col gap-2.5">
        <div className="flex items-center justify-between text-[11px] font-bold uppercase font-mono tracking-wider text-muted">
          <span>
            Formula • {voice === 'passive' ? 'Passive Voice' : 'Active Voice'}
            {speech === 'direct'
              ? ' • inside quotes'
              : speech === 'indirect'
              ? ' • backshifted'
              : ''}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
          {FORMS.map(form => {
            const fChips = formulaSegs(tense.id, form.id, voice);
            return (
              <div
                key={form.id}
                className="flex items-center gap-2 bg-surface/60 p-2 rounded-lg border border-line/60"
              >
                <div className="w-20 text-[11px] font-bold uppercase text-muted tracking-tight">
                  {form.en}
                  <span className="block font-urdu text-xs font-normal normal-case leading-none">
                    {form.ur}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-1 font-mono text-[11px] flex-1">
                  {fChips.map((chip, idx) => (
                    <React.Fragment key={idx}>
                      {idx > 0 && chip.r !== 'p' && (
                        <span className="text-muted/60 font-mono text-[10px]">+</span>
                      )}
                      <span className={`w r-${chip.r} ${!colorHighlight ? 'opacity-70' : ''}`}>
                        {chip.t}
                      </span>
                    </React.Fragment>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <div className="text-xs text-muted flex items-center justify-between flex-wrap gap-1 pt-1 border-t border-line/40">
          <span>Urdu Recognition Hint:</span>
          <b className="font-urdu text-sm sm:text-base text-fg font-semibold" dir="rtl">
            {tense.recog}
          </b>
        </div>
      </div>

      {/* Sentence Variants (Positive, Negative, Question, Neg+Int) */}
      {isExpanded && (
        <div className="divide-y divide-line">
          {FORMS.map(form => {
            const segs = genSegs(tense.id, form.id, {
              clause: parseState.clause,
              voice,
              speech,
              opts: genOpts
            });

            if (!segs) return null;

            const fullSentence = segs
              .map((s, i) =>
                i && s.r !== 'p' && segs[i - 1].t !== '“' && s.t !== '”' ? ' ' + s.t : s.t
              )
              .join('');

            return (
              <div key={form.id} className="p-3.5 sm:px-5 flex flex-col gap-2 hover:bg-surface2/30 transition-colors">
                <div className="flex items-start justify-between gap-3">
                  {/* Tag */}
                  <div className="w-24 sm:w-28 flex-shrink-0 pt-0.5">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-muted font-mono block">
                      {form.en}
                    </span>
                    <span className="font-urdu text-xs sm:text-sm text-muted/80 block leading-tight" dir="rtl">
                      {form.ur}
                    </span>
                  </div>

                  {/* English Colored Sentence */}
                  <div className={`flex-1 text-base sm:text-lg font-medium leading-relaxed ${!colorHighlight ? 'nocolor' : ''}`}>
                    {segs.map((seg, i) => {
                      const prev = segs[i - 1];
                      const noLeadingSpace = !i || seg.r === 'p' || seg.t === '”' || (prev && prev.t === '“');
                      return (
                        <React.Fragment key={i}>
                          {!noLeadingSpace && ' '}
                          <span className={`w r-${seg.r}`}>{seg.t}</span>
                        </React.Fragment>
                      );
                    })}
                  </div>

                  {/* Actions: Speak & Copy */}
                  <div className="flex items-center gap-1 flex-shrink-0">
                    <button
                      type="button"
                      onClick={() => onSpeak(fullSentence, 'en-US')}
                      className="p-1.5 rounded-lg text-muted hover:text-accent hover:bg-accent/10 transition-colors"
                      title="Pronounce sentence"
                      aria-label="Pronounce sentence"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onCopy(fullSentence)}
                      className="p-1.5 rounded-lg text-muted hover:text-accent hover:bg-accent/10 transition-colors"
                      title="Copy sentence"
                      aria-label="Copy sentence"
                    >
                      {copiedText === fullSentence ? (
                        <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Translations (Urdu / Hindi) */}
                {activeLangs.length > 0 && (
                  <div className="ml-0 sm:ml-28 sm:pl-3 pt-1.5 border-t border-line/40 flex flex-col gap-1.5">
                    {activeLangs.map(l => {
                      let trText: string | null = null;
                      try {
                        trText = urTranslate(ctx, tense.id, form.id, voice, speech, l);
                      } catch {
                        trText = null;
                      }

                      const fallbackKey = `${tense.id}-${form.id}-${l}`;
                      const fallbackVal = fallbackTranslations[fallbackKey];

                      if (trText) {
                        return (
                          <div
                            key={l}
                            className={`flex items-baseline justify-between gap-3 text-base sm:text-lg ${
                              l === 'ur' ? 'font-urdu text-right' : 'font-hindi text-left'
                            }`}
                            dir={l === 'ur' ? 'rtl' : 'ltr'}
                          >
                            <span className="text-fg font-medium leading-relaxed">{trText}</span>
                            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-muted/60 flex-shrink-0 bg-surface2 px-1.5 py-0.5 rounded">
                              {l === 'ur' ? 'اردو' : 'हिन्दी'}
                            </span>
                          </div>
                        );
                      }

                      // Fallback translation
                      return (
                        <div
                          key={l}
                          className="flex items-center justify-between gap-2 text-xs text-warn-fg bg-warn-bg/50 px-2.5 py-1.5 rounded-lg border border-amber-200 dark:border-amber-900/40"
                        >
                          <span className="font-mono text-[10px] uppercase font-bold text-muted">
                            {l === 'ur' ? 'Urdu' : 'Hindi'} Translation:
                          </span>
                          <span className="flex-1 italic truncate">
                            {fallbackVal || 'Word not in built-in dictionary.'}
                          </span>
                          {!fallbackVal && (
                            <button
                              type="button"
                              onClick={() => handleFetchFallback(fallbackKey, fullSentence, l)}
                              className="text-xs text-accent underline font-semibold flex-shrink-0"
                            >
                              Auto-translate
                            </button>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </article>
  );
};
