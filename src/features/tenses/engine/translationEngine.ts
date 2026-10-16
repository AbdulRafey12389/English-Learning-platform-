import {
  TenseId,
  SentenceForm,
  VoiceMode,
  SpeechMode,
  ParseState,
  TranslationContext,
  TranslationPartsOverride
} from '../types';

import {
  UV,
  NOUNS,
  ADJS,
  PLACES,
  TIMES,
  NAMES,
  NUMS,
  SING_S2,
  LG
} from '../data/translationData';

export function urPerf(s: string): [string, string, string, string] {
  const sp: Record<string, [string, string, string, string]> = {
    'کر': ['کیا', 'کی', 'کیے', 'کیں'],
    'لے': ['لیا', 'لی', 'لیے', 'لیں'],
    'دے': ['دیا', 'دی', 'دیے', 'دیں'],
    'جا': ['گیا', 'گئی', 'گئے', 'گئیں'],
    'پی': ['پیا', 'پی', 'پیے', 'پیں'],
    'ہو': ['ہوا', 'ہوئی', 'ہوئے', 'ہوئیں']
  };
  if (sp[s]) return sp[s];
  if (s.endsWith('ا')) {
    const b = s.slice(0, -1);
    return [b + 'ایا', b + 'ائی', b + 'ائے', b + 'ائیں'];
  }
  if (s.endsWith('و')) {
    return [s + 'یا', s + 'ئی', s + 'ئے', s + 'ئیں'];
  }
  return [s + 'ا', s + 'ی', s + 'ے', s + 'یں'];
}

export function hiPerf(s: string): [string, string, string, string] {
  const sp: Record<string, [string, string, string, string]> = {
    'कर': ['किया', 'की', 'किए', 'कीं'],
    'ले': ['लिया', 'ली', 'लिए', 'लीं'],
    'दे': ['दिया', 'दी', 'दिए', 'दीं'],
    'जा': ['गया', 'गई', 'गए', 'गईं'],
    'पी': ['पिया', 'पी', 'पिए', 'पीं'],
    'हो': ['हुआ', 'हुई', 'हुए', 'हुईं']
  };
  if (sp[s]) return sp[s];
  if (s.endsWith('ा')) {
    const b = s.slice(0, -1);
    return [b + 'ाया', b + 'ाई', b + 'ाए', b + 'ाईं'];
  }
  if (s.endsWith('ो')) {
    return [s + 'या', s + 'ई', s + 'ए', s + 'ईं'];
  }
  return [s + 'ा', s + 'ी', s + 'े', s + 'ीं'];
}

export function urHabStem(s: string): string {
  return s === 'لے' ? 'لی' : s === 'دے' ? 'دی' : s;
}

export function urSubjn(s: string): [string, string, string, string] {
  // [I, 3sg, tum, plural]
  if (s === 'لے') return ['لوں', 'لے', 'لو', 'لیں'];
  if (s === 'دے') return ['دوں', 'دے', 'دو', 'دیں'];
  if (s === 'پی') return ['پیوں', 'پیے', 'پیو', 'پئیں'];
  if (s.endsWith('ا') || s.endsWith('و')) return [s + 'ؤں', s + 'ئے', s + 'ؤ', s + 'ئیں'];
  return [s + 'وں', s + 'ے', s + 'و', s + 'یں'];
}

export function hiSubjn(s: string): [string, string, string, string] {
  if (s === 'ले') return ['लूँ', 'ले', 'लो', 'लें'];
  if (s === 'दे') return ['दूँ', 'दे', 'दो', 'दें'];
  if (s === 'पी') return ['पीऊँ', 'पिए', 'पियो', 'पिएँ'];
  if (s.endsWith('ा') || s.endsWith('ो')) return [s + 'ऊँ', s + 'ए', s + 'ओ', s + 'एँ'];
  return [s + 'ूँ', s + 'े', s + 'ो', s + 'ें'];
}

export const GI: Record<string, number> = { ms: 0, fs: 1, mp: 2, fp: 3 };

export interface VerbFormPack {
  pre: string;
  prefAgree: (g: string, n: string) => string;
  perf: [string, string, string, string];
  hab: string[];
  prog: string[];
  subj: [string, string, string, string];
  flags: string;
}

