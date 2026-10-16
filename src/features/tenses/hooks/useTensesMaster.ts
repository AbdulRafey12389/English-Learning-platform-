import { useState, useCallback, useMemo, useEffect } from 'react';
import {
  TenseId,
  TenseCategory,
  VoiceMode,
  SpeechMode,
  ViewMode,
  TranslationLang,
  ParseState,
  SubjectItem,
  TranslationPartsOverride
} from '../types';

import {
  parseSentence,
  buildState,
  TENSES
} from '../engine/grammarEngine';
import { SUBJECTS } from '../data/verbData';

import {
  autoParts,
  makeUrCtx
} from '../engine/translationEngine';
import { UV } from '../data/translationData';

import { useLearningState } from '@/context/LearningStateContext';

export interface TensesMasterState {
  sentence: string;
  parseState: ParseState | null;
  errorMsg: string | null;
  warningMsg: string | null;

  view: ViewMode;
  category: TenseCategory;
  selectedTense: TenseId;
  voice: VoiceMode;
  effectiveVoice: VoiceMode;
  speech: SpeechMode;
  lang: TranslationLang;

  subjKey: string;
  customSubj: string;
  customPlural: boolean;

  v1: string;
  v2: string;
  v3: string;
  ing: string;
  meaning: string;
  rest: string;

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
}

