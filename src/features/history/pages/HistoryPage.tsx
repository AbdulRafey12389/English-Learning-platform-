import React from 'react';
import { Link } from 'react-router-dom';
import { History, Trash2, ArrowRight, Layers } from 'lucide-react';
import { useLearningState } from '@/context/LearningStateContext';

export const HistoryPage: React.FC = () => {
  const { history, clearHistory } = useLearningState();

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-12">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-display font-extrabold text-fg tracking-tight">
            Learning History ({history.length})
          </h1>
          <p className="text-sm text-muted mt-1">
            Sentences you have tested and explored in Tenses Master.
          </p>
        </div>

        {history.length > 0 && (
          <button
            type="button"
            onClick={clearHistory}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-line text-xs font-semibold text-muted hover:text-red-500 hover:bg-surface2 transition-colors"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Clear History</span>
          </button>
        )}
      </div>

      {history.length > 0 ? (
        <div className="bg-surface border border-line rounded-2xl divide-y divide-line shadow-card overflow-hidden">
          {history.map(item => (
            <div
              key={item.id}
              className="p-4 sm:px-6 flex items-center justify-between gap-4 hover:bg-surface2/30 transition-colors"
            >
              <div className="min-w-0">
                <p className="font-mono text-sm sm:text-base font-medium text-fg truncate">
                  "{item.sentence}"
                </p>
                <div className="flex items-center gap-3 mt-1 text-xs text-muted">
                  <span className="font-mono px-2 py-0.5 rounded bg-surface2 text-accent font-semibold">
                    verb: {item.verb}
                  </span>
                  <span>{item.timestamp}</span>
                </div>
              </div>

              <Link
                to={`/tenses?q=${encodeURIComponent(item.sentence)}`}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface2 hover:bg-accent hover:text-accent-fg text-xs font-bold text-fg transition-colors flex-shrink-0"
              >
                <Layers className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Open in Tool</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-surface border border-line rounded-2xl p-8 text-center text-muted">
          <History className="w-8 h-8 text-muted/40 mx-auto mb-2" />
          <p className="text-sm">No sentence history yet.</p>
          <p className="text-xs text-muted/60 mt-1">
            Generate 12 tenses for any sentence and it will appear here.
          </p>
        </div>
      )}
    </div>
  );
};