export function verbForms(lem: string | null, lang: 'ur' | 'hi'): VerbFormPack | null {
  if (!lem) return null;
  const e = UV[lem];
  if (!e) return null;
  const raw = lang === 'ur' ? e.ur : e.hi;
  const parts = raw.split(' ');
  const core = parts.pop() || '';
  const pre = parts.join(' ');
  const L = LG[lang];
  const perf = lang === 'ur' ? urPerf(core) : hiPerf(core);
  const habS = lang === 'ur' ? urHabStem(core) : core;
  const suf = lang === 'ur' ? ['تا', 'تی', 'تے', 'تی'] : ['ता', 'ती', 'ते', 'ती'];
  const hab = suf.map(x => habS + x);
  const prog = [
    core + ' ' + L.rah.ms,
    core + ' ' + L.rah.fs,
    core + ' ' + L.rah.mp,
    core + ' ' + L.rah.fp
  ];
  const subj = lang === 'ur' ? urSubjn(core) : hiSubjn(core);

  const prefAgree = (g: string, n: string) => {
    if (!e.f.includes('a') || !pre) return pre;
    const a = lang === 'ur' ? ['ا', 'ی', 'ے'] : ['ा', 'ी', 'े'];
    const base = pre.slice(0, -1);
    return base + (g === 'f' ? a[1] : n === 'p' ? a[2] : a[0]);
  };

  return { pre, prefAgree, perf, hab, prog, subj, flags: e.f };
}

export function gnKey(g: string, n: string): string {
  return (g === 'f' ? 'f' : 'm') + (n === 'p' ? 'p' : 's');
}

export function isPluralWord(k: string): boolean {
  return /s$/.test(k) && !/(ss|us|is|as|ics)$/.test(k) && !SING_S2.has(k) && k.length > 3;
}

export function lookupNoun(w: string, li: number): { t: string; g: string; pl: boolean } | null {
  const k = w.toLowerCase();
  const e = NOUNS[k];
  if (e) return { t: e[li], g: e[3], pl: isPluralWord(k) };
  const cands: string[] = [];
  if (/ies$/.test(k)) cands.push(k.slice(0, -3) + 'y');
  if (/es$/.test(k)) cands.push(k.slice(0, -2));
  if (/s$/.test(k)) cands.push(k.slice(0, -1));
  for (const c of cands) {
    if (NOUNS[c]) {
      const x = NOUNS[c];
      return { t: x[li + 3] || x[li], g: x[3], pl: true };
    }
  }
  return null;
}

export function obl(text: string, g: string, n: string, lang: 'ur' | 'hi'): string {
  const last = lang === 'ur' ? 'ا' : 'ा';
  const rep = lang === 'ur' ? 'ے' : 'े';
  if (g === 'm' && n === 's' && text.endsWith(last)) {
    return text.slice(0, -1) + rep;
  }
  return text;
}

export function agreeAdj(a: string[], g: string, n: string, oblq: boolean, lang: 'ur' | 'hi'): string {
  const last = lang === 'ur' ? 'ا' : 'ा';
  if (a[3] !== '1') return a[LG[lang].i];
  const t = a[LG[lang].i];
  if (!t.endsWith(last)) return t;
  const b = t.slice(0, -1);
  if (g === 'f') return b + (lang === 'ur' ? 'ی' : 'ी');
  return n === 'p' || oblq ? b + (lang === 'ur' ? 'ے' : 'े') : t;
}

export interface NpResult {
  text: string;
  g: string;
  n: string;
  known: boolean;
  name?: boolean;
  marked?: boolean;
}

