import React, { useState } from 'react';
import { FileText, Plus, Trash2, Calendar, BookOpen } from 'lucide-react';
import { useLearningState } from '@/context/LearningStateContext';

export const NotesPage: React.FC = () => {
  const { notes, addNote, deleteNote } = useLearningState();

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState('Grammar Note');
  const [isAdding, setIsAdding] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim() && content.trim()) {
      addNote(title.trim(), content.trim(), category);
      setTitle('');
      setContent('');
      setIsAdding(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-12">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-display font-extrabold text-fg tracking-tight">
            My Learning Notes ({notes.length})
          </h1>
          <p className="text-sm text-muted mt-1">
            Keep track of grammar rules, tips, and personal insights.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsAdding(!isAdding)}
          className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-accent text-accent-fg font-bold text-xs sm:text-sm shadow-sm hover:bg-accent/90 transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>{isAdding ? 'Cancel' : 'New Note'}</span>
        </button>
      </div>

      {isAdding && (
        <form
          onSubmit={handleSubmit}
          className="bg-surface border border-line rounded-2xl p-5 shadow-card space-y-4 animate-in fade-in"
        >
          <h3 className="text-sm font-bold text-fg">Create a New Learning Note</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="sm:col-span-2">
              <label className="text-[11px] font-mono uppercase font-bold text-muted block mb-1">
                Title
              </label>
              <input
                type="text"
                value={title}
                onChange={e => setTitle(e.target.value)}
                placeholder="e.g. When to use 'Since' vs 'For'"
                className="w-full bg-surface2/60 border border-line rounded-xl px-3 py-2 text-sm text-fg outline-none focus:border-accent"
              />
            </div>
            <div>
              <label className="text-[11px] font-mono uppercase font-bold text-muted block mb-1">
                Category
              </label>
              <select
                value={category}
                onChange={e => setCategory(e.target.value)}
                className="w-full bg-surface2/60 border border-line rounded-xl px-3 py-2 text-sm text-fg outline-none focus:border-accent"
              >
                <option value="Present Tenses">Present Tenses</option>
                <option value="Past Tenses">Past Tenses</option>
                <option value="Future Tenses">Future Tenses</option>
                <option value="Passive Voice">Passive Voice</option>
                <option value="Direct/Indirect Speech">Direct/Indirect Speech</option>
                <option value="General">General</option>
              </select>
            </div>
          </div>

          <div>
            <label className="text-[11px] font-mono uppercase font-bold text-muted block mb-1">
              Note Content
            </label>
            <textarea
              rows={3}
              value={content}
              onChange={e => setContent(e.target.value)}
              placeholder="Write your explanation, formula or example here..."
              className="w-full bg-surface2/60 border border-line rounded-xl p-3 text-sm text-fg outline-none focus:border-accent"
            />
          </div>

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setIsAdding(false)}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-muted hover:text-fg"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-accent text-accent-fg text-xs font-bold shadow-sm"
            >
              Save Note
            </button>
          </div>
        </form>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {notes.map(n => (
          <div
            key={n.id}
            className="bg-surface border border-line rounded-2xl p-5 shadow-card flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded bg-surface2 text-muted">
                  {n.category}
                </span>
                <button
                  type="button"
                  onClick={() => deleteNote(n.id)}
                  className="p-1 rounded-lg text-muted hover:text-red-500 hover:bg-surface2 transition-colors"
                  title="Delete note"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>

              <h3 className="text-base font-bold text-fg">{n.title}</h3>
              <p className="mt-2 text-xs text-muted leading-relaxed whitespace-pre-wrap">
                {n.content}
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-line text-[11px] text-muted/70 font-mono flex items-center gap-1.5">
              <Calendar className="w-3 h-3" />
              <span>Created {n.createdAt}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
