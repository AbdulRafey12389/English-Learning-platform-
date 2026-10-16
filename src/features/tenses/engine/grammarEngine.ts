import {
  TenseId,
  SentenceForm,
  VoiceMode,
  SpeechMode,
  TokenSegment,
  VerbForms,
  Clause,
  ParseState,
  ParseResult,
  TenseDefinition,
  FormDefinition,
  GenOptions
} from '../types';

import {
  VERB_SRC,
  DOUBLE,
  INTR,
  PRON,
  OBJ_CASE,
  SUBJ_FROM_OBJ,
  PREPS,
  ADVS,
  BADW,
  SKIPW,
  PLURAL_IRR,
  SING_S
} from '../data/verbData';

export function regPast(v: string): string {
  if (v.endsWith('e')) return v + 'd';
  if (/[^aeiou]y$/.test(v)) return v.slice(0, -1) + 'ied';
  if (DOUBLE.has(v)) return v + v.slice(-1) + 'ed';
  return v + 'ed';
}

export function ingForm(v: string): string {
  if (v.endsWith('ie')) return v.slice(0, -2) + 'ying';
  if (v.endsWith('e') && !/(ee|ye|oe)$/.test(v)) return v.slice(0, -1) + 'ing';
  if (DOUBLE.has(v)) return v + v.slice(-1) + 'ing';
  return v + 'ing';
}

export function thirdS(v: string): string {
  if (v === 'have') return 'has';
  if (/(s|x|z|ch|sh|o)$/.test(v)) return v + 'es';
  if (/[^aeiou]y$/.test(v)) return v.slice(0, -1) + 'ies';
  return v + 's';
}

export function unstem(t: string): string {
  if (t === 'has') return 'have';
  if (/ies$/.test(t)) return t.slice(0, -3) + 'y';
  if (/(ches|shes|sses|xes|zes|oes)$/.test(t)) return t.slice(0, -2);
  if (/[^s]s$/.test(t)) return t.slice(0, -1);
  return t;
}

export interface VerbEntry {
  v1: string;
  v2: string;
  v3: string;
  ing: string;
  ur: string;
}

export const VERBS: Record<string, VerbEntry> = {};
VERB_SRC.trim().split('\n').forEach(line => {
  const p = line.split('|').map(s => s.trim());
  if (p.length === 5) {
    VERBS[p[0]] = { v1: p[0], v2: p[1], v3: p[2], ing: p[3], ur: p[4] };
  } else if (p.length === 2) {
    const v = p[0];
    VERBS[v] = { v1: v, v2: regPast(v), v3: regPast(v), ing: ingForm(v), ur: p[1] };
  }
});

export function lemmaOf(t: string): string | null {
  t = t.toLowerCase();
  if (VERBS[t]) return t;
  const c: string[] = [];
  if (t === 'has') c.push('have');
  if (/ies$/.test(t)) c.push(t.slice(0, -3) + 'y');
  if (/es$/.test(t)) c.push(t.slice(0, -2));
  if (/s$/.test(t)) c.push(t.slice(0, -1));
  for (const x of c) {
    if (VERBS[x]) return x;
  }
  return null;
}

export function isSg(p: string): boolean {
  return p === 'he' || p === 'she' || p === 'it' || p === 'sg';
}

export function lowerArt(s: string): string {
  return s.replace(/^(The|A|An|My|Our|Your|His|Her|Their|This|That|These|Those)\b/, m => m.toLowerCase());
}

export function subjInline(s: string): string {
  const l = s.toLowerCase();
  if (PRON[l]) return PRON[l];
  return lowerArt(s);
}

export function fin(text: string, q: boolean): string {
  let t = text.replace(/\s+/g, ' ').trim().replace(/\bi\b/g, 'I');
  t = t.charAt(0).toUpperCase() + t.slice(1);
  return t + (q ? '?' : '.');
}

export function personOfObj(obj: string): string {
  const l = obj.toLowerCase();
  if (SUBJ_FROM_OBJ[l]) return SUBJ_FROM_OBJ[l];
  if (/(^|\s)(and|&)(\s|$)/.test(l)) return 'pl';
  const last = l.split(' ').pop() || '';
  if (PLURAL_IRR.has(last)) return 'pl';
  if (last.length > 3 && /s$/.test(last) && !/(ss|us|is|as|ics)$/.test(last) && !SING_S.has(last)) return 'pl';
  return 'sg';
}

