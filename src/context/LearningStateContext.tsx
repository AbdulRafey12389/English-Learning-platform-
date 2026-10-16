import React, { createContext, useContext, useState, useEffect } from 'react';

export interface SavedWord {
  id: string;
  word: string;
  meaningUrdu: string;
  meaningHindi: string;
  level: string;
  v2?: string;
  v3?: string;
  ing?: string;
  status: 'learning' | 'known';
  savedAt: string;
}

export interface LearningNote {
  id: string;
  title: string;
  content: string;
  category: string;
  createdAt: string;
}

export interface BookmarkItem {
  id: string;
  title: string;
  type: 'tense' | 'lesson' | 'rule';
  path: string;
  timestamp: string;
}

export interface HistoryItem {
  id: string;
  sentence: string;
  verb: string;
  timestamp: string;
}

export interface QuizResultRecord {
  id: string;
  quizTitle: string;
  score: number;
  total: number;
  date: string;
}

interface LearningStateContextType {
  savedWords: SavedWord[];
  saveWord: (word: Omit<SavedWord, 'id' | 'savedAt'>) => void;
  removeWord: (id: string) => void;
  toggleWordStatus: (id: string) => void;
  isWordSaved: (word: string) => boolean;

  notes: LearningNote[];
  addNote: (title: string, content: string, category?: string) => void;
  deleteNote: (id: string) => void;

  bookmarks: BookmarkItem[];
  toggleBookmark: (item: Omit<BookmarkItem, 'timestamp'>) => void;
  isBookmarked: (id: string) => boolean;

  history: HistoryItem[];
  addToHistory: (sentence: string, verb: string) => void;
  clearHistory: () => void;

  quizRecords: QuizResultRecord[];
  addQuizRecord: (quizTitle: string, score: number, total: number) => void;
}

const INITIAL_SAVED_WORDS: SavedWord[] = [
  {
    id: 'w-1',
    word: 'understand',
    meaningUrdu: 'سمجھنا',
    meaningHindi: 'समझना',
    level: 'A2',
    v2: 'understood',
    v3: 'understood',
    ing: 'understanding',
    status: 'learning',
    savedAt: 'Today'
  },
  {
    id: 'w-2',
    word: 'write',
    meaningUrdu: 'لکھنا',
    meaningHindi: 'लिखना',
    level: 'A1',
    v2: 'wrote',
    v3: 'written',
    ing: 'writing',
    status: 'known',
    savedAt: 'Yesterday'
  },
  {
    id: 'w-3',
    word: 'deliver',
    meaningUrdu: 'پہنچانا',
    meaningHindi: 'पहुँचाना',
    level: 'B1',
    v2: 'delivered',
    v3: 'delivered',
    ing: 'delivering',
    status: 'learning',
    savedAt: '2 days ago'
  }
];

const INITIAL_NOTES: LearningNote[] = [
  {
    id: 'n-1',
    title: 'Present Simple vs Present Continuous',
    content: 'Present simple is for habits and routines (e.g. "I drink tea"). Continuous is for actions happening right now ("I am drinking tea").',
    category: 'Present Tenses',
    createdAt: 'Yesterday'
  },
  {
    id: 'n-2',
    title: 'Passive Voice Rule for Present Continuous',
    content: 'Remember to always include "being" before the V3 form: is/am/are + being + V3 (e.g. "The book is being read").',
    category: 'Passive Voice',
    createdAt: '3 days ago'
  }
];

const INITIAL_BOOKMARKS: BookmarkItem[] = [
  { id: 'ps', title: 'Present Simple Tense', type: 'tense', path: '/tenses?t=ps', timestamp: 'Today' },
  { id: 'pc', title: 'Present Continuous Tense', type: 'tense', path: '/tenses?t=pc', timestamp: '2 days ago' },
  { id: 'pas', title: 'Past Simple Tense', type: 'tense', path: '/tenses?t=pas', timestamp: '3 days ago' }
];

const LearningStateContext = createContext<LearningStateContextType | undefined>(undefined);

