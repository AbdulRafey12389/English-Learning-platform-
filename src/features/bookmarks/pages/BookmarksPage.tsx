import React from 'react';
import { Link } from 'react-router-dom';
import { Bookmark, ArrowRight, Trash2 } from 'lucide-react';
import { useLearningState } from '@/context/LearningStateContext';

export const BookmarksPage: React.FC = () => {
  const { bookmarks, toggleBookmark } = useLearningState();

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-12">
      <div>
        <h1 className="text-2xl sm:text-3xl font-display font-extrabold text-fg tracking-tight">
          Bookmarks ({bookmarks.length})
        </h1>
        <p className="text-sm text-muted mt-1">
          Quickly jump back to your bookmarked tenses and grammar lessons.
        </p>
      </div>

      {bookmarks.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {bookmarks.map(b => (
            <div
              key={b.id}
              className="bg-surface border border-line rounded-2xl p-4 shadow-card flex items-center justify-between hover:border-accent/40 transition-colors"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-xl bg-yellow/10 text-yellow flex items-center justify-center flex-shrink-0">
                  <Bookmark className="w-5 h-5" fill="currentColor" />
                </div>
                <div className="truncate">
                  <span className="text-[10px] font-mono uppercase font-bold text-muted block">
                    {b.type}
                  </span>
                  <Link
                    to={b.path}
                    className="text-sm font-bold text-fg hover:text-accent truncate block"
                  >
                    {b.title}
                  </Link>
                  <span className="text-[11px] text-muted/60 font-mono">
                    Added {b.timestamp}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <Link
                  to={b.path}
                  className="p-2 rounded-xl text-muted hover:text-accent hover:bg-surface2 transition-colors"
                  title="Open topic"
                >
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <button
                  type="button"
                  onClick={() => toggleBookmark(b)}
                  className="p-2 rounded-xl text-muted hover:text-red-500 hover:bg-surface2 transition-colors"
                  title="Remove bookmark"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-surface border border-line rounded-2xl p-8 text-center text-muted">
          <Bookmark className="w-8 h-8 text-muted/40 mx-auto mb-2" />
          <p className="text-sm">No bookmarks yet.</p>
          <p className="text-xs text-muted/60 mt-1">
            Bookmark any tense card on the Tenses Master page to pin it here.
          </p>
        </div>
      )}
    </div>
  );
};
