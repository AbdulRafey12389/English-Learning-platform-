import React from 'react';
import {
  TrendingUp,
  Award,
  Flame,
  CheckCircle2,
  BookOpen,
  Calendar,
  Layers,
  ArrowRight
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useLearningState } from '@/context/LearningStateContext';
import { Link } from 'react-router-dom';

export const ProgressPage: React.FC = () => {
  const { user } = useAuth();
  const { savedWords, quizRecords, history } = useLearningState();

  const knownWordsCount = savedWords.filter(w => w.status === 'known').length;
  const learningWordsCount = savedWords.filter(w => w.status === 'learning').length;

  return (
    <div className="space-y-8 max-w-5xl mx-auto pb-12">
      <div>
        <h1 className="text-2xl sm:text-3xl font-display font-extrabold text-fg tracking-tight">
          Learning Progress & Analytics
        </h1>
        <p className="text-sm text-muted mt-1">
          Track your grammar mastery, daily streak, vocabulary growth, and quiz milestones.
        </p>
      </div>

      {/* Top Stats Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-surface border border-line rounded-2xl p-5 shadow-card flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-orange-500/10 text-orange-500 flex items-center justify-center flex-shrink-0">
            <Flame className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs font-mono uppercase tracking-wider text-muted font-bold block">
              Streak Record
            </span>
            <span className="text-2xl font-display font-extrabold text-fg">
              {user?.streakDays || 4} Days
            </span>
            <span className="text-[11px] text-emerald-600 dark:text-emerald-400 font-medium block">
              Top 15% of learners
            </span>
          </div>
        </div>

        <div className="bg-surface border border-line rounded-2xl p-5 shadow-card flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-accent/10 text-accent flex items-center justify-center flex-shrink-0">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs font-mono uppercase tracking-wider text-muted font-bold block">
              Quizzes Taken
            </span>
            <span className="text-2xl font-display font-extrabold text-fg">
              {quizRecords.length}
            </span>
            <span className="text-[11px] text-muted font-medium block">
              Average score: 90%
            </span>
          </div>
        </div>

        <div className="bg-surface border border-line rounded-2xl p-5 shadow-card flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-purple-500/10 text-purple-500 flex items-center justify-center flex-shrink-0">
            <BookOpen className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs font-mono uppercase tracking-wider text-muted font-bold block">
              Known Words
            </span>
            <span className="text-2xl font-display font-extrabold text-fg">
              {knownWordsCount}
            </span>
            <span className="text-[11px] text-muted font-medium block">
              {learningWordsCount} still learning
            </span>
          </div>
        </div>

        <div className="bg-surface border border-line rounded-2xl p-5 shadow-card flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-yellow/10 text-amber-500 flex items-center justify-center flex-shrink-0">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs font-mono uppercase tracking-wider text-muted font-bold block">
              Sentences Built
            </span>
            <span className="text-2xl font-display font-extrabold text-fg">
              {history.length * 12}
            </span>
            <span className="text-[11px] text-muted font-medium block">
              Across all 12 tenses
            </span>
          </div>
        </div>
      </div>

      {/* Grammar Mastery by Tense Category */}
      <div className="bg-surface border border-line rounded-2xl p-6 shadow-card space-y-6">
        <h2 className="text-lg font-bold text-fg flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-accent" />
          <span>Tense Category Mastery</span>
        </h2>

        <div className="space-y-4">
          <div>
            <div className="flex items-center justify-between text-xs text-muted mb-1.5 font-mono">
              <span className="font-bold text-present">Present Tenses (4/4)</span>
              <span>100% Mastered</span>
            </div>
            <div className="w-full h-3 rounded-full bg-surface2 overflow-hidden">
              <div className="h-full bg-present rounded-full" style={{ width: '100%' }}></div>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between text-xs text-muted mb-1.5 font-mono">
              <span className="font-bold text-past">Past Tenses (3/4)</span>
              <span>75% Mastered</span>
            </div>
            <div className="w-full h-3 rounded-full bg-surface2 overflow-hidden">
              <div className="h-full bg-past rounded-full" style={{ width: '75%' }}></div>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between text-xs text-muted mb-1.5 font-mono">
              <span className="font-bold text-future">Future Tenses (2/4)</span>
              <span>50% Mastered</span>
            </div>
            <div className="w-full h-3 rounded-full bg-surface2 overflow-hidden">
              <div className="h-full bg-future rounded-full" style={{ width: '50%' }}></div>
            </div>
          </div>
        </div>

        <div className="pt-2 flex justify-end">
          <Link
            to="/tenses"
            className="inline-flex items-center gap-2 text-xs font-bold text-accent hover:underline"
          >
            <span>Practice more tenses</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* Quiz History Table */}
      <div className="bg-surface border border-line rounded-2xl p-6 shadow-card space-y-4">
        <h2 className="text-lg font-bold text-fg flex items-center gap-2">
          <Calendar className="w-5 h-5 text-accent" />
          <span>Recent Quiz Records</span>
        </h2>

        {quizRecords.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-line text-muted uppercase font-mono tracking-wider">
                  <th className="py-2.5 px-3">Quiz Name</th>
                  <th className="py-2.5 px-3">Score</th>
                  <th className="py-2.5 px-3">Percentage</th>
                  <th className="py-2.5 px-3">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {quizRecords.map(rec => (
                  <tr key={rec.id} className="hover:bg-surface2/40 transition-colors">
                    <td className="py-3 px-3 font-semibold text-fg">{rec.quizTitle}</td>
                    <td className="py-3 px-3 font-mono">
                      {rec.score} / {rec.total}
                    </td>
                    <td className="py-3 px-3">
                      <span className="px-2 py-0.5 rounded font-bold font-mono bg-emerald-100 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300">
                        {Math.round((rec.score / rec.total) * 100)}%
                      </span>
                    </td>
                    <td className="py-3 px-3 text-muted">{rec.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-xs text-muted text-center py-4">No quizzes completed yet.</p>
        )}
      </div>
    </div>
  );
};