export function makeClause(subj: string, person: string, forms: VerbForms, rest: string): Clause {
  const toks = rest ? rest.split(' ') : [];
  let k = toks.findIndex(w => PREPS.has(w.toLowerCase()) || ADVS.has(w.toLowerCase()));
  if (k < 0) k = toks.length;
  let obj = toks.slice(0, k).join(' ');
  const objFull = obj;
  const adv = toks.slice(k).join(' ');
  let retained = '';
  // double object: "teaches me English" -> passive uses the person as subject, keeps "English" after the verb
  if (k > 1 && ['me', 'us', 'him', 'them'].includes(toks[0].toLowerCase())) {
    obj = toks[0];
    retained = toks.slice(1, k).join(' ');
  }
  const objPerson = obj ? personOfObj(obj) : 'sg';
  const objSubj = obj ? (SUBJ_FROM_OBJ[obj.toLowerCase()] || obj) : '';
  const agent = OBJ_CASE[person] || lowerArt(subj);
  return { subj, person, forms, rest, obj, objFull, retained, adv, objPerson, objSubj, agent };
}

export function buildState(
  subj: string,
  verbTok: string,
  rest: string,
  override?: string,
  formsOverride?: { v2?: string; v3?: string; ing?: string }
): ParseState {
  const vlow = verbTok.toLowerCase();
  const lem = lemmaOf(vlow);
  const sl = subj.toLowerCase();
  let person: string;
  if (override && override !== 'auto') {
    person = override;
  } else if (PRON[sl]) {
    person = PRON[sl];
  } else if (/(^|\s)(and|&)(\s|$)/i.test(subj)) {
    person = 'pl';
  } else {
    const three = lem ? (vlow === thirdS(lem) && vlow !== lem) : (vlow.endsWith('s') && !vlow.endsWith('ss'));
    person = three ? 'sg' : 'pl';
  }

  let forms: VerbForms;
  if (lem) {
    const vEntry = VERBS[lem];
    forms = {
      v1: vEntry.v1,
      v2: vEntry.v2,
      v3: vEntry.v3,
      ing: vEntry.ing,
      s: thirdS(lem),
      ur: vEntry.ur
    };
  } else {
    const base = (isSg(person) && vlow.endsWith('s')) ? unstem(vlow) : vlow;
    forms = {
      v1: base,
      v2: regPast(base),
      v3: regPast(base),
      ing: ingForm(base),
      ur: '',
      s: thirdS(base)
    };
  }

  if (formsOverride) {
    if (formsOverride.v2) forms.v2 = formsOverride.v2;
    if (formsOverride.v3) forms.v3 = formsOverride.v3;
    if (formsOverride.ing) forms.ing = formsOverride.ing;
  }

  return {
    subj,
    verbTok,
    rest,
    person,
    forms,
    lem,
    unknown: !lem,
    intr: !!(lem && INTR.has(lem)),
    clause: makeClause(subj, person, forms, rest)
  };
}

export function parseSentence(raw: string): ParseResult {
  const s = (raw || '').trim().replace(/[.!?؟۔]+$/, '').replace(/\s+/g, ' ');
  if (!s) return { error: 'empty' };
  const toks = s.split(' ');
  if (toks.length < 2) return { error: 'short' };
  const low = toks.map(t => t.toLowerCase());
  if (['do', 'does', 'did'].includes(low[0]) || low.some(w => BADW.has(w))) {
    return { error: 'unsupported' };
  }
  let vi = -1;
  for (let i = 1; i < toks.length; i++) {
    if (SKIPW.has(low[i])) continue;
    if (lemmaOf(low[i])) {
      vi = i;
      break;
    }
  }
  if (vi < 0) {
    const amp = low.findIndex(w => w === '&' || w === 'and');
    if (PRON[low[0]]) vi = 1;
    else if (amp > 0 && amp + 2 < toks.length) vi = amp + 2;
    else vi = 1;
    vi = Math.min(vi, toks.length - 1);
  }
  return buildState(toks.slice(0, vi).join(' '), toks[vi], toks.slice(vi + 1).join(' '), 'auto');
}