export function npTrans(en: string, lang: 'ur' | 'hi', oblq: boolean): NpResult {
  const L = LG[lang];
  const li: number = L.i;
  en = (en || '').trim();
  if (!en) return { text: '', g: 'm', n: 's', known: true };
  const low = en.toLowerCase();
  if (L.objp[low]) return { text: L.objp[low], g: 'm', n: 's', known: true, marked: true };

  const co = en.split(/\s+(?:and|&)\s+/i);
  if (co.length > 1) {
    const ps = co.map(x => npTrans(x, lang, oblq));
    return {
      text: ps.map(p => p.text).join(' ' + L.aur + ' '),
      g: ps[0].g,
      n: 'p',
      known: ps.every(p => p.known)
    };
  }

  const toks = en.split(/\s+/);
  const nm = NAMES[low];
  if (nm) return { text: nm[li], g: nm[3], n: 's', known: true, name: true };

  // head
  let hi = toks.length - 1;
  let head: string | null = null;
  let ent: string[] | null = null;
  if (toks.length >= 2) {
    const two = (toks[hi - 1] + ' ' + toks[hi]).toLowerCase();
    if (NOUNS[two]) {
      ent = NOUNS[two];
      head = two;
      hi = hi - 1;
    }
  }
  if (!ent) {
    const k = toks[hi].toLowerCase();
    head = k;
  }

  let t = '';
  let g = 'm';
  let pl = false;
  let known = true;

  if (ent) {
    t = ent[li];
    g = ent[3];
  } else if (head) {
    const r = lookupNoun(head, li);
    if (r) {
      t = r.t;
      g = r.g;
      pl = r.pl;
    } else {
      const pn = NAMES[head];
      if (pn) {
        t = pn[li];
        g = pn[3];
      } else {
        t = toks[toks.length - 1];
        known = false;
        pl = isPluralWord(head);
      }
    }
  }

  // modifiers before head
  const mods = toks.slice(0, hi);
  let n = pl ? 'p' : 's';
  const pre: (string | { poss: string })[] = [];
  const adjsList: string[][] = [];
  let numPl = false;

  mods.forEach(w => {
    const k = w.toLowerCase();
    if (k === 'the') return;
    if (L.det[k] !== undefined) {
      if (k === 'a' || k === 'an') {
        pre.push(L.det[k]);
      } else {
        pre.push(L.det[k]);
        if (k === 'these' || k === 'those' || k === 'many') numPl = true;
      }
      return;
    }
    if (NUMS[k]) {
      pre.push(NUMS[k][li - 1]);
      if (k !== 'one') numPl = true;
      return;
    }
    if (L.poss[k]) {
      pre.push({ poss: k });
      return;
    }
    if (ADJS[k]) {
      adjsList.push(ADJS[k]);
      return;
    }
    pre.push(w);
    known = false;
  });

  if (numPl && n === 's') {
    n = 'p';
    const x = ent || (head ? NOUNS[head] : null);
    if (x && x[li + 3]) t = x[li + 3];
  }

  const out = pre.map(p => {
    if (typeof p === 'string') return p;
    const f = L.poss[p.poss];
    return g === 'f' ? f[1] : n === 'p' || oblq ? f[2] : f[0];
  });

  adjsList.forEach(a => out.push(agreeAdj(a, g, n, oblq, lang)));
  out.push(oblq ? obl(t, g, n, lang) : t);
  return { text: out.join(' '), g, n, known };
}

export function prepPhrase(prep: string, npEn: string, lang: 'ur' | 'hi'): { text: string; known: boolean } {
  const L = LG[lang];
  const li = L.i;
  const key = npEn.toLowerCase().replace(/^(the|a|an)\s+/, '');
  let t = '';
  let known = true;
  let kind = 'o';

  if (PLACES[key]) {
    t = PLACES[key][li];
    kind = PLACES[key][3];
  } else if (TIMES[key]) {
    t = TIMES[key][li];
  } else {
    const r = npTrans(npEn, lang, true);
    t = r.text;
    known = r.known;
  }

  if (prep === 'to') {
    return { text: kind === 'p' ? t : t + ' ' + L.post.to, known };
  }

  let post = L.post[prep];
  if (prep === 'at' && L.atIn.includes(key)) post = L.post.in;
  if (prep === 'in' && kind === 'p' && key === 'home') post = L.post.in;
  return { text: t + ' ' + post, known };
}

export function advTrans(en: string, lang: 'ur' | 'hi'): { text: string; known: boolean } {
  const L = LG[lang];
  const li = L.i;
  const toks = (en || '').trim().split(/\s+/).filter(Boolean);
  const out: { t: string; time: boolean }[] = [];
  let known = true;
  let i = 0;

  const isTimeAt = (j: number) => {
    for (let len = Math.min(4, toks.length - j); len >= 1; len--) {
      if (TIMES[toks.slice(j, j + len).join(' ').toLowerCase()]) return len;
    }
    return 0;
  };

  while (i < toks.length) {
    const tl = isTimeAt(i);
    if (tl && !(L.post[toks[i].toLowerCase()] !== undefined && tl === 1 && toks[i].toLowerCase() !== 'since')) {
      out.push({ t: TIMES[toks.slice(i, i + tl).join(' ').toLowerCase()][li], time: true });
      i += tl;
      continue;
    }
    const w = toks[i].toLowerCase();
    if (L.post[w] !== undefined) {
      let j = i + 1;
      const np: string[] = [];
      while (j < toks.length) {
        if (L.post[toks[j].toLowerCase()] !== undefined) break;
        if (np.length && isTimeAt(j)) break;
        np.push(toks[j]);
        j++;
      }
      const r = prepPhrase(w, np.join(' '), lang);
      out.push({ t: r.text, time: w === 'since' });
      known = known && r.known;
      i = j;
      continue;
    }
    const free: string[] = [];
    while (i < toks.length && L.post[toks[i].toLowerCase()] === undefined && !isTimeAt(i)) {
      free.push(toks[i]);
      i++;
    }
    if (free.length) {
      const r = npTrans(free.join(' '), lang, false);
      out.push({ t: r.text, time: false });
      known = known && r.known;
    }
  }

  const ordered = out.filter(x => x.time).concat(out.filter(x => !x.time));
  return { text: ordered.map(x => x.t).join(' '), known };
}

