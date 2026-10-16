import React from 'react';
import { BookmarkCheck, Trash2, Volume2, CheckCircle2, RotateCw } from 'lucide-react';
import { useLearningState } from '@/context/LearningStateContext';

export const SavedWordsPage: React.FC = () => {
  const { savedWords, removeWord, toggleWordStatus } = useLearningState();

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

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-12">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-display font-extrabold text-fg tracking-tight">
            Saved Words ({savedWords.length})
          </h1>
          <p className="text-sm text-muted mt-1">
            Review and mark words as learning or known.
          </p>
        </div>
      </div>

      {savedWords.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {savedWords.map(w => (
            <div
              key={w.id}
              className="bg-surface border border-line rounded-2xl p-4 shadow-card flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span
                    className={`text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded ${
                      w.status === 'known'
                        ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300'
                        : 'bg-yellow/20 text-yellow'
                    }`}
                  >
                    {w.status === 'known' ? 'Mastered' : 'Learning'}
                  </span>

                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => handleSpeak(w.word)}
                      className="p-1.5 rounded-lg text-muted hover:text-accent hover:bg-surface2 transition-colors"
                      title="Pronounce"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => removeWord(w.id)}
                      className="p-1.5 rounded-lg text-muted hover:text-red-500 hover:bg-surface2 transition-colors"
                      title="Remove word"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <h3 className="text-xl font-bold text-fg">{w.word}</h3>

                <div className="mt-2 space-y-1">
                  <div className="font-urdu text-lg text-accent text-right" dir="rtl">
                    {w.meaningUrdu}
                  </div>
                  <div className="font-hindi text-sm text-muted">{w.meaningHindi}</div>
                </div>

                {w.v2 && (
                  <div className="mt-3 pt-2 border-t border-line font-mono text-[11px] text-muted flex gap-3">
                    <span>V2: <b>{w.v2}</b></span>
                    <span>V3: <b>{w.v3}</b></span>
                    <span>V-ing: <b>{w.ing}</b></span>
                  </div>
                )}
              </div>

              <div className="mt-4 pt-3 border-t border-line flex items-center justify-between text-xs">
                <span className="text-muted/60 font-mono">Saved {w.savedAt}</span>
                <button
                  type="button"
                  onClick={() => toggleWordStatus(w.id)}
                  className="flex items-center gap-1 text-accent font-semibold hover:underline"
                >
                  <RotateCw className="w-3 h-3" />
                  <span>Mark as {w.status === 'known' ? 'Learning' : 'Known'}</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-surface border border-line rounded-2xl p-8 text-center text-muted">
          <BookmarkCheck className="w-8 h-8 text-muted/40 mx-auto mb-2" />
          <p className="text-sm">No saved words yet.</p>
          <p className="text-xs text-muted/60 mt-1">
            Save words from the Vocabulary or Tenses Master pages to review them here.
          </p>
        </div>
      )}
    </div>
  );
};