export const ACT: Record<string, { aux: string[]; main: string }> = {
  ps: { aux: [], main: 'V1' },
  pas: { aux: [], main: 'V2' },
  fs: { aux: ['WILL'], main: 'V1' },
  pc: { aux: ['BE0'], main: 'ING' },
  pac: { aux: ['BE1'], main: 'ING' },
  fc: { aux: ['WILL', 'be'], main: 'ING' },
  pp: { aux: ['HAVE0'], main: 'V3' },
  pap: { aux: ['had'], main: 'V3' },
  fp: { aux: ['WILL', 'have'], main: 'V3' },
  ppc: { aux: ['HAVE0', 'been'], main: 'ING' },
  papc: { aux: ['had', 'been'], main: 'ING' },
  fpc: { aux: ['WILL', 'have', 'been'], main: 'ING' }
};

export const PASS: Record<string, { aux: string[]; main: string }> = {
  ps: { aux: ['BE0'], main: 'V3' },
  pas: { aux: ['BE1'], main: 'V3' },
  fs: { aux: ['WILL', 'be'], main: 'V3' },
  pc: { aux: ['BE0', 'being'], main: 'V3' },
  pac: { aux: ['BE1', 'being'], main: 'V3' },
  fc: { aux: ['WILL', 'be', 'being'], main: 'V3' },
  pp: { aux: ['HAVE0', 'been'], main: 'V3' },
  pap: { aux: ['had', 'been'], main: 'V3' },
  fp: { aux: ['WILL', 'have', 'been'], main: 'V3' },
  ppc: { aux: ['HAVE0', 'been', 'being'], main: 'V3' },
  papc: { aux: ['had', 'been', 'being'], main: 'V3' },
  fpc: { aux: ['WILL', 'have', 'been', 'being'], main: 'V3' }
};

export const PCONT = new Set(['ppc', 'papc', 'fpc']);

export const BACK: Record<string, [string, number?]> = {
  ps: ['pas'],
  pc: ['pac'],
  pp: ['pap'],
  ppc: ['papc'],
  pas: ['pap'],
  pac: ['papc'],
  pap: ['pap'],
  papc: ['papc'],
  fs: ['fs', 1],
  fc: ['fc', 1],
  fp: ['fp', 1],
  fpc: ['fpc', 1]
};

