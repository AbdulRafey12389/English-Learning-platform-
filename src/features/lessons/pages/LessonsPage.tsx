import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  GraduationCap,
  ChevronDown,
  ChevronUp,
  Layers,
  BookOpen,
  ArrowRight,
  CheckCircle2
} from 'lucide-react';
import { TENSES } from '@/features/tenses/engine/grammarEngine';

interface LessonModule {
  id: string;
  title: string;
  urduTitle: string;
  description: string;
  category: 'present' | 'past' | 'future' | 'voice' | 'speech';
  formulas: {
    name: string;
    rule: string;
    example: string;
    urdu: string;
  }[];
  tips: string[];
}

const LESSON_MODULES: LessonModule[] = [
  {
    id: 'les-present',
    title: 'The 4 Present Tenses',
    urduTitle: 'حال کے چاروں زمانے',
    description:
      'Master Present Simple (routine), Present Continuous (happening now), Present Perfect (recent completion), and Present Perfect Continuous (duration).',
    category: 'present',
    formulas: [
      {
        name: 'Present Simple',
        rule: 'Subject + V1 (s/es) + Object',
        example: 'I eat a burger. / She plays cricket.',
        urdu: 'وہ کرکٹ کھیلتی ہے (تا ہے، تی ہے، تے ہیں)'
      },
      {
        name: 'Present Continuous',
        rule: 'Subject + is/am/are + V-ing + Object',
        example: 'He is writing a letter.',
        urdu: 'وہ خط لکھ رہا ہے (رہا ہے، رہی ہے)'
      },
      {
        name: 'Present Perfect',
        rule: 'Subject + has/have + V3 + Object',
        example: 'We have finished our homework.',
        urdu: 'ہم کام ختم کر چکے ہیں (چکا ہے، چکی ہے)'
      },
      {
        name: 'Present Perfect Continuous',
        rule: 'Subject + has/have + been + V-ing + Object + since/for',
        example: 'They have been playing since morning.',
        urdu: 'وہ صبح سے کھیل رہے ہیں (رہا ہے ... وقت کے ساتھ)'
      }
    ],
    tips: [
      'Singular subjects (He, She, It) take "does", "is", and "has".',
      'Use "since" for exact points in time (since 2 PM, since morning) and "for" for duration (for 2 hours).'
    ]
  },
  {
    id: 'les-past',
    title: 'The 4 Past Tenses',
    urduTitle: 'ماضی کے چاروں زمانے',
    description:
      'Express actions in the past with Past Simple, Past Continuous, Past Perfect, and Past Perfect Continuous.',
    category: 'past',
    formulas: [
      {
        name: 'Past Simple',
        rule: 'Subject + V2 (Past form) + Object',
        example: 'I ate a burger in KFC yesterday.',
        urdu: 'میں نے کل برگر کھایا (ا، ی، ے)'
      },
      {
        name: 'Past Continuous',
        rule: 'Subject + was/were + V-ing + Object',
        example: 'She was sleeping when I called.',
        urdu: 'وہ سو رہی تھی (رہا تھا، رہی تھی)'
      },
      {
        name: 'Past Perfect',
        rule: 'Subject + had + V3 + Object',
        example: 'The train had left before we arrived.',
        urdu: 'ٹرین روانہ ہو چکی تھی (چکا تھا)'
      },
      {
        name: 'Past Perfect Continuous',
        rule: 'Subject + had been + V-ing + since/for',
        example: 'He had been studying for 3 hours.',
        urdu: 'وہ تین گھنٹے سے پڑھ رہا تھا'
      }
    ],
    tips: [
      'In negative and interrogative Past Simple, use "did" and revert the verb to V1 ("did not write", not "did not wrote").',
      'Past Perfect is used when one past event happened before another past event.'
    ]
  },
  {
    id: 'les-future',
    title: 'The 4 Future Tenses',
    urduTitle: 'مستقبل کے چاروں زمانے',
    description:
      'Talk about future intentions, plans, and projections using will, will be, will have, and will have been.',
    category: 'future',
    formulas: [
      {
        name: 'Future Simple',
        rule: 'Subject + will + V1 + Object',
        example: 'I will buy a new laptop.',
        urdu: 'میں نیا لیپ ٹاپ خریدوں گا (گا، گی، گے)'
      },
      {
        name: 'Future Continuous',
        rule: 'Subject + will be + V-ing + Object',
        example: 'We will be travelling tomorrow.',
        urdu: 'ہم کل سفر کر رہے ہوں گے (رہا ہوگا)'
      },
      {
        name: 'Future Perfect',
        rule: 'Subject + will have + V3 + Object',
        example: 'She will have graduated by next year.',
        urdu: 'وہ اگلے سال تک فارغ التحصیل ہو چکی ہوگی'
      },
      {
        name: 'Future Perfect Continuous',
        rule: 'Subject + will have been + V-ing + since/for',
        example: 'They will have been living here for 10 years.',
        urdu: 'وہ دس سال سے یہاں رہ رہے ہوں گے'
      }
    ],
    tips: [
      'Modern English commonly uses "will" for all subjects (I, We, You, They, He, She, It).',
      '"Shall" can be used formally with I and We for offers and suggestions.'
    ]
  },
  {
    id: 'les-voice',
    title: 'Active & Passive Voice Rules',
    urduTitle: 'معروف اور مجہول جملے',
    description:
      'Learn how to shift focus from the doer of the action (Subject) to the receiver (Object).',
    category: 'voice',
    formulas: [
      {
        name: 'Basic Passive Rule',
        rule: 'Object + Suitable Helping Verb + V3 (Past Participle) + by + Agent',
        example: 'Active: "I eat a burger" -> Passive: "A burger is eaten by me"',
        urdu: 'ایک برگر میرے ذریعے کھایا جاتا ہے'
      },
      {
        name: 'Continuous Passive Rule',
        rule: 'Object + is/am/are/was/were + being + V3 + by + Agent',
        example: '"She is driving a car" -> "A car is being driven by her"',
        urdu: 'گاڑی اس کے ذریعے چلائی جا رہی ہے'
      }
    ],
    tips: [
      'Intransitive verbs (go, sleep, die, cry, come, rain) have no object and CANNOT form passive voice.',
      'Pronouns shift from subject case to object case: I -> me, he -> him, she -> her, they -> them.'
    ]
  },
  {
    id: 'les-speech',
    title: 'Direct & Indirect Speech',
    urduTitle: 'بلا واسطہ اور بالواسطہ گفتگو',
    description:
      'Understand how reporting clauses, backshifting tenses, and pronoun changes work in indirect reporting.',
    category: 'speech',
    formulas: [
      {
        name: 'Present to Past Backshift',
        rule: 'Direct: "He said, \'I eat a burger\'" -> Indirect: "He said that he ate a burger"',
        example: 'Present Simple shifts one step back to Past Simple.',
        urdu: 'اس نے کہا کہ اس نے برگر کھایا'
      },
      {
        name: 'Questions in Indirect Speech',
        rule: 'Direct: "He asked, \'Do you eat?\'" -> Indirect: "He asked if I ate."',
        example: 'Use "asked if" or "asked whether" for yes/no questions.',
        urdu: 'اس نے پوچھا کہ کیا میں کھاتا ہوں'
      }
    ],
    tips: [
      'Time words also shift: today -> that day, tomorrow -> the next day, now -> then.',
      'Quotation marks are dropped in indirect speech.'
    ]
  }
];

