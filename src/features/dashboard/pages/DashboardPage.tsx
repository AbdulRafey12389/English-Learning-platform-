import React from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  ArrowRight,
  Layers,
  BookOpen,
  CheckCircle2,
  Bot,
  Flame,
  Target,
  Clock,
  Award,
  BookmarkCheck
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useLearningState } from '@/context/LearningStateContext';

export const DashboardPage: React.FC = () => {
  const { user } = useAuth();
  const { savedWords, history, quizRecords } = useLearningState();

  const streakDays = user?.streakDays || 4;
  const targetMinutes = user?.dailyGoalMinutes || 15;

  return (
    <div className="space-y-8 max-w-6xl mx-auto pb-10">
      {/* 1. Welcome Hero Banner */}
      <div className="chalkboard-bg text-chalk p-6 sm:p-8 rounded-2xl relative shadow-xl overflow-hidden">
        <div className="max-w-2xl relative z-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-yellow/20 text-yellow text-xs font-mono font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Learning Dashboard</span>
          </div>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-display font-extrabold text-white tracking-tight">
            Welcome back, <span className="text-yellow">{user ? user.name : 'Learner'}</span>!
          </h1>
          <p className="mt-2 text-sm sm:text-base text-chalkDim leading-relaxed">
            Ready to master English tenses today? Practice one sentence across all 12 tenses, expand your bilingual vocabulary, and test your grammar skills.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to="/tenses"
              className="inline-flex items-center gap-2 bg-yellow hover:bg-[#e5c14d] text-[#1c2e27] font-extrabold px-5 py-2.5 rounded-xl text-sm shadow-md transition-all cursor-pointer"
            >
              <Layers className="w-4 h-4" />
              <span>Launch Tenses Master</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/practice"
              className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold px-5 py-2.5 rounded-xl text-sm border border-white/20 transition-all"
            >
              <CheckCircle2 className="w-4 h-4 text-yellow" />
              <span>Take Daily Quiz</span>
            </Link>
          </div>
        </div>
      </div>

      {/* 2. Key Metrics Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-surface border border-line rounded-2xl p-4 sm:p-5 shadow-card flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-orange-500/10 text-orange-500 flex items-center justify-center flex-shrink-0">
            <Flame className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs font-mono uppercase tracking-wider text-muted font-bold block">
              Daily Streak
            </span>
            <span className="text-2xl font-display font-extrabold text-fg">
              {streakDays} Days
            </span>
            <span className="text-[11px] text-emerald-600 dark:text-emerald-400 block font-medium">
              Keep it going!
            </span>
          </div>
        </div>

        <div className="bg-surface border border-line rounded-2xl p-4 sm:p-5 shadow-card flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-accent/10 text-accent flex items-center justify-center flex-shrink-0">
            <Target className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs font-mono uppercase tracking-wider text-muted font-bold block">
              Daily Target
            </span>
            <span className="text-2xl font-display font-extrabold text-fg">
              10 / {targetMinutes} min
            </span>
            <span className="text-[11px] text-muted block font-medium">
              67% completed today
            </span>
          </div>
        </div>

        <div className="bg-surface border border-line rounded-2xl p-4 sm:p-5 shadow-card flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-purple-500/10 text-purple-500 flex items-center justify-center flex-shrink-0">
            <BookmarkCheck className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs font-mono uppercase tracking-wider text-muted font-bold block">
              Saved Words
            </span>
            <span className="text-2xl font-display font-extrabold text-fg">
              {savedWords.length}
            </span>
            <span className="text-[11px] text-muted block font-medium">
              Personal vocabulary
            </span>
          </div>
        </div>

        <div className="bg-surface border border-line rounded-2xl p-4 sm:p-5 shadow-card flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-yellow/10 text-amber-500 flex items-center justify-center flex-shrink-0">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs font-mono uppercase tracking-wider text-muted font-bold block">
              Grammar Level
            </span>
            <span className="text-2xl font-display font-extrabold text-fg">
              {user?.level || 'Intermediate'}
            </span>
            <span className="text-[11px] text-muted block font-medium">
              Level 4 of 6
            </span>
          </div>
        </div>
      </div>

      {/* 3. Continue Learning & Quick Modules */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Continue Learning Course Cards */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-display font-bold text-fg flex items-center gap-2">
              <Clock className="w-4 h-4 text-accent" />
              <span>Continue Learning</span>
            </h2>
            <Link to="/lessons" className="text-xs text-accent font-semibold hover:underline">
              View all lessons
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-surface border border-line rounded-2xl p-5 shadow-card flex flex-col justify-between hover:border-accent/40 transition-colors">
              <div>
                <span className="text-[10px] font-mono uppercase font-bold px-2 py-0.5 rounded bg-present-soft text-present inline-block mb-2">
                  Active Course
                </span>
                <h3 className="text-base font-bold text-fg">Mastering All 12 Tenses</h3>
                <p className="text-xs text-muted mt-1 leading-relaxed">
                  Learn formulas, active & passive voices, and direct/indirect speech transformations.
                </p>
              </div>
              <div className="mt-4 pt-4 border-t border-line">
                <div className="flex items-center justify-between text-xs text-muted mb-1.5 font-mono">
                  <span>Progress</span>
                  <span>9 / 12 Tenses</span>
                </div>
                <div className="w-full h-2 rounded-full bg-surface2 overflow-hidden">
                  <div className="h-full bg-present rounded-full" style={{ width: '75%' }}></div>
                </div>
                <Link
                  to="/tenses"
                  className="mt-3 inline-flex items-center gap-1.5 text-xs text-accent font-bold hover:underline"
                >
                  <span>Continue practice</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            <div className="bg-surface border border-line rounded-2xl p-5 shadow-card flex flex-col justify-between hover:border-accent/40 transition-colors">
              <div>
                <span className="text-[10px] font-mono uppercase font-bold px-2 py-0.5 rounded bg-past-soft text-past inline-block mb-2">
                  Vocabulary Builder
                </span>
                <h3 className="text-base font-bold text-fg">Irregular Verbs in Urdu & Hindi</h3>
                <p className="text-xs text-muted mt-1 leading-relaxed">
                  Study essential verbs like eat/ate/eaten, write/wrote/written with audio pronunciation.
                </p>
              </div>
              <div className="mt-4 pt-4 border-t border-line">
                <div className="flex items-center justify-between text-xs text-muted mb-1.5 font-mono">
                  <span>Mastery</span>
                  <span>42 / 60 Verbs</span>
                </div>
                <div className="w-full h-2 rounded-full bg-surface2 overflow-hidden">
                  <div className="h-full bg-past rounded-full" style={{ width: '70%' }}></div>
                </div>
                <Link
                  to="/vocabulary"
                  className="mt-3 inline-flex items-center gap-1.5 text-xs text-accent font-bold hover:underline"
                >
                  <span>Practice flashcards</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>

          {/* Quick Learning Jumps */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
            <Link
              to="/tenses"
              className="p-3.5 rounded-xl bg-surface border border-line hover:border-accent hover:shadow-sm transition-all flex flex-col items-center text-center gap-2"
            >
              <div className="w-10 h-10 rounded-xl bg-present-soft text-present flex items-center justify-center">
                <Layers className="w-5 h-5" />
              </div>
              <span className="text-xs font-bold text-fg">Tenses Tool</span>
            </Link>

            <Link
              to="/vocabulary"
              className="p-3.5 rounded-xl bg-surface border border-line hover:border-accent hover:shadow-sm transition-all flex flex-col items-center text-center gap-2"
            >
              <div className="w-10 h-10 rounded-xl bg-past-soft text-past flex items-center justify-center">
                <BookOpen className="w-5 h-5" />
              </div>
              <span className="text-xs font-bold text-fg">Flashcards</span>
            </Link>

            <Link
              to="/practice"
              className="p-3.5 rounded-xl bg-surface border border-line hover:border-accent hover:shadow-sm transition-all flex flex-col items-center text-center gap-2"
            >
              <div className="w-10 h-10 rounded-xl bg-future-soft text-future flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <span className="text-xs font-bold text-fg">Quizzes</span>
            </Link>

            <Link
              to="/assistant"
              className="p-3.5 rounded-xl bg-surface border border-line hover:border-accent hover:shadow-sm transition-all flex flex-col items-center text-center gap-2"
            >
              <div className="w-10 h-10 rounded-xl bg-accent/10 text-accent flex items-center justify-center">
                <Bot className="w-5 h-5" />
              </div>
              <span className="text-xs font-bold text-fg">AI Assistant</span>
            </Link>
          </div>
        </div>

        {/* Right Column: Recent Activity & Saved Words */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-display font-bold text-fg">Recent Practice</h2>
            <Link to="/history" className="text-xs text-accent font-semibold hover:underline">
              View all
            </Link>
          </div>

          <div className="bg-surface border border-line rounded-2xl p-4 shadow-card divide-y divide-line">
            {history.slice(0, 4).map(item => (
              <div key={item.id} className="py-2.5 first:pt-0 last:pb-0">
                <p className="text-xs font-mono font-medium text-fg truncate">
                  "{item.sentence}"
                </p>
                <div className="flex items-center justify-between mt-1 text-[11px] text-muted">
                  <span className="font-semibold text-accent">verb: {item.verb}</span>
                  <span>{item.timestamp}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Quick Quiz Result */}
          <div className="bg-surface border border-line rounded-2xl p-4 shadow-card">
            <div className="flex items-center justify-between mb-3">
              <span className="font-bold text-xs text-fg">Recent Quiz Score</span>
              <span className="text-xs text-emerald-600 dark:text-emerald-400 font-bold">
                {quizRecords[0]?.score || 9} / {quizRecords[0]?.total || 10} Correct
              </span>
            </div>
            <p className="text-xs text-muted leading-relaxed">
              {quizRecords[0]?.quizTitle || '12 Tenses Identification Quiz'}
            </p>
            <Link
              to="/practice"
              className="mt-3 block text-center py-2 px-3 rounded-lg bg-surface2 text-xs font-bold text-fg hover:bg-surface2/80 transition-colors"
            >
              Take Another Quiz
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