export function useTensesMaster() {
  const { addToHistory } = useLearningState();

  const [sentence, setSentence] = useState('I eat a burger in KFC.');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [view, setView] = useState<ViewMode>('tense');
  const [category, setCategory] = useState<TenseCategory>('present');
  const [selectedTense, setSelectedTense] = useState<TenseId>('ps');
  const [voice, setVoice] = useState<VoiceMode>('active');
  const [speech, setSpeech] = useState<SpeechMode>('normal');
  const [lang, setLang] = useState<TranslationLang>('ur');

  const [subjKey, setSubjKey] = useState<string>('I');
  const [customSubj, setCustomSubj] = useState<string>('');
  const [customPlural, setCustomPlural] = useState<boolean>(false);

  const [v1, setV1] = useState<string>('eat');
  const [v2, setV2] = useState<string>('ate');
  const [v3, setV3] = useState<string>('eaten');
  const [ing, setIng] = useState<string>('eating');
  const [meaning, setMeaning] = useState<string>('کھانا');
  const [rest, setRest] = useState<string>('a burger in KFC');

  const [dirtyForms, setDirtyForms] = useState({ v2: false, v3: false, ing: false });

  const [speakerGender, setSpeakerGender] = useState<'m' | 'f'>('m');
  const [sincePhrase, setSincePhrase] = useState('since morning');
  const [shallOption, setShallOption] = useState(false);
  const [subjGender, setSubjGender] = useState('auto');
  const [objGender, setObjGender] = useState('auto');
  const [objNumber, setObjNumber] = useState('auto');

  const [overrides, setOverrides] = useState<{
    ur: TranslationPartsOverride;
    hi: TranslationPartsOverride;
  }>({ ur: {}, hi: {} });

  const [colorHighlight, setColorHighlight] = useState(true);
  const [copiedText, setCopiedText] = useState<string | null>(null);

  // Subject definition for current selection
  const currentSubjDef = useMemo((): SubjectItem => {
    if (subjKey === '__custom') {
      const clean = customSubj.trim() || 'Ali';
      const isPl = /(\band\b|&)/i.test(customSubj) || customPlural;
      return { k: '__custom', subj: clean, po: isPl ? 'pl' : 'sg' };
    }
    return SUBJECTS.find((x: SubjectItem) => x.k === subjKey) || SUBJECTS[0];
  }, [subjKey, customSubj, customPlural]);

  // Derived current parse state
  const parseState = useMemo((): ParseState => {
    const fo: { v2?: string; v3?: string; ing?: string } = {};
    if (dirtyForms.v2) fo.v2 = v2;
    if (dirtyForms.v3) fo.v3 = v3;
    if (dirtyForms.ing) fo.ing = ing;

    return buildState(currentSubjDef.subj, v1, rest, currentSubjDef.po, fo);
  }, [currentSubjDef, v1, rest, dirtyForms, v2, v3, ing]);

  // Effective voice: passive requires an object
  const effectiveVoice = useMemo((): VoiceMode => {
    if (voice === 'passive' && !parseState.clause.obj) {
      return 'active';
    }
    return voice;
  }, [voice, parseState.clause.obj]);

  // Sync inputs when sentence is parsed
  const applySentence = useCallback((raw: string, isLoud = false) => {
    const res = parseSentence(raw);
    if ('error' in res) {
      if (isLoud) {
        if (res.error === 'empty') {
          setErrorMsg('Please type a sentence first.');
        } else if (res.error === 'short') {
          setErrorMsg('Please write a full sentence: Subject + Verb + Object.');
        } else {
          setErrorMsg('Please write a Present Simple sentence (no is/am/are, do/does, will or can). Example: "I eat a burger in KFC."');
        }
      }
      return false;
    }

    setErrorMsg(null);
    setDirtyForms({ v2: false, v3: false, ing: false });
    setOverrides({ ur: {}, hi: {} });

    const sl = res.subj.toLowerCase();
    const hit = SUBJECTS.find((x: SubjectItem) => x.k.toLowerCase() === sl);
    if (hit) {
      setSubjKey(hit.k);
    } else {
      setSubjKey('__custom');
      setCustomSubj(res.subj);
      setCustomPlural(res.person === 'pl');
    }

    setV1(res.forms.v1);
    setV2(res.forms.v2);
    setV3(res.forms.v3);
    setIng(res.forms.ing);
    setRest(res.rest);

    const u = res.lem && UV[res.lem];
    setMeaning(u ? u.ur : '—');

    // Add to learning history
    addToHistory(raw, res.forms.v1);
    return true;
  }, [addToHistory]);

  // Initial parse on mount
  useEffect(() => {
    applySentence(sentence, false);
  }, []);

  // Update meaning when V1 changes
  const handleV1Change = useCallback((newV1: string) => {
    setV1(newV1);
    setDirtyForms({ v2: false, v3: false, ing: false });
    const st = buildState(currentSubjDef.subj, newV1, rest, currentSubjDef.po);
    setV2(st.forms.v2);
    setV3(st.forms.v3);
    setIng(st.forms.ing);
    const u = st.lem && UV[st.lem];
    setMeaning(u ? u.ur : '—');
  }, [currentSubjDef, rest]);

  // Warnings for dictionary missing words
  const warningMsg = useMemo(() => {
    if (voice === 'passive' && !parseState.clause.obj) {
      return 'Passive voice needs an object in the sentence (e.g. "I eat a burger"). Active voice shown.';
    }

    const missing: string[] = [];
    if (parseState.lem && !UV[parseState.lem]) {
      missing.push(`verb "${parseState.forms.v1}"`);
    }
    if (!parseState.lem) {
      missing.push(`verb "${parseState.forms.v1}" (forms guessed, verify V2/V3/V-ing)`);
    }

    const curLangs: ('ur' | 'hi')[] = lang === 'both' ? ['ur', 'hi'] : lang === 'off' ? [] : [lang];
    const ctx = makeUrCtx(parseState, {
      since: sincePhrase,
      speaker: speakerGender === 'f' ? 'she' : 'he',
      speakerG: speakerGender,
      objG: objGender,
      objN: objNumber,
      subjG: subjGender,
      ov: overrides
    });

    curLangs.forEach(l => {
      const p = autoParts(ctx, l);
      if (p.obj && !p.obj.known && !overrides[l]?.obj) {
        missing.push(`object "${ctx.objEn}"`);
      }
      if (p.adv && !p.adv.known && !overrides[l]?.adv) {
        missing.push(`place/time "${ctx.advEn}"`);
      }
    });

    if (missing.length > 0) {
      return `Vocabulary note: Check translation for ${Array.from(new Set(missing)).join(', ')}. You can adjust words anytime in Translation Settings.`;
    }

    return null;
  }, [voice, parseState, lang, sincePhrase, speakerGender, objGender, objNumber, subjGender, overrides]);

  // Audio speech synthesis
  const handleSpeak = useCallback((text: string, langCode = 'en-US') => {
    try {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = langCode;
        window.speechSynthesis.speak(utterance);
      }
    } catch (e) {
      console.warn('Speech synthesis not available', e);
    }
  }, []);

  // Clipboard copy
  const handleCopy = useCallback((text: string) => {
    try {
      navigator.clipboard.writeText(text).then(() => {
        setCopiedText(text);
        setTimeout(() => setCopiedText(null), 1200);
      });
    } catch (e) {
      console.warn('Clipboard write failed', e);
    }
  }, []);

  const handleOverrideChange = useCallback(
    (targetLang: 'ur' | 'hi', field: keyof TranslationPartsOverride, value: string) => {
      setOverrides(prev => ({
        ...prev,
        [targetLang]: {
          ...prev[targetLang],
          [field]: value
        }
      }));
    },
    []
  );

  return {
    sentence,
    setSentence,
    parseState,
    errorMsg,
    warningMsg,
    setErrorMsg,

    view,
    setView,
    category,
    setCategory,
    selectedTense,
    setSelectedTense,
    voice,
    setVoice,
    effectiveVoice,
    speech,
    setSpeech,
    lang,
    setLang,

    subjKey,
    setSubjKey,
    customSubj,
    setCustomSubj,
    customPlural,
    setCustomPlural,
    currentSubjDef,

    v1,
    v2,
    v3,
    ing,
    meaning,
    rest,
    setV2: (val: string) => {
      setV2(val);
      setDirtyForms(d => ({ ...d, v2: true }));
    },
    setV3: (val: string) => {
      setV3(val);
      setDirtyForms(d => ({ ...d, v3: true }));
    },
    setIng: (val: string) => {
      setIng(val);
      setDirtyForms(d => ({ ...d, ing: true }));
    },
    setRest,
    handleV1Change,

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
    handleOverrideChange,
    setOverrides,

    colorHighlight,
    setColorHighlight,
    copiedText,

    applySentence,
    handleSpeak,
    handleCopy
  };
}
