import React, { useState } from 'react';
import {
  CheckCircle2,
  XCircle,
  HelpCircle,
  RotateCcw,
  Sparkles,
  Trophy,
  ArrowRight
} from 'lucide-react';
import { useLearningState } from '@/context/LearningStateContext';

interface QuizQuestion {
  id: string;
  type: 'multiple-choice' | 'fill-blank';
  tenseCategory: 'present' | 'past' | 'future';
  question: string;
  options?: string[];
  correctAnswer: string;
  explanation: string;
  urduHint: string;
}

const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    type: 'multiple-choice',
    tenseCategory: 'present',
    question: 'Identify the tense: "She has been reading the book since 2 PM."',
    options: [
      'Present Continuous',
      'Present Perfect',
      'Present Perfect Continuous',
      'Past Continuous'
    ],
    correctAnswer: 'Present Perfect Continuous',
    explanation:
      '"has been + V-ing" combined with a "since/for" time phrase indicates Present Perfect Continuous (حال مکمل جاری).',
    urduHint: 'رہا ہے ... وقت کے ساتھ (چونکہ وقت کا ذکر ہے)'
  },
  {
    id: 'q2',
    type: 'multiple-choice',
    tenseCategory: 'past',
    question: 'Which of the following is in Past Simple tense?',
    options: [
      'He wrote a letter.',
      'He was writing a letter.',
      'He had written a letter.',
      'He writes a letter.'
    ],
    correctAnswer: 'He wrote a letter.',
    explanation:
      'Subject + V2 (wrote) + Object forms Past Simple (ماضی مطلق).',
    urduHint: 'کھایا، پیا، لکھا (ماضی مطلق)'
  },
  {
    id: 'q3',
    type: 'multiple-choice',
    tenseCategory: 'future',
    question: 'What is the passive voice of "They will build a house"?',
    options: [
      'A house will built by them.',
      'A house will be built by them.',
      'A house will have been built by them.',
      'A house is built by them.'
    ],
    correctAnswer: 'A house will be built by them.',
    explanation:
      'Future Simple Passive formula is: Object + will be + V3 (built) + by + Subject.',
    urduHint: 'مکان ان کے ذریعے تعمیر کیا جائے گا'
  },
  {
    id: 'q4',
    type: 'multiple-choice',
    tenseCategory: 'present',
    question: 'Select the correct 3rd-person singular form: "He _____ to school everyday."',
    options: ['go', 'goes', 'going', 'gone'],
    correctAnswer: 'goes',
    explanation:
      'In Present Simple, singular subjects (He, She, It) add -s or -es to the base verb (go -> goes).',
    urduHint: 'وہ ہر روز اسکول جاتا ہے'
  },
  {
    id: 'q5',
    type: 'multiple-choice',
    tenseCategory: 'past',
    question: 'Identify the tense: "The students had finished the test before the bell rang."',
    options: [
      'Past Simple',
      'Past Continuous',
      'Past Perfect',
      'Present Perfect'
    ],
    correctAnswer: 'Past Perfect',
    explanation:
      '"had + V3" (had finished) expresses an action completed before another past event (Past Perfect).',
    urduHint: 'چکا تھا، چکی تھی، چکے تھے'
  }
];

