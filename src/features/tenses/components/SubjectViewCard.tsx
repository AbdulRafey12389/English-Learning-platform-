import React from 'react';
import {
  TenseDefinition,
  VoiceMode,
  SpeechMode,
  TranslationLang,
  SubjectItem,
  TranslationPartsOverride
} from '../types';

import {
  buildState,
  genSegs,
  FORMS
} from '../engine/grammarEngine';

import {
  urTranslate,
  makeUrCtx
} from '../engine/translationEngine';

import { Volume2, Copy, Check } from 'lucide-react';

interface SubjectViewCardProps {
  tense: TenseDefinition;
  subjDef: SubjectItem;
  v1: string;
  rest: string;
  dirtyForms: { v2?: string; v3?: string; ing?: string };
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

export const SubjectViewCard: React.FC<SubjectViewCardProps> = ({
  tense,
  subjDef,
  v1,
  rest,
  dirtyForms,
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
  // Build state for this subject
  const state = buildState(subjDef.subj, v1, rest, subjDef.po, dirtyForms);

  // Translation context
  const ctx = makeUrCtx(state, {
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

  const subjectHint =
    subjDef.po === 'pl' || /^(I|We|You|They)$/.test(subjDef.subj)
      ? subjDef.subj === 'I'
        ? 'I → am'
        : 'plural / you → are'
      : 'singular → is';

  return (
    <article className="bg-surface border border-line rounded-2xl overflow-hidden shadow-card hover:shadow-md transition-all">
      {/* Subject Header */}
      <div className="p-3.5 sm:px-5 bg-surface2/80 border-b border-line flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-accent"></span>
          <b className="font-display text-base sm:text-lg text-fg">{subjDef.subj}</b>
        </div>
        <span className="text-xs font-mono text-muted bg-surface px-2 py-0.5 rounded-md border border-line">
          {subjectHint}
        </span>
      </div>

      {/* Forms */}
      <div className="divide-y divide-line">
        {FORMS.map(form => {
          const segs = genSegs(tense.id, form.id, {
            clause: state.clause,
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
                <div className="w-20 sm:w-24 flex-shrink-0 pt-0.5">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-muted font-mono block">
                    {form.en}
                  </span>
                  <span className="font-urdu text-xs text-muted/80 block leading-tight" dir="rtl">
                    {form.ur}
                  </span>
                </div>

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

                <div className="flex items-center gap-1 flex-shrink-0">
                  <button
                    type="button"
                    onClick={() => onSpeak(fullSentence, 'en-US')}
                    className="p-1.5 rounded-lg text-muted hover:text-accent hover:bg-accent/10 transition-colors"
                    title="Pronounce sentence"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onCopy(fullSentence)}
                    className="p-1.5 rounded-lg text-muted hover:text-accent hover:bg-accent/10 transition-colors"
                    title="Copy sentence"
                  >
                    {copiedText === fullSentence ? (
                      <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              {activeLangs.length > 0 && (
                <div className="ml-0 sm:ml-24 sm:pl-3 pt-1 border-t border-line/40 flex flex-col gap-1">
                  {activeLangs.map(l => {
                    let trText: string | null = null;
                    try {
                      trText = urTranslate(ctx, tense.id, form.id, voice, speech, l);
                    } catch {
                      trText = null;
                    }

                    if (!trText) return null;

                    return (
                      <div
                        key={l}
                        className={`flex items-baseline justify-between gap-3 text-base ${
                          l === 'ur' ? 'font-urdu text-right' : 'font-hindi text-left'
                        }`}
                        dir={l === 'ur' ? 'rtl' : 'ltr'}
                      >
                        <span className="text-fg font-medium">{trText}</span>
                        <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-muted/60 flex-shrink-0 bg-surface2 px-1.5 py-0.5 rounded">
                          {l === 'ur' ? 'اردو' : 'हिन्दी'}
                        </span>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </article>
  );
};
