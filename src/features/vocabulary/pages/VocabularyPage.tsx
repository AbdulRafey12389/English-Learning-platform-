import React, { useState, useMemo } from 'react';
import {
  Volume2,
  Bookmark,
  Search,
  Sparkles,
  Layers,
  ArrowRight,
  Repeat,
  CheckCircle,
  HelpCircle,
  RotateCw
} from 'lucide-react';
import { VERBS, VerbEntry } from '@/features/tenses/engine/grammarEngine';
import { UV, NOUNS } from '@/features/tenses/data/translationData';
import { useLearningState } from '@/context/LearningStateContext';

export const VocabularyPage: React.FC = () => {
  const { savedWords, saveWord, removeWord, isWordSaved } = useLearningState();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'verbs' | 'nouns'>('all');
  const [isFlashcardMode, setIsFlashcardMode] = useState(false);
  const [flashcardIndex, setFlashcardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  // Generate a list of curated vocabulary items from built-in dictionaries
  const vocabList = useMemo(() => {
    const list: {
      id: string;
      word: string;
      category: 'verb' | 'noun';
      meaningUrdu: string;
      meaningHindi: string;
      v2?: string;
      v3?: string;
      ing?: string;
      gender?: string;
      example: string;
      level: string;
    }[] = [];

    // Add Verbs
    Object.entries(VERBS).forEach(([key, vVal], idx) => {
      const v = vVal as VerbEntry;
      const uv = UV[key];
      list.push({
        id: `v-${key}`,
        word: key,
        category: 'verb',
        meaningUrdu: v.ur || (uv ? uv.ur : '—'),
        meaningHindi: uv ? uv.hi : '—',
        v2: v.v2,
        v3: v.v3,
        ing: v.ing,
        example: `I ${key} everyday.`,
        level: idx < 20 ? 'A1' : idx < 50 ? 'A2' : 'B1'
      });
    });

    // Add Nouns
    Object.entries(NOUNS).slice(0, 30).forEach(([key, nVal]) => {
      const n = nVal as string[];
      list.push({
        id: `n-${key}`,
        word: key,
        category: 'noun',
        meaningUrdu: n[1] || '—',
        meaningHindi: n[2] || '—',
        gender: n[3] === 'm' ? 'Masculine' : 'Feminine',
        example: `The ${key} is on the table.`,
        level: 'A1'
      });
    });

    return list;
  }, []);

  // Filtered vocabulary list
  const filteredList = useMemo(() => {
    return vocabList.filter(item => {
      const matchesSearch =
        item.word.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.meaningUrdu.includes(searchQuery) ||
        item.meaningHindi.includes(searchQuery);

      const matchesCat =
        selectedCategory === 'all' ||
        (selectedCategory === 'verbs' && item.category === 'verb') ||
        (selectedCategory === 'nouns' && item.category === 'noun');

      return matchesSearch && matchesCat;
    });
  }, [vocabList, searchQuery, selectedCategory]);

  const handleSpeak = (text: string) => {
    try {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(text);
        u.lang = 'en-US';
        window.speechSynthesis.speak(u);
      }
    } catch (e) {
      console.warn('Speech synthesis unavailable', e);
    }
  };

  const wordOfTheDay = vocabList[0]; // "eat"

  const currentFlashcard = filteredList[flashcardIndex] || vocabList[0];

  const handleNextFlashcard = () => {
    setIsFlipped(false);
    setFlashcardIndex(prev => (prev + 1) % (filteredList.length || 1));
  };

  const handlePrevFlashcard = () => {
    setIsFlipped(false);
    setFlashcardIndex(prev => (prev - 1 + (filteredList.length || 1)) % (filteredList.length || 1));
  };

  return (
    <div className="space-y-8 max-w-6xl mx-auto pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-display font-extrabold text-fg tracking-tight">
            Vocabulary & Verb Forms
          </h1>
          <p className="text-sm text-muted mt-1">
            Build your English vocabulary with authentic Urdu and Hindi meanings, conjugations, and audio.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setIsFlashcardMode(!isFlashcardMode);
            setIsFlipped(false);
          }}
          className={`px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 transition-all ${
            isFlashcardMode
              ? 'bg-accent text-accent-fg shadow-md'
              : 'bg-surface border border-line text-fg hover:border-accent'
          }`}
        >
          <Repeat className="w-4 h-4" />
          <span>{isFlashcardMode ? 'Exit Flashcards' : 'Practice Flashcard Mode'}</span>
        </button>
      </div>

      {/* 1. Flashcard Mode (When Active) */}
      {isFlashcardMode ? (
        <div className="max-w-xl mx-auto space-y-6">
          <div className="flex items-center justify-between text-xs text-muted font-mono">
            <span>
              Card {flashcardIndex + 1} of {filteredList.length}
            </span>
            <span>Click card to reveal meaning</span>
          </div>

          <div
            onClick={() => setIsFlipped(!isFlipped)}
            className="w-full min-h-[320px] bg-surface border-2 border-line hover:border-accent rounded-3xl p-8 shadow-card flex flex-col justify-between items-center text-center cursor-pointer transition-all duration-300 transform perspective-1000"
          >
            <div className="w-full flex items-center justify-between">
              <span className="text-xs font-mono font-bold uppercase px-2.5 py-1 rounded-full bg-surface2 text-muted">
                {currentFlashcard.category} • {currentFlashcard.level}
              </span>
              <button
                type="button"
                onClick={e => {
                  e.stopPropagation();
                  handleSpeak(currentFlashcard.word);
                }}
                className="p-2 rounded-xl bg-surface2 text-muted hover:text-accent transition-colors"
                title="Pronounce"
              >
                <Volume2 className="w-4 h-4" />
              </button>
            </div>

            {/* Card Content Front / Back */}
            {!isFlipped ? (
              <div className="space-y-3 py-6">
                <h3 className="text-4xl font-display font-black text-fg tracking-tight">
                  {currentFlashcard.word}
                </h3>
                <p className="text-xs text-muted font-mono">Tap to flip & reveal translation</p>
              </div>
            ) : (
              <div className="space-y-4 py-4 animate-in fade-in duration-200">
                <div className="space-y-1">
                  <span className="text-2xl sm:text-3xl font-urdu text-accent block" dir="rtl">
                    {currentFlashcard.meaningUrdu}
                  </span>
                  <span className="text-xl sm:text-2xl font-hindi text-fg/80 block">
                    {currentFlashcard.meaningHindi}
                  </span>
                </div>

                {currentFlashcard.v2 && (
                  <div className="flex justify-center gap-2 font-mono text-xs text-muted pt-2 border-t border-line">
                    <span>V2: <b>{currentFlashcard.v2}</b></span>
                    <span>•</span>
                    <span>V3: <b>{currentFlashcard.v3}</b></span>
                    <span>•</span>
                    <span>V-ing: <b>{currentFlashcard.ing}</b></span>
                  </div>
                )}

                <p className="text-xs italic text-muted max-w-sm">"{currentFlashcard.example}"</p>
              </div>
            )}

            {/* Bottom Actions */}
            <div
              className="w-full flex items-center justify-between pt-4 border-t border-line text-xs"
              onClick={e => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => {
                  saveWord({
                    word: currentFlashcard.word,
                    meaningUrdu: currentFlashcard.meaningUrdu,
                    meaningHindi: currentFlashcard.meaningHindi,
                    level: currentFlashcard.level,
                    v2: currentFlashcard.v2,
                    v3: currentFlashcard.v3,
                    ing: currentFlashcard.ing,
                    status: 'learning'
                  });
                }}
                className={`font-semibold flex items-center gap-1.5 px-3 py-1.5 rounded-lg border transition-colors ${
                  isWordSaved(currentFlashcard.word)
                    ? 'bg-yellow/20 text-yellow border-yellow/30'
                    : 'bg-surface border-line text-muted hover:text-fg'
                }`}
              >
                <Bookmark className="w-3.5 h-3.5" />
                <span>{isWordSaved(currentFlashcard.word) ? 'Saved' : 'Save Word'}</span>
              </button>

              <button
                type="button"
                onClick={() => setIsFlipped(!isFlipped)}
                className="flex items-center gap-1.5 text-accent font-semibold hover:underline"
              >
                <RotateCw className="w-3.5 h-3.5" />
                <span>{isFlipped ? 'Show English' : 'Show Meaning'}</span>
              </button>
            </div>
          </div>

          {/* Flashcard Next/Previous Controls */}
          <div className="flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={handlePrevFlashcard}
              className="px-5 py-2.5 rounded-xl border border-line bg-surface text-fg text-sm font-bold hover:bg-surface2 transition-all cursor-pointer"
            >
              Previous Card
            </button>
            <button
              type="button"
              onClick={handleNextFlashcard}
              className="px-6 py-2.5 rounded-xl bg-accent text-accent-fg text-sm font-bold shadow-md hover:bg-accent/90 transition-all cursor-pointer"
            >
              Next Card
            </button>
          </div>
        </div>
      ) : (
        <>
          {/* 2. Word of the Day Hero Card */}
          <div className="chalkboard-bg text-chalk p-6 sm:p-7 rounded-2xl relative shadow-xl overflow-hidden">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-3">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-yellow/20 text-yellow text-xs font-mono font-bold uppercase tracking-wider">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Word of the Day</span>
                </div>

                <div className="flex items-center gap-3">
                  <h2 className="text-3xl sm:text-4xl font-display font-black text-white">
                    {wordOfTheDay.word}
                  </h2>
                  <button
                    type="button"
                    onClick={() => handleSpeak(wordOfTheDay.word)}
                    className="p-2 rounded-xl bg-white/10 hover:bg-yellow hover:text-[#12392f] transition-colors"
                    title="Listen to pronunciation"
                  >
                    <Volume2 className="w-5 h-5" />
                  </button>
                </div>

                <div className="flex items-baseline gap-4 pt-1">
                  <span className="font-urdu text-yellow text-2xl font-medium" dir="rtl">
                    {wordOfTheDay.meaningUrdu}
                  </span>
                  <span className="font-hindi text-chalkDim text-xl">
                    {wordOfTheDay.meaningHindi}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2 pt-2 text-xs font-mono text-chalkDim">
                  <span className="bg-white/10 px-2.5 py-1 rounded-md">V2: {wordOfTheDay.v2}</span>
                  <span className="bg-white/10 px-2.5 py-1 rounded-md">V3: {wordOfTheDay.v3}</span>
                  <span className="bg-white/10 px-2.5 py-1 rounded-md">V-ing: {wordOfTheDay.ing}</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row lg:flex-col gap-3">
                <button
                  type="button"
                  onClick={() => {
                    saveWord({
                      word: wordOfTheDay.word,
                      meaningUrdu: wordOfTheDay.meaningUrdu,
                      meaningHindi: wordOfTheDay.meaningHindi,
                      level: wordOfTheDay.level,
                      v2: wordOfTheDay.v2,
                      v3: wordOfTheDay.v3,
                      ing: wordOfTheDay.ing,
                      status: 'learning'
                    });
                  }}
                  className={`px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm flex items-center justify-center gap-2 border transition-all ${
                    isWordSaved(wordOfTheDay.word)
                      ? 'bg-yellow text-[#12392f] border-yellow'
                      : 'bg-white/10 hover:bg-white/20 text-white border-white/20'
                  }`}
                >
                  <Bookmark className="w-4 h-4" />
                  <span>{isWordSaved(wordOfTheDay.word) ? 'Word Saved' : 'Save to My Words'}</span>
                </button>
              </div>
            </div>
          </div>

          {/* 3. Search and Category Filter Bar */}
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 text-muted absolute left-3 top-3 pointer-events-none" />
              <input
                type="text"
                placeholder="Search word or translation…"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full bg-surface border border-line rounded-xl pl-9 pr-3 py-2 text-sm text-fg outline-none focus:border-accent"
              />
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto overflow-x-auto pb-1">
              <button
                type="button"
                onClick={() => setSelectedCategory('all')}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold border transition-all ${
                  selectedCategory === 'all'
                    ? 'bg-accent text-accent-fg border-accent'
                    : 'bg-surface border-line text-muted hover:border-fg/40'
                }`}
              >
                All Words ({vocabList.length})
              </button>
              <button
                type="button"
                onClick={() => setSelectedCategory('verbs')}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold border transition-all ${
                  selectedCategory === 'verbs'
                    ? 'bg-accent text-accent-fg border-accent'
                    : 'bg-surface border-line text-muted hover:border-fg/40'
                }`}
              >
                Verbs & Conjugations
              </button>
              <button
                type="button"
                onClick={() => setSelectedCategory('nouns')}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold border transition-all ${
                  selectedCategory === 'nouns'
                    ? 'bg-accent text-accent-fg border-accent'
                    : 'bg-surface border-line text-muted hover:border-fg/40'
                }`}
              >
                Common Nouns
              </button>
            </div>
          </div>

          {/* 4. Vocabulary Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredList.map(item => {
              const saved = isWordSaved(item.word);
              return (
                <div
                  key={item.id}
                  className="bg-surface border border-line rounded-2xl p-4 shadow-card hover:border-accent/40 transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded bg-surface2 text-muted">
                        {item.category} • {item.level}
                      </span>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => handleSpeak(item.word)}
                          className="p-1.5 rounded-lg text-muted hover:text-accent hover:bg-surface2 transition-colors"
                          title="Pronounce"
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            if (saved) {
                              const found = savedWords.find(w => w.word.toLowerCase() === item.word.toLowerCase());
                              if (found) removeWord(found.id);
                            } else {
                              saveWord({
                                word: item.word,
                                meaningUrdu: item.meaningUrdu,
                                meaningHindi: item.meaningHindi,
                                level: item.level,
                                v2: item.v2,
                                v3: item.v3,
                                ing: item.ing,
                                status: 'learning'
                              });
                            }
                          }}
                          className={`p-1.5 rounded-lg transition-colors ${
                            saved
                              ? 'text-yellow bg-yellow/10'
                              : 'text-muted hover:text-accent hover:bg-surface2'
                          }`}
                          title={saved ? 'Remove from saved' : 'Save word'}
                        >
                          <Bookmark className="w-3.5 h-3.5" fill={saved ? 'currentColor' : 'none'} />
                        </button>
                      </div>
                    </div>

                    <h3 className="text-xl font-display font-bold text-fg">{item.word}</h3>

                    <div className="mt-2 space-y-1">
                      <div className="font-urdu text-lg text-accent leading-tight text-right" dir="rtl">
                        {item.meaningUrdu}
                      </div>
                      <div className="font-hindi text-sm text-muted">{item.meaningHindi}</div>
                    </div>

                    {item.v2 && (
                      <div className="mt-3 pt-2 border-t border-line/60 grid grid-cols-3 gap-1 font-mono text-[11px] text-muted">
                        <div>
                          <span className="text-[9px] uppercase block text-muted/60">V2</span>
                          <span className="font-semibold text-fg">{item.v2}</span>
                        </div>
                        <div>
                          <span className="text-[9px] uppercase block text-muted/60">V3</span>
                          <span className="font-semibold text-fg">{item.v3}</span>
                        </div>
                        <div>
                          <span className="text-[9px] uppercase block text-muted/60">V-ing</span>
                          <span className="font-semibold text-fg">{item.ing}</span>
                        </div>
                      </div>
                    )}
                  </div>

                  <p className="mt-3 text-xs italic text-muted/80 truncate">"{item.example}"</p>
                </div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
};
