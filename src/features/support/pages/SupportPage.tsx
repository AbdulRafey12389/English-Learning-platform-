import React, { useState } from 'react';
import { HelpCircle, ChevronDown, ChevronUp, MessageSquare, BookOpen, Send, Check } from 'lucide-react';

interface FaqItem {
  q: string;
  a: string;
}

const FAQS: FaqItem[] = [
  {
    q: 'How does the Sentence-to-12-Tenses engine work?',
    a: 'You enter one Present Simple sentence (e.g., "I eat a burger in KFC"). The engine analyzes the subject, looks up the verb lemma and its V1/V2/V3/V-ing forms, determines transitive/intransitive behavior, and generates all 12 English tenses along with positive, negative, interrogative, passive voice, and direct/indirect speech transformations by grammatical rule.'
  },
  {
    q: 'Why does Passive Voice require an object in the sentence?',
    a: 'Passive voice shifts the receiver of the action (Object) into the subject position (e.g., "A burger is eaten by me"). Intransitive verbs like sleep, arrive, go, or sentences without an object cannot form passive sentences because there is no direct object to receive the action.'
  },
  {
    q: 'How do Urdu and Hindi translations work without online APIs?',
    a: 'The application contains authentic built-in dictionaries and conjugation tables for verbs, nouns, adjectives, places, and time adverbs. It conjugates stems based on gender, number, person, and tense (e.g., کھایا، کھاتا ہے، کھا رہا ہے). You can also type custom words in the Translation Settings panel.'
  },
  {
    q: 'What is the difference between Direct and Indirect speech?',
    a: 'Direct speech quotes the exact spoken words with quotation marks ("He said, \'I eat a burger\'"). Indirect speech backshifts the tense one step into the past and adjusts pronouns and time adverbs ("He said that he ate a burger").'
  },
  {
    q: 'How can I practice what I learn?',
    a: 'You can test your skills anytime in the Practice & Quizzes section, practice vocabulary with flashcards, or ask the AI Mentor for explanations and sentence corrections.'
  }
];

export const SupportPage: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [feedback, setFeedback] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (feedback.trim()) {
      setSubmitted(true);
      setFeedback('');
      setTimeout(() => setSubmitted(false), 3000);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      <div>
        <h1 className="text-2xl sm:text-3xl font-display font-extrabold text-fg tracking-tight">
          Help & Learning Support
        </h1>
        <p className="text-sm text-muted mt-1">
          Everything you need to know about navigating Tenses Master, grammar rules, and language learning.
        </p>
      </div>

      {/* FAQs Accordion */}
      <div className="bg-surface border border-line rounded-3xl p-6 sm:p-8 shadow-card space-y-4">
        <h2 className="text-base sm:text-lg font-bold text-fg flex items-center gap-2 mb-4">
          <BookOpen className="w-5 h-5 text-accent" />
          <span>Frequently Asked Questions</span>
        </h2>

        <div className="divide-y divide-line">
          {FAQS.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={idx} className="py-3.5 first:pt-0 last:pb-0">
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between text-left font-bold text-sm sm:text-base text-fg hover:text-accent transition-colors cursor-pointer"
                >
                  <span>{faq.q}</span>
                  {isOpen ? <ChevronUp className="w-4 h-4 ml-2 flex-shrink-0" /> : <ChevronDown className="w-4 h-4 ml-2 flex-shrink-0" />}
                </button>
                {isOpen && (
                  <p className="mt-2 text-xs sm:text-sm text-muted leading-relaxed animate-in fade-in">
                    {faq.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Feedback Form */}
      <div className="bg-surface border border-line rounded-3xl p-6 sm:p-8 shadow-card space-y-4">
        <div className="flex items-center gap-2">
          <MessageSquare className="w-5 h-5 text-accent" />
          <h2 className="text-base sm:text-lg font-bold text-fg">Send Us Feedback or Questions</h2>
        </div>
        <p className="text-xs text-muted">
          Found an unusual grammar rule or have a suggestion to improve the platform? Let us know below.
        </p>

        <form onSubmit={handleSubmit} className="space-y-3">
          <textarea
            rows={3}
            value={feedback}
            onChange={e => setFeedback(e.target.value)}
            placeholder="Type your message, grammar inquiry, or feedback here…"
            className="w-full bg-surface2/60 border border-line rounded-xl p-3 text-sm text-fg outline-none focus:border-accent"
          />

          <div className="flex items-center justify-between">
            <span className="text-xs text-muted">
              {submitted ? (
                <span className="text-emerald-600 dark:text-emerald-400 font-bold flex items-center gap-1">
                  <Check className="w-4 h-4" />
                  <span>Thank you! Your feedback has been received.</span>
                </span>
              ) : (
                'Your input helps improve rules and vocabulary.'
              )}
            </span>

            <button
              type="submit"
              disabled={!feedback.trim()}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-accent text-accent-fg font-bold text-xs sm:text-sm shadow-md hover:bg-accent/90 disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>Submit Message</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