export const LessonsPage: React.FC = () => {
  const [expandedId, setExpandedId] = useState<string>('les-present');

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-12">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-display font-extrabold text-fg tracking-tight">
          Grammar Lessons & Reference
        </h1>
        <p className="text-sm text-muted mt-1">
          In-depth guides explaining English tense structures, voice transformations, and reporting speech with Urdu translations.
        </p>
      </div>

      {/* Lesson Modules Accordion */}
      <div className="space-y-4">
        {LESSON_MODULES.map(module => {
          const isExpanded = expandedId === module.id;

          return (
            <div
              key={module.id}
              className="bg-surface border border-line rounded-2xl shadow-card overflow-hidden transition-all"
            >
              <button
                type="button"
                onClick={() => setExpandedId(isExpanded ? '' : module.id)}
                className="w-full p-5 sm:px-6 flex items-center justify-between text-left hover:bg-surface2/30 transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-accent/10 text-accent flex items-center justify-center flex-shrink-0">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-fg flex items-center gap-2">
                      <span>{module.title}</span>
                      <span className="font-urdu text-sm text-muted font-normal" dir="rtl">
                        ({module.urduTitle})
                      </span>
                    </h3>
                    <p className="text-xs text-muted mt-0.5 line-clamp-1">{module.description}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-muted">
                  {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                </div>
              </button>

              {isExpanded && (
                <div className="p-5 sm:p-6 border-t border-line bg-surface2/20 space-y-6 animate-in fade-in">
                  <p className="text-sm text-fg leading-relaxed">{module.description}</p>

                  {/* Formulas List */}
                  <div className="space-y-3">
                    <h4 className="text-xs font-mono uppercase font-bold text-muted tracking-wider">
                      Formulas & Examples
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {module.formulas.map((f, idx) => (
                        <div
                          key={idx}
                          className="p-4 rounded-xl bg-surface border border-line space-y-2"
                        >
                          <span className="text-xs font-mono font-bold uppercase text-accent block">
                            {f.name}
                          </span>
                          <div className="p-2 rounded bg-surface2 font-mono text-xs text-fg font-medium">
                            {f.rule}
                          </div>
                          <p className="text-xs text-muted italic">"{f.example}"</p>
                          <p className="font-urdu text-xs text-muted text-right" dir="rtl">
                            {f.urdu}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Pro Tips */}
                  <div className="p-4 rounded-xl bg-accent/5 border border-accent/20 space-y-2">
                    <h4 className="text-xs font-mono uppercase font-bold text-accent tracking-wider">
                      Important Rules & Tips
                    </h4>
                    <ul className="space-y-1.5 text-xs text-muted">
                      {module.tips.map((tip, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                          <span>{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* CTA to test in Tenses Master */}
                  <div className="pt-2 flex justify-end">
                    <Link
                      to="/tenses"
                      className="inline-flex items-center gap-2 text-xs font-bold px-4 py-2 rounded-xl bg-accent text-accent-fg hover:bg-accent/90 transition-colors shadow-sm"
                    >
                      <Layers className="w-3.5 h-3.5" />
                      <span>Test in Tenses Master</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
