import { describe, it, expect } from 'vitest';
import {
  parseSentence,
  buildState,
  gen,
  genSegs,
  formulaSegs,
  TENSES,
  FORMS,
  VERBS,
  lemmaOf,
  regPast,
  ingForm,
  thirdS
} from './grammarEngine';
import { makeUrCtx, urTranslate } from './translationEngine';

describe('Grammar Engine - Verb Morphology', () => {
  it('correctly derives regular past, ing, and 3rd person singular forms', () => {
    expect(regPast('play')).toBe('played');
    expect(regPast('like')).toBe('liked');
    expect(regPast('study')).toBe('studied');
    expect(regPast('stop')).toBe('stopped');

    expect(ingForm('play')).toBe('playing');
    expect(ingForm('make')).toBe('making');
    expect(ingForm('die')).toBe('dying');
    expect(ingForm('stop')).toBe('stopping');
    expect(VERBS['run'].ing).toBe('running');

    expect(thirdS('eat')).toBe('eats');
    expect(thirdS('go')).toBe('goes');
    expect(thirdS('have')).toBe('has');
    expect(thirdS('watch')).toBe('watches');
  });

  it('correctly recognizes lemmas of irregular and inflected verbs', () => {
    expect(lemmaOf('eat')).toBe('eat');
    expect(lemmaOf('eats')).toBe('eat');
    expect(lemmaOf('goes')).toBe('go');
    expect(lemmaOf('has')).toBe('have');
    expect(lemmaOf('studies')).toBe('study');
  });
});

describe('Grammar Engine - Sentence Parsing', () => {
  it('parses the original default example: "I eat a burger in KFC."', () => {
    const res = parseSentence('I eat a burger in KFC.');
    expect('error' in res).toBe(false);
    if ('error' in res) return;

    expect(res.subj).toBe('I');
    expect(res.verbTok).toBe('eat');
    expect(res.rest).toBe('a burger in KFC');
    expect(res.person).toBe('I');
    expect(res.clause.obj).toBe('a burger');
    expect(res.clause.adv).toBe('in KFC');
  });

  it('handles 3rd person singular and plural subjects', () => {
    const sheRes = parseSentence('She plays cricket in the park.');
    expect('error' in sheRes).toBe(false);
    if ('error' in sheRes) return;
    expect(sheRes.person).toBe('she');

    const theyRes = parseSentence('They read a book.');
    expect('error' in theyRes).toBe(false);
    if ('error' in theyRes) return;
    expect(theyRes.person).toBe('they');
  });

  it('rejects invalid or unsupported inputs', () => {
    expect(parseSentence('')).toEqual({ error: 'empty' });
    expect(parseSentence('hello')).toEqual({ error: 'short' });
    expect(parseSentence('I am eating a burger.')).toEqual({ error: 'unsupported' });
    expect(parseSentence('Do you eat?')).toEqual({ error: 'unsupported' });
  });
});

describe('Grammar Engine - All 12 Tenses Generation', () => {
  it('generates accurate 12 tense sentences for "I eat a burger in KFC."', () => {
    const parsed = parseSentence('I eat a burger in KFC.');
    if ('error' in parsed) throw new Error('Parse failed');

    const opts = { speaker: 'he' as const, since: 'since morning' };
    const ctx = { clause: parsed.clause, voice: 'active' as const, speech: 'normal' as const, opts };

    // Present Simple
    expect(gen('ps', 'pos', ctx)).toBe('I eat a burger in KFC.');
    expect(gen('ps', 'neg', ctx)).toBe('I do not eat a burger in KFC.');
    expect(gen('ps', 'int', ctx)).toBe('Do I eat a burger in KFC?');
    expect(gen('ps', 'negint', ctx)).toBe('Do I not eat a burger in KFC?');

    // Present Continuous
    expect(gen('pc', 'pos', ctx)).toBe('I am eating a burger in KFC.');

    // Present Perfect
    expect(gen('pp', 'pos', ctx)).toBe('I have eaten a burger in KFC.');

    // Present Perfect Continuous
    expect(gen('ppc', 'pos', ctx)).toBe('I have been eating a burger in KFC since morning.');

    // Past Simple
    expect(gen('pas', 'pos', ctx)).toBe('I ate a burger in KFC.');
    expect(gen('pas', 'neg', ctx)).toBe('I did not eat a burger in KFC.');

    // Past Continuous
    expect(gen('pac', 'pos', ctx)).toBe('I was eating a burger in KFC.');

    // Past Perfect
    expect(gen('pap', 'pos', ctx)).toBe('I had eaten a burger in KFC.');

    // Future Simple
    expect(gen('fs', 'pos', ctx)).toBe('I will eat a burger in KFC.');
  });

  it('supports 3rd person singular verb agreement', () => {
    const parsed = parseSentence('He eats a burger.');
    if ('error' in parsed) throw new Error('Parse failed');

    const opts = { speaker: 'he' as const };
    const ctx = { clause: parsed.clause, voice: 'active' as const, speech: 'normal' as const, opts };

    expect(gen('ps', 'pos', ctx)).toBe('He eats a burger.');
    expect(gen('ps', 'neg', ctx)).toBe('He does not eat a burger.');
    expect(gen('ps', 'int', ctx)).toBe('Does he eat a burger?');
    expect(gen('pc', 'pos', ctx)).toBe('He is eating a burger.');
    expect(gen('pp', 'pos', ctx)).toBe('He has eaten a burger.');
    expect(gen('pas', 'pos', ctx)).toBe('He ate a burger.');
  });
});