export function nameTrans(en: string, lang: 'ur' | 'hi'): { text: string; g: string; n: string; known: boolean } {
  const li = LG[lang].i;
  const parts = en.split(/\s+(?:and|&)\s+/i);
  const res = parts.map(p => {
    const k = p.trim().toLowerCase();
    if (NAMES[k]) return { t: NAMES[k][li], g: NAMES[k][3], known: true };
    const r = npTrans(p.trim(), lang, false);
    return { t: r.text, g: r.g, known: r.known };
  });
  return {
    text: res.map(r => r.t).join(' ' + LG[lang].aur + ' '),
    g: res[0].g,
    n: parts.length > 1 ? 'p' : 's',
    known: res.every(r => r.known)
  };
}

export interface ResolvedParts {
  subj: { text: string; g: string; n: string; known: boolean };
  obj: { text: string; g: string; n: string; known: boolean; marked?: boolean } | null;
  adv: { text: string; known: boolean };
  since: { text: string; known: boolean };
}

export function autoParts(ctx: TranslationContext, lang: 'ur' | 'hi'): ResolvedParts {
  const L = LG[lang];
  let subj = { text: '', g: 'm', n: 's', known: true };
  if (ctx.person === 'sg' || ctx.person === 'pl') {
    subj = nameTrans(ctx.subjEn, lang);
    if (ctx.person === 'pl') subj.n = 'p';
  }
  let obj: { text: string; g: string; n: string; known: boolean; marked?: boolean } | null = null;
  let adv = { text: '', known: true };

  if (ctx.objEn) {
    const r = npTrans(ctx.objEn, lang, false);
    obj = { text: r.text, g: r.g, n: r.n, known: r.known, marked: !!r.marked };
  }

  const advEn = ctx.advEn || '';
  const advR = advTrans(advEn, lang);
  adv = { text: advR.text, known: advR.known };

  if (ctx.recipient && L.objp[ctx.recipient.toLowerCase()]) {
    adv.text = (L.objp[ctx.recipient.toLowerCase()] + ' ' + adv.text).trim();
  }

  const since = ctx.sinceEn ? advTrans(ctx.sinceEn, lang) : { text: '', known: true };
  return { subj, obj, adv, since };
}

export function resolveParts(ctx: TranslationContext, lang: 'ur' | 'hi'): ResolvedParts {
  const a = autoParts(ctx, lang);
  const ov: TranslationPartsOverride = (ctx.ov && ctx.ov[lang]) || {};
  if (ov.subj) a.subj.text = ov.subj;
  if (ov.adv !== undefined && ov.adv !== null && ov.adv !== '') a.adv.text = ov.adv;
  if (a.obj && ov.obj) a.obj.text = ov.obj;
  if (a.obj && ctx.objG && ctx.objG !== 'auto') a.obj.g = ctx.objG;
  if (a.obj && ctx.objN && ctx.objN !== 'auto') a.obj.n = ctx.objN;
  if (ctx.subjG && ctx.subjG !== 'auto') a.subj.g = ctx.subjG;
  if (ov.since) a.since.text = ov.since;
  return a;
}

export const PCONT_IDS = new Set(['ppc', 'papc', 'fpc']);
export const PIDX: Record<string, number> = { I: 0, sg: 1, he: 1, she: 1, it: 1, you: 2, we: 3, they: 3, pl: 3 };

export function auxKey(p: string): string {
  return p === 'I' ? 'I' : p === 'you' ? 'you' : p === 'we' || p === 'they' || p === 'pl' ? 'pl' : 'sg';
}