export const LearningStateProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [savedWords, setSavedWords] = useState<SavedWord[]>(() => {
    try {
      const s = localStorage.getItem('tm-saved-words');
      return s ? JSON.parse(s) : INITIAL_SAVED_WORDS;
    } catch {
      return INITIAL_SAVED_WORDS;
    }
  });

  const [notes, setNotes] = useState<LearningNote[]>(() => {
    try {
      const s = localStorage.getItem('tm-notes');
      return s ? JSON.parse(s) : INITIAL_NOTES;
    } catch {
      return INITIAL_NOTES;
    }
  });

  const [bookmarks, setBookmarks] = useState<BookmarkItem[]>(() => {
    try {
      const s = localStorage.getItem('tm-bookmarks');
      return s ? JSON.parse(s) : INITIAL_BOOKMARKS;
    } catch {
      return INITIAL_BOOKMARKS;
    }
  });

  const [history, setHistory] = useState<HistoryItem[]>(() => {
    try {
      const s = localStorage.getItem('tm-history');
      return s
        ? JSON.parse(s)
        : [
            { id: 'h1', sentence: 'I eat a burger in KFC.', verb: 'eat', timestamp: 'Just now' },
            { id: 'h2', sentence: 'She plays cricket in the park.', verb: 'play', timestamp: '10m ago' },
            { id: 'h3', sentence: 'They read a book.', verb: 'read', timestamp: '1h ago' }
          ];
    } catch {
      return [];
    }
  });

  const [quizRecords, setQuizRecords] = useState<QuizResultRecord[]>(() => {
    try {
      const s = localStorage.getItem('tm-quiz-records');
      return s
        ? JSON.parse(s)
        : [
            { id: 'q1', quizTitle: '12 Tenses Identification', score: 9, total: 10, date: 'Yesterday' },
            { id: 'q2', quizTitle: 'Active & Passive Voice Challenge', score: 4, total: 5, date: '3 days ago' }
          ];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('tm-saved-words', JSON.stringify(savedWords));
      localStorage.setItem('tm-notes', JSON.stringify(notes));
      localStorage.setItem('tm-bookmarks', JSON.stringify(bookmarks));
      localStorage.setItem('tm-history', JSON.stringify(history));
      localStorage.setItem('tm-quiz-records', JSON.stringify(quizRecords));
    } catch (e) {
      console.error('Storage sync error', e);
    }
  }, [savedWords, notes, bookmarks, history, quizRecords]);

  const saveWord = (word: Omit<SavedWord, 'id' | 'savedAt'>) => {
    setSavedWords(prev => [
      {
        ...word,
        id: 'w-' + Date.now(),
        savedAt: 'Just now'
      },
      ...prev.filter(w => w.word.toLowerCase() !== word.word.toLowerCase())
    ]);
  };

  const removeWord = (id: string) => {
    setSavedWords(prev => prev.filter(w => w.id !== id));
  };

  const toggleWordStatus = (id: string) => {
    setSavedWords(prev =>
      prev.map(w =>
        w.id === id ? { ...w, status: w.status === 'learning' ? 'known' : 'learning' } : w
      )
    );
  };

  const isWordSaved = (word: string) => {
    return savedWords.some(w => w.word.toLowerCase() === word.toLowerCase());
  };

  const addNote = (title: string, content: string, category = 'General') => {
    const newNote: LearningNote = {
      id: 'n-' + Date.now(),
      title,
      content,
      category,
      createdAt: 'Just now'
    };
    setNotes(prev => [newNote, ...prev]);
  };

  const deleteNote = (id: string) => {
    setNotes(prev => prev.filter(n => n.id !== id));
  };

  const toggleBookmark = (item: Omit<BookmarkItem, 'timestamp'>) => {
    setBookmarks(prev => {
      const exists = prev.some(b => b.id === item.id);
      if (exists) {
        return prev.filter(b => b.id !== item.id);
      } else {
        return [{ ...item, timestamp: 'Just now' }, ...prev];
      }
    });
  };

  const isBookmarked = (id: string) => {
    return bookmarks.some(b => b.id === id);
  };

  const addToHistory = (sentence: string, verb: string) => {
    setHistory(prev => [
      {
        id: 'h-' + Date.now(),
        sentence,
        verb,
        timestamp: 'Just now'
      },
      ...prev.slice(0, 19)
    ]);
  };

  const clearHistory = () => {
    setHistory([]);
  };

  const addQuizRecord = (quizTitle: string, score: number, total: number) => {
    setQuizRecords(prev => [
      {
        id: 'qr-' + Date.now(),
        quizTitle,
        score,
        total,
        date: 'Just now'
      },
      ...prev
    ]);
  };

  return (
    <LearningStateContext.Provider
      value={{
        savedWords,
        saveWord,
        removeWord,
        toggleWordStatus,
        isWordSaved,
        notes,
        addNote,
        deleteNote,
        bookmarks,
        toggleBookmark,
        isBookmarked,
        history,
        addToHistory,
        clearHistory,
        quizRecords,
        addQuizRecord
      }}
    >
      {children}
    </LearningStateContext.Provider>
  );
};

export const useLearningState = (): LearningStateContextType => {
  const context = useContext(LearningStateContext);
  if (!context) {
    throw new Error('useLearningState must be used within a LearningStateProvider');
  }
  return context;
};