describe('Grammar Engine - Voice and Speech Transformations', () => {
  it('generates Passive voice correctly', () => {
    const parsed = parseSentence('I eat a burger in KFC.');
    if ('error' in parsed) throw new Error('Parse failed');

    const opts = { speaker: 'he' as const, since: 'since morning' };
    const ctx = { clause: parsed.clause, voice: 'passive' as const, speech: 'normal' as const, opts };

    // Present Simple passive: "a burger is eaten by me in KFC."
    expect(gen('ps', 'pos', ctx)).toBe('A burger is eaten by me in KFC.');
    expect(gen('pc', 'pos', ctx)).toBe('A burger is being eaten by me in KFC.');
    expect(gen('pas', 'pos', ctx)).toBe('A burger was eaten by me in KFC.');
    expect(gen('fs', 'pos', ctx)).toBe('A burger will be eaten by me in KFC.');
  });

  it('generates Direct and Indirect speech', () => {
    const parsed = parseSentence('I eat a burger in KFC.');
    if ('error' in parsed) throw new Error('Parse failed');

    const opts = { speaker: 'he' as const };
    const directCtx = { clause: parsed.clause, voice: 'active' as const, speech: 'direct' as const, opts };
    expect(gen('ps', 'pos', directCtx)).toBe('He said, \u201CI eat a burger in KFC.\u201D');

    const indirectCtx = { clause: parsed.clause, voice: 'active' as const, speech: 'indirect' as const, opts };
    // Backshift from ps to pas: "He said that he ate a burger in KFC."
    expect(gen('ps', 'pos', indirectCtx)).toBe('He said that he ate a burger in KFC.');
  });
});

describe('Translation Engine - Urdu and Hindi Generation', () => {
  it('translates default sentence into Urdu', () => {
    const parsed = parseSentence('I eat a burger in KFC.');
    if ('error' in parsed) throw new Error('Parse failed');

    const urCtx = makeUrCtx(parsed, { speaker: 'he', speakerG: 'm' });
    const urPS = urTranslate(urCtx, 'ps', 'pos', 'active', 'normal', 'ur');
    expect(urPS).toContain('برگر');
    expect(urPS).toContain('کھاتا ہوں');
  });

  it('translates default sentence into Hindi', () => {
    const parsed = parseSentence('I eat a burger in KFC.');
    if ('error' in parsed) throw new Error('Parse failed');

    const hiCtx = makeUrCtx(parsed, { speaker: 'he', speakerG: 'm' });
    const hiPS = urTranslate(hiCtx, 'ps', 'pos', 'active', 'normal', 'hi');
    expect(hiPS).toContain('बर्गर');
    expect(hiPS).toContain('खाता हूँ');
  });

  it('respects translation overrides in Urdu and Hindi', () => {
    const parsed = parseSentence('I eat a burger in KFC.');
    if ('error' in parsed) throw new Error('Parse failed');

    const urCtx = makeUrCtx(parsed, {
      speaker: 'he',
      speakerG: 'm',
      ov: {
        ur: { obj: 'زنگر برگر' },
        hi: { obj: 'ज़िंगर बर्गर' }
      }
    });

    const urPS = urTranslate(urCtx, 'ps', 'pos', 'active', 'normal', 'ur');
    expect(urPS).toContain('زنگر برگر');

    const hiPS = urTranslate(urCtx, 'ps', 'pos', 'active', 'normal', 'hi');
    expect(hiPS).toContain('ज़िंगर बर्गर');
  });

  it('correctly handles intransitive verbs requiring object for passive voice', () => {
    const parsed = parseSentence('He sleeps at night.');
    if ('error' in parsed) throw new Error('Parse failed');

    const opts = { speaker: 'he' as const };
    const ctx = { clause: parsed.clause, voice: 'passive' as const, speech: 'normal' as const, opts };

    // Intransitive verb without object cannot form passive voice
    expect(gen('ps', 'pos', ctx)).toBeNull();
  });
});