export const TENSES: TenseDefinition[] = [
  {
    id: 'ps',
    cat: 'present',
    en: 'Present Simple',
    ur: 'حال مطلق',
    recog: 'تا ہے، تی ہے، تے ہیں',
    fa: 'Sub + V1 (s/es) + Obj',
    fp: 'Obj + is/am/are + V3 + by + Sub'
  },
  {
    id: 'pc',
    cat: 'present',
    en: 'Present Continuous',
    ur: 'حال جاری',
    recog: 'رہا ہے، رہی ہے، رہے ہیں',
    fa: 'Sub + is/am/are + V-ing + Obj',
    fp: 'Obj + is/am/are + being + V3 + by + Sub'
  },
  {
    id: 'pp',
    cat: 'present',
    en: 'Present Perfect',
    ur: 'حال مکمل',
    recog: 'چکا ہے، چکی ہے، چکے ہیں  /  ا ہے، ی ہے',
    fa: 'Sub + has/have + V3 + Obj',
    fp: 'Obj + has/have + been + V3 + by + Sub'
  },
  {
    id: 'ppc',
    cat: 'present',
    en: 'Present Perfect Continuous',
    ur: 'حال مکمل جاری',
    recog: 'رہا ہے ... سے / کا وقت',
    fa: 'Sub + has/have + been + V-ing + Obj + since/for',
    fp: 'Obj + has/have + been being + V3 + by + Sub'
  },
  {
    id: 'pas',
    cat: 'past',
    en: 'Past Simple',
    ur: 'ماضی مطلق',
    recog: 'ا، ی، ے  (کھایا، کھائی)',
    fa: 'Sub + V2 + Obj',
    fp: 'Obj + was/were + V3 + by + Sub'
  },
  {
    id: 'pac',
    cat: 'past',
    en: 'Past Continuous',
    ur: 'ماضی جاری',
    recog: 'رہا تھا، رہی تھی، رہے تھے',
    fa: 'Sub + was/were + V-ing + Obj',
    fp: 'Obj + was/were + being + V3 + by + Sub'
  },
  {
    id: 'pap',
    cat: 'past',
    en: 'Past Perfect',
    ur: 'ماضی مکمل',
    recog: 'چکا تھا، چکی تھی، چکے تھے',
    fa: 'Sub + had + V3 + Obj',
    fp: 'Obj + had + been + V3 + by + Sub'
  },
  {
    id: 'papc',
    cat: 'past',
    en: 'Past Perfect Continuous',
    ur: 'ماضی مکمل جاری',
    recog: 'رہا تھا ... سے / کا وقت',
    fa: 'Sub + had been + V-ing + Obj + since/for',
    fp: 'Obj + had been being + V3 + by + Sub'
  },
  {
    id: 'fs',
    cat: 'future',
    en: 'Future Simple',
    ur: 'مستقبل مطلق',
    recog: 'گا، گی، گے',
    fa: 'Sub + will + V1 + Obj',
    fp: 'Obj + will be + V3 + by + Sub'
  },
  {
    id: 'fc',
    cat: 'future',
    en: 'Future Continuous',
    ur: 'مستقبل جاری',
    recog: 'رہا ہوگا، رہی ہوگی، رہے ہوں گے',
    fa: 'Sub + will be + V-ing + Obj',
    fp: 'Obj + will be being + V3 + by + Sub'
  },
  {
    id: 'fp',
    cat: 'future',
    en: 'Future Perfect',
    ur: 'مستقبل مکمل',
    recog: 'چکا ہوگا، چکی ہوگی، چکے ہوں گے',
    fa: 'Sub + will have + V3 + Obj',
    fp: 'Obj + will have been + V3 + by + Sub'
  },
  {
    id: 'fpc',
    cat: 'future',
    en: 'Future Perfect Continuous',
    ur: 'مستقبل مکمل جاری',
    recog: 'رہا ہوگا ... سے / کا وقت',
    fa: 'Sub + will have been + V-ing + Obj + since/for',
    fp: 'Obj + will have been being + V3 + by + Sub'
  }
];

export const FORMS: FormDefinition[] = [
  { id: 'pos', en: 'Positive', ur: 'مثبت' },
  { id: 'neg', en: 'Negative', ur: 'منفی' },
  { id: 'int', en: 'Interrogative', ur: 'سوالیہ' },
  { id: 'negint', en: 'Neg + Int', ur: 'منفی سوالیہ' }
];

export function finite(tok: string, person: string, opts: GenOptions = {}): string {
  const sg = isSg(person);
  switch (tok) {
    case 'WILL':
      return opts.modal === 'would'
        ? 'would'
        : opts.shall && (person === 'I' || person === 'we')
        ? 'shall'
        : 'will';
    case 'BE0':
      return person === 'I' ? 'am' : sg ? 'is' : 'are';
    case 'BE1':
      return person === 'I' || sg ? 'was' : 'were';
    case 'HAVE0':
      return sg ? 'has' : 'have';
    default:
      return tok;
  }
}

export function mainWord(m: string, f: VerbForms): string {
  return m === 'V1' ? f.v1 : m === 'V2' ? f.v2 : m === 'V3' ? f.v3 : f.ing;
}