export const PracticePage: React.FC = () => {
  const { addQuizRecord } = useLearningState();

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string>>({});
  const [showExplanation, setShowExplanation] = useState(false);
  const [quizCompleted, setQuizCompleted] = useState(false);

  const currentQ = QUIZ_QUESTIONS[currentIndex];
  const totalQuestions = QUIZ_QUESTIONS.length;

  const handleSelectOption = (option: string) => {
    if (selectedAnswers[currentQ.id]) return; // already answered
    setSelectedAnswers(prev => ({ ...prev, [currentQ.id]: option }));
    setShowExplanation(true);
  };

  const handleNext = () => {
    setShowExplanation(false);
    if (currentIndex < totalQuestions - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      // Complete quiz
      setQuizCompleted(true);
      const score = QUIZ_QUESTIONS.reduce((acc, q) => {
        return selectedAnswers[q.id] === q.correctAnswer ? acc + 1 : acc;
      }, 0);
      addQuizRecord('12 Tenses Grammar Challenge', score, totalQuestions);
    }
  };

  const handleRestart = () => {
    setSelectedAnswers({});
    setCurrentIndex(0);
    setShowExplanation(false);
    setQuizCompleted(false);
  };

  const scoreCount = QUIZ_QUESTIONS.reduce((acc, q) => {
    return selectedAnswers[q.id] === q.correctAnswer ? acc + 1 : acc;
  }, 0);

  return (
    <div className="max-w-3xl mx-auto space-y-6 pb-12">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-display font-extrabold text-fg tracking-tight">
          Practice & Grammar Quizzes
        </h1>
        <p className="text-sm text-muted mt-1">
          Test your mastery of the 12 English tenses, irregular verbs, and passive voice with instant rule explanations.
        </p>
      </div>

      {quizCompleted ? (
        /* Results Screen */
        <div className="bg-surface border border-line rounded-3xl p-8 shadow-card text-center space-y-6">
          <div className="w-20 h-20 rounded-3xl bg-yellow/20 text-yellow mx-auto flex items-center justify-center shadow-inner">
            <Trophy className="w-10 h-10" />
          </div>

          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-fg">
              Quiz Completed!
            </h2>
            <p className="text-sm text-muted">
              You scored <b className="text-accent text-lg">{scoreCount}</b> out of{' '}
              <b className="text-fg text-lg">{totalQuestions}</b>
            </p>
            <div className="w-48 h-3 rounded-full bg-surface2 mx-auto overflow-hidden mt-3">
              <div
                className="h-full bg-accent rounded-full transition-all duration-500"
                style={{ width: `${(scoreCount / totalQuestions) * 100}%` }}
              ></div>
            </div>
          </div>

          <div className="flex justify-center gap-3 pt-4">
            <button
              type="button"
              onClick={handleRestart}
              className="flex items-center gap-2 px-6 py-3 rounded-xl bg-accent text-accent-fg font-bold text-sm shadow-md hover:bg-accent/90 transition-all cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Try Again</span>
            </button>
          </div>
        </div>
      ) : (
        /* Active Quiz Question Card */
        <div className="bg-surface border border-line rounded-3xl p-6 sm:p-8 shadow-card space-y-6">
          {/* Progress & Category Bar */}
          <div className="flex items-center justify-between border-b border-line pb-4">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-muted bg-surface2 px-2.5 py-1 rounded-md">
              Question {currentIndex + 1} of {totalQuestions}
            </span>
            <span className="text-xs font-mono font-bold uppercase px-2.5 py-1 rounded-md bg-accent/10 text-accent">
              {currentQ.tenseCategory} Tenses
            </span>
          </div>

          {/* Question Text */}
          <div className="space-y-2">
            <h3 className="text-lg sm:text-xl font-bold text-fg leading-relaxed">
              {currentQ.question}
            </h3>
            <span className="block font-urdu text-sm text-muted" dir="rtl">
              اشارہ: {currentQ.urduHint}
            </span>
          </div>

          {/* Options */}
          <div className="space-y-2.5">
            {currentQ.options?.map((option, idx) => {
              const isSelected = selectedAnswers[currentQ.id] === option;
              const hasAnswered = !!selectedAnswers[currentQ.id];
              const isCorrect = option === currentQ.correctAnswer;

              let btnStyle =
                'bg-surface2/50 border-line text-fg hover:border-accent hover:bg-surface2';
              if (hasAnswered) {
                if (isCorrect) {
                  btnStyle = 'bg-emerald-100 dark:bg-emerald-950/40 border-emerald-500 text-emerald-800 dark:text-emerald-200';
                } else if (isSelected && !isCorrect) {
                  btnStyle = 'bg-red-100 dark:bg-red-950/40 border-red-500 text-red-800 dark:text-red-200';
                } else {
                  btnStyle = 'opacity-40 border-line text-muted';
                }
              }

              return (
                <button
                  key={idx}
                  type="button"
                  disabled={hasAnswered}
                  onClick={() => handleSelectOption(option)}
                  className={`w-full p-4 rounded-xl border text-left font-medium text-sm sm:text-base flex items-center justify-between transition-all cursor-pointer ${btnStyle}`}
                >
                  <span>{option}</span>
                  {hasAnswered && isCorrect && (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 flex-shrink-0" />
                  )}
                  {hasAnswered && isSelected && !isCorrect && (
                    <XCircle className="w-5 h-5 text-red-600 dark:text-red-400 flex-shrink-0" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Explanation Box */}
          {showExplanation && (
            <div className="p-4 rounded-2xl bg-surface2 border border-line text-xs sm:text-sm space-y-2 animate-in fade-in">
              <div className="flex items-center gap-1.5 font-bold text-accent">
                <HelpCircle className="w-4 h-4" />
                <span>Grammar Explanation:</span>
              </div>
              <p className="text-fg leading-relaxed">{currentQ.explanation}</p>
            </div>
          )}

          {/* Next Button */}
          {selectedAnswers[currentQ.id] && (
            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={handleNext}
                className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-accent text-accent-fg font-bold text-sm shadow-md hover:bg-accent/90 transition-all cursor-pointer"
              >
                <span>{currentIndex < totalQuestions - 1 ? 'Next Question' : 'Finish Quiz'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