export function subjGN(ctx: TranslationContext, P: ResolvedParts): [string, string] {
  const p = ctx.person;
  const sg = ctx.speakerG === 'f' ? 'f' : 'm';
  if (p === 'I') return ['m', 's'].map((x, i) => (i ? x : sg)) as [string, string];
  if (p === 'we' || p === 'you') return [sg, 'p'];
  if (p === 'they') return ['m', 'p'];
  if (p === 'he' || p === 'it') return ['m', 's'];
  if (p === 'she') return ['f', 's'];
  return [P.subj.g || 'm', P.subj.n === 'p' ? 'p' : 's'];
}

export function urCore(
  ctx: TranslationContext,
  id: TenseId,
  form: SentenceForm,
  voice: VoiceMode,
  lang: 'ur' | 'hi',
  P: ResolvedParts
): { text: string; q: boolean } | null {
  const L = LG[lang];
  const vf = verbForms(ctx.lem, lang);
  if (!vf) return null;

  const neg = form === 'neg' || form === 'negint';
  const isQuestion = form === 'int' || form === 'negint';
  const p = ctx.person;
  const ak = auxKey(p);
  const [sg, sn] = subjGN(ctx, P);
  const sk = gnKey(sg, sn);
  const adv = [P.adv.text, P.since && PCONT_IDS.has(id) ? P.since.text : ''].filter(Boolean);
  const words: string[] = [];
  const N = neg ? L.neg : '';
  const isPron = !!L.subj[p] && p !== 'sg' && p !== 'pl';
  const nomT = isPron ? L.subj[p] + (ctx.qual ? L.qual[p] || '' : '') : P.subj.text;
  const ergT = isPron ? L.erg[p] : P.subj.text + L.ergN;
  const agentT = isPron ? L.agent[p] : P.subj.text + L.agentN;

  if (voice === 'passive') {
    if (!P.obj) return null;
    const og = P.obj.marked ? 'm' : P.obj.g;
    const on = P.obj.marked ? 's' : P.obj.n;
    const ok = gnKey(og, on);
    const oi = GI[ok];
    const pi = ok === 'fp' ? 1 : oi;
    const part = vf.perf[pi];
    const pre = vf.prefAgree(og, on);
    const presA = on === 'p' ? L.presAux.pl : L.presAux.sg;
    const futA = L.futAux[on === 'p' ? 'pl' : 'sg'][og === 'f' ? 'f' : 'm'];
    const gayaA = ok === 'fp' ? L.gayaF : L.gaya[ok];
    const jaS = lang === 'ur' ? 'جا' : 'जा';
    const prog = jaS + ' ' + L.rah[ok];
    let tailW: string[] = [];

    switch (id) {
      case 'ps':
        tailW = [part, L.jaHab[ok], presA];
        break;
      case 'pc':
      case 'ppc':
        tailW = [part, prog, presA];
        break;
      case 'pp':
        tailW = [part, gayaA, presA];
        break;
      case 'pas':
        tailW = [part, L.gaya[ok]];
        break;
      case 'pac':
      case 'papc':
        tailW = [part, prog, L.pastAux[ok]];
        break;
      case 'pap':
        tailW = [part, gayaA, L.pastAux[ok]];
        break;
      case 'fs':
        tailW = [part, L.jaFut[ok]];
        break;
      case 'fc':
      case 'fpc':
        tailW = [part, prog, futA];
        break;
      case 'fp':
        tailW = [part, gayaA, futA];
        break;
    }

    words.push(...adv, P.obj.text, agentT);
    if (pre) words.push(pre);
    if (N) words.push(N);
    words.push(...tailW);
  } else {
    const pObj = P.obj;
    const hasObj = !!pObj;
    const erg = vf.flags.includes('t') && ['pas', 'pp', 'pap', 'fp'].includes(id);
    const og = pObj && !pObj.marked ? pObj.g : 'm';
    const on = pObj && !pObj.marked ? pObj.n : 's';
    const ok = gnKey(og, on);
    const ag = erg ? [og, on] : [sg, sn];
    const ak2 = erg ? ok : sk;
    const idx = GI[ak2];
    const pre = vf.prefAgree(ag[0], ag[1]);
    const sIdx = GI[sk];
    const pastS = L.pastAux[sk];
    const pastA = L.pastAux[ak2];
    const presS = L.presAux[ak];
    const presA = on === 'p' ? L.presAux.pl : L.presAux.sg;
    const fS = L.futAux[ak][sg === 'f' ? 'f' : 'm'];
    const fA = L.futAux[on === 'p' ? 'pl' : 'sg'][og === 'f' ? 'f' : 'm'];
    let tailW: string[] = [];

    switch (id) {
      case 'ps':
        tailW = [vf.hab[sIdx], presS];
        break;
      case 'pc':
      case 'ppc':
        tailW = [vf.prog[sIdx], presS];
        break;
      case 'pp':
        tailW = erg ? [vf.perf[idx], presA] : [vf.perf[sIdx], presS];
        break;
      case 'pas':
        tailW = [vf.perf[idx]];
        break;
      case 'pac':
      case 'papc':
        tailW = [vf.prog[sIdx], pastS];
        break;
      case 'pap':
        tailW = [vf.perf[idx], pastA];
        break;
      case 'fs':
        tailW = [vf.subj[PIDX[p]] + L.futSp + L.gaa[ak][sg === 'f' ? 'f' : 'm']];
        break;
      case 'fc':
      case 'fpc':
        tailW = [vf.prog[sIdx], fS];
        break;
      case 'fp':
        tailW = erg ? [vf.perf[idx], fA] : [vf.perf[sIdx], fS];
        break;
    }

    words.push(erg ? ergT : nomT, ...adv);
    if (pObj) words.push(pObj.text);
    if (pre) words.push(pre);
    if (N) words.push(N);
    words.push(...tailW);
  }

  return { text: words.filter(Boolean).join(' '), q: isQuestion };
}