export function core(
  id: TenseId,
  form: SentenceForm,
  voice: VoiceMode,
  cl: Clause,
  opts: GenOptions = {}
): { segs: TokenSegment[]; q: boolean } {
  const passive = voice === 'passive';
  const person = passive ? cl.objPerson : cl.person;
  const S: TokenSegment = {
    r: passive ? 'obj' : 'sub',
    t: subjInline(passive ? cl.objSubj : cl.subj)
  };
  const f = cl.forms;
  const tail: TokenSegment[] = [];

  if (passive) {
    if (cl.retained) tail.push({ r: 'obj', t: cl.retained });
    tail.push({ r: 'by', t: 'by' }, { r: 'sub', t: cl.agent });
    if (cl.adv) tail.push({ r: 'adv', t: cl.adv });
  } else {
    if (cl.objFull) tail.push({ r: 'obj', t: cl.objFull });
    if (cl.adv) tail.push({ r: 'adv', t: cl.adv });
  }

  if (PCONT.has(id) && !/\b(since|for)\b/i.test(cl.rest) && opts.since) {
    tail.push({ r: 'adv', t: opts.since });
  }

  const neg = form === 'neg' || form === 'negint';
  const isQuestion = form === 'int' || form === 'negint';
  const A = (t: string): TokenSegment => ({ r: 'aux', t });
  const V = (t: string): TokenSegment => ({ r: 'verb', t });
  const NOT: TokenSegment = { r: 'not', t: 'not' };
  let w: TokenSegment[];

  if (!passive && (id === 'ps' || id === 'pas')) {
    const sg = isSg(person);
    const aux = id === 'ps' ? (sg ? 'does' : 'do') : 'did';
    if (!neg && !isQuestion) w = [S, V(id === 'ps' ? (sg ? f.s : f.v1) : f.v2)];
    else if (neg && !isQuestion) w = [S, A(aux), NOT, V(f.v1)];
    else if (!neg && isQuestion) w = [A(aux), S, V(f.v1)];
    else w = [A(aux), S, NOT, V(f.v1)];
  } else {
    const spec = passive ? PASS[id] : ACT[id];
    const chain = spec.aux.map((a, i) => (i === 0 ? finite(a, person, opts) : a));
    const a1 = A(chain[0]);
    const restAux = chain.slice(1).map(A);
    const m = V(mainWord(spec.main, f));

    if (!neg && !isQuestion) w = [S, a1].concat(restAux, [m]);
    else if (neg && !isQuestion) w = [S, a1, NOT].concat(restAux, [m]);
    else if (!neg && isQuestion) w = [a1, S].concat(restAux, [m]);
    else w = [a1, S, NOT].concat(restAux, [m]);
  }

  return { segs: w.concat(tail).filter(x => x.t), q: isQuestion };
}

export function segText(segs: TokenSegment[]): string {
  return segs.map(x => x.t).join(' ');
}

