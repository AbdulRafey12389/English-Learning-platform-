export type GrammarRole = 'sub' | 'aux' | 'not' | 'verb' | 'obj' | 'adv' | 'by' | 'rep' | 'p';

export interface TokenSegment {
  r: GrammarRole;
  t: string;
}

export type TenseId =
  | 'ps'
  | 'pc'
  | 'pp'
  | 'ppc'
  | 'pas'
  | 'pac'
  | 'pap'
  | 'papc'
  | 'fs'
  | 'fc'
  | 'fp'
  | 'fpc';

export type TenseCategory = 'present' | 'past' | 'future' | 'all';
export type SentenceForm = 'pos' | 'neg' | 'int' | 'negint';
export type VoiceMode = 'active' | 'passive';
export type SpeechMode = 'normal' | 'direct' | 'indirect';
export type ViewMode = 'tense' | 'subject';
export type TranslationLang = 'ur' | 'hi' | 'both' | 'off';

export interface VerbForms {
  v1: string;
  v2: string;
  v3: string;
  ing: string;
  s: string;
  ur: string;
}

export interface Clause {
  subj: string;
  person: string;
  forms: VerbForms;
  rest: string;
  obj: string;
  objFull: string;
  retained: string;
  adv: string;
  objPerson: string;
  objSubj: string;
  agent: string;
}

export interface ParseState {
  subj: string;
  verbTok: string;
  rest: string;
  person: string;
  forms: VerbForms;
  lem: string | null;
  unknown: boolean;
  intr: boolean;
  clause: Clause;
}

export interface ParseError {
  error: 'empty' | 'short' | 'unsupported';
}

export type ParseResult = ParseState | ParseError;

export interface TenseDefinition {
  id: TenseId;
  cat: 'present' | 'past' | 'future';
  en: string;
  ur: string;
  recog: string;
  fa: string;
  fp: string;
}

export interface FormDefinition {
  id: SentenceForm;
  en: string;
  ur: string;
}

export interface SubjectItem {
  k: string;
  subj: string;
  po: string;
}

export interface TranslationPartsOverride {
  subj?: string;
  obj?: string;
  adv?: string;
  since?: string;
}

export interface TranslationContext {
  person: string;
  subjEn: string;
  lem: string | null;
  objEn: string;
  advEn: string;
  recipient: string | null;
  sinceEn: string;
  speaker: 'he' | 'she';
  speakerG: 'm' | 'f';
  qual: boolean;
  objG: string;
  objN: string;
  subjG: string;
  ov: {
    ur?: TranslationPartsOverride;
    hi?: TranslationPartsOverride;
  };
}

export interface GenOptions {
  speaker?: 'he' | 'she';
  modal?: string | null;
  since?: string;
  shall?: boolean;
}