export function shiftCtx(ctx: TranslationContext): TranslationContext {
  const sp = ctx.speaker === 'she' ? 'she' : 'he';
  const map: Record<string, string> = {
    I: sp,
    we: 'they',
    you: 'I',
    they: 'they',
    he: 'he',
    she: 'she',
    it: 'it'
  };
  const c: TranslationContext = { ...ctx };
  if (map[ctx.person]) {
    c.person = map[ctx.person];
    if (ctx.person === 'you') c.speakerG = 'm';
  }
  return c;
}

export function urTranslate(
  ctx: TranslationContext,
  id: TenseId,
  form: SentenceForm,
  voice: VoiceMode,
  speech: SpeechMode,
  lang: 'ur' | 'hi'
): string | null {
  const L = LG[lang];
  const comma = lang === 'ur' ? '،' : ',';
  const c0 = speech === 'indirect' ? shiftCtx(ctx) : ctx;
  const P = resolveParts(c0, lang);
  const r = urCore(c0, id, form, voice, lang, P);
  if (!r) return null;

  const body = (r.q ? L.ask + ' ' : '') + r.text;
  if (speech === 'direct') {
    return (
      L.hesaid +
      ' ' +
      (r.q ? L.askv : L.say) +
      comma +
      ' ' +
      L.qo +
      body +
      (r.q ? L.qm : L.end) +
      L.qc
    );
  }
  if (speech === 'indirect') {
    return L.hesaid + ' ' + (r.q ? L.askv : L.say) + ' ' + L.that + ' ' + body + L.end;
  }
  return body + (r.q ? L.qm : L.end);
}

export function makeUrCtx(
  state: ParseState,
  o: {
    speaker?: 'he' | 'she';
    speakerG?: 'm' | 'f';
    qual?: boolean;
    objG?: string;
    objN?: string;
    subjG?: string;
    since?: string;
    ov?: { ur?: TranslationPartsOverride; hi?: TranslationPartsOverride };
  }
): TranslationContext {
  const cl = state.clause;
  const ctx: TranslationContext = {
    person: state.person,
    subjEn: state.subj,
    lem: state.lem,
    objEn: cl.retained ? cl.retained : cl.obj,
    advEn: cl.adv,
    recipient: cl.retained ? cl.obj : null,
    sinceEn: o.since || '',
    speaker: o.speaker || 'he',
    speakerG: o.speakerG || 'm',
    qual: o.qual !== false,
    objG: o.objG || 'auto',
    objN: o.objN || 'auto',
    subjG: o.subjG || 'auto',
    ov: o.ov || {}
  };
  if (!cl.obj && !cl.retained) ctx.objEn = '';
  return ctx;
}

const gcache: Record<string, string> = {};
export async function gtrans(text: string, lang: 'ur' | 'hi'): Promise<string> {
  const key = lang + '|' + text;
  if (gcache[key]) return gcache[key];
  const url =
    'https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=' +
    lang +
    '&dt=t&q=' +
    encodeURIComponent(text);
  const r = await fetch(url);
  if (!r.ok) throw new Error('net');
  const j = await r.json();
  const t = j[0].map((x: any) => x[0]).join('');
  gcache[key] = t;
  return t;
}