export function shiftRest(rest: string, spk: string): string {
  const she = spk === 'she';
  const map: Record<string, string> = {
    my: she ? 'her' : 'his',
    me: she ? 'her' : 'him',
    mine: she ? 'hers' : 'his',
    our: 'their',
    ours: 'theirs',
    us: 'them',
    your: 'my',
    yours: 'mine',
    this: 'that',
    these: 'those',
    here: 'there',
    now: 'then',
    today: 'that day',
    tomorrow: 'the next day',
    yesterday: 'the day before',
    tonight: 'that night'
  };
  return rest.replace(/[A-Za-z']+/g, w => (map[w.toLowerCase()] !== undefined ? map[w.toLowerCase()] : w));
}

export function shiftClause(cl: Clause, spk: string): Clause {
  const map: Record<string, string> = {
    I: spk,
    we: 'they',
    you: 'I',
    they: 'they',
    he: 'he',
    she: 'she',
    it: 'it'
  };
  let subj = cl.subj;
  let person = cl.person;
  if (map[person] && PRON[subj.toLowerCase()]) {
    subj = map[person];
    person = subj === 'I' ? 'I' : subj;
  }
  return makeClause(subj, person, cl.forms, shiftRest(cl.rest, spk));
}

export function finSegs(segs: TokenSegment[], q: boolean): TokenSegment[] {
  const out = segs.map(x => ({ r: x.r, t: x.t.replace(/\bi\b/g, 'I') }));
  if (out.length) {
    out[0].t = out[0].t.charAt(0).toUpperCase() + out[0].t.slice(1);
  }
  out.push({ r: 'p', t: q ? '?' : '.' });
  return out;
}

export interface GenContext {
  clause: Clause;
  voice: VoiceMode;
  speech: SpeechMode;
  opts: GenOptions;
}

export function genSegs(id: TenseId, form: SentenceForm, ctx: GenContext): TokenSegment[] | null {
  const cl = ctx.clause;
  if (ctx.voice === 'passive' && !cl.obj) return null;
  const r = core(id, form, ctx.voice, cl, ctx.opts);
  const spk = ctx.opts.speaker === 'she' ? 'She' : 'He';

  if (ctx.speech === 'direct') {
    const prefix: TokenSegment[] = [
      { r: 'rep', t: spk + ' ' + (r.q ? 'asked,' : 'said,') },
      { r: 'rep', t: '\u201C' }
    ];
    const suffix: TokenSegment[] = [{ r: 'rep', t: '\u201D' }];
    return prefix.concat(finSegs(r.segs, r.q)).concat(suffix);
  }

  if (ctx.speech === 'indirect') {
    const b = BACK[id];
    const cl2 = shiftClause(cl, ctx.opts.speaker === 'she' ? 'she' : 'he');
    const o2: GenOptions = {
      ...ctx.opts,
      modal: b[1] ? 'would' : null,
      since: PCONT.has(id) ? ctx.opts.since : ''
    };
    const f2 = r.q ? (form === 'int' ? 'pos' : 'neg') : form;
    const r2 = core(b[0] as TenseId, f2, ctx.voice, cl2, o2);
    const head: TokenSegment = { r: 'rep', t: spk + ' ' + (r.q ? 'asked if' : 'said that') };
    const inner = r2.segs.map(x => ({ r: x.r, t: x.t }));
    return finSegs([head].concat(inner), false);
  }

  return finSegs(r.segs, r.q);
}

export function gen(id: TenseId, form: SentenceForm, ctx: GenContext): string | null {
  const s = genSegs(id, form, ctx);
  if (!s) return null;
  return s
    .map((x, i) => (i && x.r !== 'p' && s[i - 1].t !== '\u201C' && x.t !== '\u201D' ? ' ' + x.t : x.t))
    .join('');
}

export function formulaSegs(id: TenseId, form: SentenceForm, voice: VoiceMode): TokenSegment[] {
  const passive = voice === 'passive';
  const neg = form === 'neg' || form === 'negint';
  const isQuestion = form === 'int' || form === 'negint';
  const lab = (t: string) =>
    ({ WILL: 'will', BE0: 'is/am/are', BE1: 'was/were', HAVE0: 'has/have' }[t] || t);
  const A = (t: string): TokenSegment => ({ r: 'aux', t });
  const NOT: TokenSegment = { r: 'not', t: 'not' };
  const S: TokenSegment = { r: passive ? 'obj' : 'sub', t: passive ? 'Obj' : 'Sub' };
  const tail: TokenSegment[] = passive
    ? [{ r: 'by', t: 'by' }, { r: 'sub', t: 'Sub' }]
    : [{ r: 'obj', t: 'Obj' }];

  if (PCONT.has(id)) {
    tail.push({ r: 'adv', t: 'since/for' });
  }

  let w: TokenSegment[];

  if (!passive && (id === 'ps' || id === 'pas')) {
    const aux = id === 'ps' ? 'do/does' : 'did';
    const mv: TokenSegment = { r: 'verb', t: id === 'ps' ? 'V1 (+s/es)' : 'V2' };
    const v1: TokenSegment = { r: 'verb', t: 'V1' };
    if (!neg && !isQuestion) w = [S, mv];
    else if (neg && !isQuestion) w = [S, A(aux), NOT, v1];
    else if (!neg && isQuestion) w = [A(aux), S, v1];
    else w = [A(aux), S, NOT, v1];
  } else {
    const spec = passive ? PASS[id] : ACT[id];
    const labels = spec.aux.map(lab);
    const mv: TokenSegment = {
      r: 'verb',
      t: ({ V1: 'V1', V2: 'V2', V3: 'V3', ING: 'V-ing' } as Record<string, string>)[spec.main]
    };
    const a1 = A(labels[0]);
    const restAux = labels.slice(1).map(A);
    if (!neg && !isQuestion) w = [S, a1].concat(restAux, [mv]);
    else if (neg && !isQuestion) w = [S, a1, NOT].concat(restAux, [mv]);
    else if (!neg && isQuestion) w = [a1, S].concat(restAux, [mv]);
    else w = [a1, S, NOT].concat(restAux, [mv]);
  }

  w = w.concat(tail);
  if (isQuestion) w.push({ r: 'p', t: '?' });
  return w;
}
