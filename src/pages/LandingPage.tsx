import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  ArrowRight,
  Layers,
  BookOpen,
  CheckCircle2,
  Bot,
  Globe,
  ChevronDown,
  ChevronUp,
  Volume2,
  Check,
  ShieldCheck,
  Award
} from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';

export const LandingPage: React.FC = () => {
  const { theme, setTheme } = useTheme();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const [demoInput, setDemoInput] = useState('I eat a burger in KFC.');

  return (
    <div className="min-h-screen bg-bg text-fg font-body selection:bg-yellow selection:text-[#12392f]">
      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-40 bg-surface/90 backdrop-blur-md border-b border-line px-4 sm:px-8 py-3.5 transition-colors">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-board flex items-center justify-center text-yellow font-display font-extrabold text-xl shadow-sm border border-yellow/20">
              12
            </div>
            <div className="flex flex-col">
              <span className="font-display font-extrabold text-lg text-fg tracking-tight leading-none">
                Tenses Master
              </span>
              <span className="font-urdu text-xs text-muted leading-tight mt-0.5" dir="rtl">
                ٹینس ماسٹر
              </span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-6 text-sm font-semibold text-muted">
            <a href="#features" className="hover:text-fg transition-colors">
              Features
            </a>
            <a href="#preview" className="hover:text-fg transition-colors">
              Live Preview
            </a>
            <a href="#workflow" className="hover:text-fg transition-colors">
              How It Works
            </a>
            <a href="#faq" className="hover:text-fg transition-colors">
              FAQ
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              to="/login"
              className="text-xs sm:text-sm font-bold text-fg hover:text-accent px-3 py-2 rounded-xl transition-colors"
            >
              Sign In
            </Link>
            <Link
              to="/dashboard"
              className="flex items-center gap-1.5 px-4 sm:px-5 py-2.5 rounded-xl bg-accent text-accent-fg font-extrabold text-xs sm:text-sm shadow-md hover:bg-accent/90 transition-all cursor-pointer"
            >
              <span>Get Started</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-12 sm:py-20 px-4 sm:px-8 max-w-6xl mx-auto text-center space-y-6">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-board text-yellow text-xs font-mono font-bold uppercase tracking-wider border border-yellow/30 shadow-sm">
          <Sparkles className="w-4 h-4" />
          <span>The Next-Generation English Learning Platform</span>
        </div>

        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-display font-black tracking-tight leading-[1.1] max-w-4xl mx-auto text-fg">
          One Sentence.{' '}
          <span className="text-accent underline decoration-yellow decoration-wavy underline-offset-8">
            All 12 Tenses.
          </span>{' '}
          Mastered by Rule.
        </h1>

        <p className="text-base sm:text-xl text-muted max-w-2xl mx-auto leading-relaxed">
          Type one Present Simple sentence and immediately watch every English tense, passive voice, and reported speech form generate with authentic formulas and Urdu & Hindi translations.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
          <Link
            to="/tenses"
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-yellow hover:bg-[#e5c14d] text-[#1c2e27] font-extrabold text-base shadow-[0_4px_0_rgba(0,0,0,0.25)] transition-all cursor-pointer"
          >
            <Layers className="w-5 h-5 text-[#1c2e27]" />
            <span>Launch Tenses Master Tool</span>
            <ArrowRight className="w-5 h-5" />
          </Link>

          <Link
            to="/dashboard"
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-7 py-4 rounded-2xl bg-surface border border-line hover:border-accent text-fg font-bold text-base shadow-sm transition-all"
          >
            <span>Explore Dashboard</span>
          </Link>
        </div>

        {/* Live Interactive Preview Box */}
        <div id="preview" className="pt-8 text-left max-w-4xl mx-auto">
          <div className="chalkboard-bg text-chalk p-6 sm:p-8 rounded-3xl shadow-2xl space-y-6 border-4 border-[#8a6a3f]">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-yellow"></span>
                <span className="font-mono text-xs uppercase font-bold text-chalkDim tracking-wider">
                  Interactive Workspace Preview
                </span>
              </div>
              <span className="font-urdu text-yellow text-sm font-medium" dir="rtl">
                صرف ایک جملہ لکھیں
              </span>
            </div>

            <div className="space-y-2">
              <label className="text-xs uppercase font-mono tracking-wider text-chalkDim font-bold block">
                Type Sentence
              </label>
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="text"
                  value={demoInput}
                  onChange={e => setDemoInput(e.target.value)}
                  className="flex-1 bg-white/10 border-b-2 border-dashed border-chalkDim focus:border-yellow text-white font-mono text-lg py-2.5 px-3 rounded-t-lg outline-none"
                />
                <Link
                  to={`/tenses?q=${encodeURIComponent(demoInput)}`}
                  className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-yellow text-[#1c2e27] font-extrabold text-sm shadow-md"
                >
                  <span>Build 12 Tenses</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Quick Sample Output Display */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2">
              <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 space-y-1">
                <span className="text-[10px] font-mono uppercase font-bold text-present">
                  Present Continuous
                </span>
                <p className="font-mono text-sm text-white font-medium">I am eating a burger.</p>
                <p className="font-urdu text-yellow text-xs text-right" dir="rtl">
                  میں برگر کھا رہا ہوں
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 space-y-1">
                <span className="text-[10px] font-mono uppercase font-bold text-past">
                  Past Simple
                </span>
                <p className="font-mono text-sm text-white font-medium">I ate a burger.</p>
                <p className="font-urdu text-yellow text-xs text-right" dir="rtl">
                  میں نے برگر کھایا
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 space-y-1">
                <span className="text-[10px] font-mono uppercase font-bold text-future">
                  Passive Voice
                </span>
                <p className="font-mono text-sm text-white font-medium">A burger is eaten by me.</p>
                <p className="font-urdu text-yellow text-xs text-right" dir="rtl">
                  ایک برگر میرے ذریعے کھایا جاتا ہے
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Highlights Grid */}
      <section id="features" className="py-16 sm:py-24 px-4 sm:px-8 max-w-6xl mx-auto space-y-12">
        <div className="text-center space-y-3">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-accent">
            Comprehensive Toolkit
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-fg tracking-tight">
            Designed for Real Linguistic Mastery
          </h2>
          <p className="text-sm sm:text-base text-muted max-w-2xl mx-auto">
            Everything you need to understand English sentence structures, grammar agreement, and translation nuances.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-3xl bg-surface border border-line shadow-card space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-present-soft text-present flex items-center justify-center">
              <Layers className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-fg">Sentence-to-12-Tenses Engine</h3>
            <p className="text-xs sm:text-sm text-muted leading-relaxed">
              Every tense variation (positive, negative, question, negative-interrogative) is calculated mathematically by rule with grammatical word highlighting.
            </p>
          </div>

          <div className="p-6 rounded-3xl bg-surface border border-line shadow-card space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-past-soft text-past flex items-center justify-center">
              <Globe className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-fg">Urdu & Hindi Translation Engine</h3>
            <p className="text-xs sm:text-sm text-muted leading-relaxed">
              Native translation tables with correct grammatical gender, ergative cases (نے / نے), postpositions, and right-to-left Nastaliq typography.
            </p>
          </div>

          <div className="p-6 rounded-3xl bg-surface border border-line shadow-card space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-future-soft text-future flex items-center justify-center">
              <Bot className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-fg">AI Grammar Mentor</h3>
            <p className="text-xs sm:text-sm text-muted leading-relaxed">
              Ask targeted questions, get your sentence mistakes corrected, and explore bilingual grammar explanations anytime.
            </p>
          </div>

          <div className="p-6 rounded-3xl bg-surface border border-line shadow-card space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-accent/10 text-accent flex items-center justify-center">
              <BookOpen className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-fg">Vocabulary & Flashcards</h3>
            <p className="text-xs sm:text-sm text-muted leading-relaxed">
              Interactive flashcard mode with flip reveals, verb forms (V1, V2, V3, V-ing), audio playback, and mastery tracking.
            </p>
          </div>

          <div className="p-6 rounded-3xl bg-surface border border-line shadow-card space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-yellow/10 text-amber-500 flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-fg">Practice & Quizzes</h3>
            <p className="text-xs sm:text-sm text-muted leading-relaxed">
              Test your understanding with instant feedback, rule explanations, score tracking, and progress streaks.
            </p>
          </div>

          <div className="p-6 rounded-3xl bg-surface border border-line shadow-card space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-fg">100% Private & Local</h3>
            <p className="text-xs sm:text-sm text-muted leading-relaxed">
              Your sentences and vocabulary stay inside your browser. No private user data is ever sold or transmitted to ad networks.
            </p>
          </div>
        </div>
      </section>

      {/* 3-Step Learning Workflow */}
      <section id="workflow" className="py-16 sm:py-24 px-4 sm:px-8 bg-surface2/30 border-y border-line">
        <div className="max-w-5xl mx-auto space-y-12">
          <div className="text-center space-y-3">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-accent">
              How It Works
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-fg tracking-tight">
              Three Simple Steps to Grammar Fluency
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center sm:text-left">
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-board text-yellow font-display font-extrabold text-xl flex items-center justify-center shadow-md">
                1
              </div>
              <h3 className="text-lg font-bold text-fg">Enter Any Sentence</h3>
              <p className="text-xs sm:text-sm text-muted leading-relaxed">
                Type a single Present Simple sentence like "I eat a burger in KFC" or select one of our preset examples.
              </p>
            </div>

            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-board text-yellow font-display font-extrabold text-xl flex items-center justify-center shadow-md">
                2
              </div>
              <h3 className="text-lg font-bold text-fg">Explore All 12 Tenses</h3>
              <p className="text-xs sm:text-sm text-muted leading-relaxed">
                Instantly view positive, negative, and interrogative variants in both active and passive voices and reported speech.
              </p>
            </div>

            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-board text-yellow font-display font-extrabold text-xl flex items-center justify-center shadow-md">
                3
              </div>
              <h3 className="text-lg font-bold text-fg">Practice & Master</h3>
              <p className="text-xs sm:text-sm text-muted leading-relaxed">
                Listen to correct native pronunciation, test your knowledge with interactive quizzes, and review saved words.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-16 sm:py-24 px-4 sm:px-8 max-w-4xl mx-auto space-y-8">
        <div className="text-center space-y-3">
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-fg tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-sm text-muted">
            Got questions? We have answers.
          </p>
        </div>

        <div className="bg-surface border border-line rounded-3xl p-6 sm:p-8 shadow-card divide-y divide-line">
          {[
            {
              q: 'Is this a machine translation tool like Google Translate?',
              a: 'No. Tenses Master uses an authentic, rule-based grammatical engine. Every tense formula, pronoun shift, auxiliary verb, and Urdu/Hindi conjugation is derived from linguistic rules rather than statistical guesses.'
            },
            {
              q: 'Can I use this on mobile phones and tablets?',
              a: 'Yes! Tenses Master is fully responsive across desktop, tablets, and smartphones, with a dedicated mobile drawer and touch-friendly controls.'
            },
            {
              q: 'Can I customize the Urdu or Hindi translation words?',
              a: 'Yes. Every generated word can be modified inside the "Translation Settings" panel, and all 12 tenses will automatically update.'
            }
          ].map((item, idx) => (
            <div key={idx} className="py-4 first:pt-0 last:pb-0">
              <button
                type="button"
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                className="w-full flex items-center justify-between text-left font-bold text-base text-fg hover:text-accent transition-colors cursor-pointer"
              >
                <span>{item.q}</span>
                {openFaq === idx ? <ChevronUp className="w-5 h-5 ml-2" /> : <ChevronDown className="w-5 h-5 ml-2" />}
              </button>
              {openFaq === idx && (
                <p className="mt-2 text-sm text-muted leading-relaxed animate-in fade-in">
                  {item.a}
                </p>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 sm:px-8 max-w-6xl mx-auto">
        <div className="chalkboard-bg text-chalk p-8 sm:p-12 rounded-3xl text-center space-y-6 shadow-2xl border-4 border-[#8a6a3f]">
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-white tracking-tight">
            Ready to Master All 12 English Tenses?
          </h2>
          <p className="text-sm sm:text-base text-chalkDim max-w-xl mx-auto">
            Join thousands of learners mastering English grammar with interactive visual formulas and bilingual translations.
          </p>
          <div className="flex justify-center gap-4">
            <Link
              to="/tenses"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-yellow text-[#1c2e27] font-extrabold text-base shadow-lg hover:bg-[#e5c14d] transition-all"
            >
              <span>Start Learning Free</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-line bg-surface py-12 px-4 sm:px-8 text-xs text-muted">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-board text-yellow font-display font-extrabold text-base flex items-center justify-center">
              12
            </div>
            <span className="font-bold text-fg text-sm">Tenses Master</span>
          </div>

          <div className="flex flex-wrap gap-6 text-muted font-medium">
            <Link to="/tenses" className="hover:text-fg">Tenses Tool</Link>
            <Link to="/vocabulary" className="hover:text-fg">Vocabulary</Link>
            <Link to="/lessons" className="hover:text-fg">Lessons</Link>
            <Link to="/practice" className="hover:text-fg">Quizzes</Link>
            <Link to="/support" className="hover:text-fg">Support</Link>
          </div>

          <p className="text-center sm:text-right">
            © {new Date().getFullYear()} Tenses Master. Proprietary English Learning Platform.
          </p>
        </div>
      </footer>
    </div>
  );
};
