import React, { useState, useRef, useEffect } from 'react';
import { Bot, Send, Sparkles, User, AlertCircle, RefreshCw, CheckCircle2, BookOpen } from 'lucide-react';

interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  content: string;
  timestamp: string;
  correction?: {
    original: string;
    corrected: string;
    explanation: string;
  };
  urduExplanation?: string;
}

const EXAMPLE_PROMPTS = [
  'Explain Present Perfect vs Past Simple with Urdu examples',
  'Check my sentence: "She don\'t likes apples."',
  'How do I convert "I eat a burger" to passive voice?',
  'Why do we use "have been + ing" in Present Perfect Continuous?'
];

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: 'm-1',
    sender: 'assistant',
    content:
      'Hello! I am your English Grammar Assistant. You can ask me any question about English tenses, verb forms, sentence corrections, or Urdu/Hindi explanations. Try asking one of the suggested prompts below or type your own sentence!',
    timestamp: 'Just now',
    urduExplanation: 'خوش آمدید! آپ انگریزی گرامر، زمانوں اور جملوں کی درستی کے بارے میں کوئی بھی سوال پوچھ سکتے ہیں۔'
  }
];

export const AssistantPage: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const generateLocalResponse = (prompt: string): ChatMessage => {
    const low = prompt.toLowerCase();

    // Check sentence correction
    if (low.includes("she don't") || low.includes("he don't")) {
      return {
        id: 'msg-' + Date.now(),
        sender: 'assistant',
        content: 'Here is the correction and grammatical explanation for your sentence:',
        correction: {
          original: prompt,
          corrected: 'She does not like apples.',
          explanation:
            'Third-person singular subjects (He, She, It, singular names) take "does not" instead of "do not". Additionally, after "does", the verb returns to its base form V1 ("like", not "likes").'
        },
        urduExplanation:
          'واحد غائب (He/She/It) کے ساتھ "does not" استعمال ہوتا ہے، اور اس کے بعد فعل کی پہلی شکل (V1) آتی ہے۔',
        timestamp: 'Just now'
      };
    }

    if (low.includes('present perfect vs past simple') || low.includes('past simple vs present perfect')) {
      return {
        id: 'msg-' + Date.now(),
        sender: 'assistant',
        content:
          '**Present Perfect vs Past Simple:**\n\n1. **Past Simple (ماضی مطلق):** Used for actions finished in the past at a definite time (e.g., "I ate a burger yesterday" = میں نے کل برگر کھایا).\n\n2. **Present Perfect (حال مکمل):** Used for actions that happened in the past but have a direct connection or relevance to the present moment, without a specific past time word (e.g., "I have eaten a burger" = میں برگر کھا چکا ہوں).\n\n**Key Rule:** Never use specific past time words like "yesterday" or "in 2020" with Present Perfect!',
        urduExplanation:
          'ماضی مطلق (Past Simple) میں کام ختم ہو چکا ہوتا ہے اور وقت معلوم ہوتا ہے، جبکہ حال مکمل (Present Perfect) کا تعلق موجودہ لمحے سے ہوتا ہے۔',
        timestamp: 'Just now'
      };
    }

    if (low.includes('passive voice') || low.includes('passive')) {
      return {
        id: 'msg-' + Date.now(),
        sender: 'assistant',
        content:
          '**Passive Voice Conversion Formula:**\n\n• Active: Subject + Verb + Object (e.g., "I eat a burger")\n• Passive: Object + Helping Verb + V3 (Past Participle) + by + Subject\n\n**Example:**\n"A burger is eaten by me in KFC."\n\nIn Urdu, passive voice adds "جانا" (e.g. کھایا جاتا ہے). Intransitive verbs (like sleep, go, arrive) do not have objects and therefore cannot be converted into passive voice.',
        urduExplanation:
          'مجہول جملے (Passive Voice) میں مفعول (Object) کو شروع میں لایا جاتا ہے اور فعل کی تیسری شکل (V3) استعمال ہوتی ہے۔',
        timestamp: 'Just now'
      };
    }

    // Default intelligent educational reply
    return {
      id: 'msg-' + Date.now(),
      sender: 'assistant',
      content: `That is a great question about English grammar! In our 12 Tenses framework:\n\n• **Present:** Simple (Routine), Continuous (Ongoing), Perfect (Completed), Perfect Continuous (Duration)\n• **Past:** Simple (Past action), Continuous (Past ongoing), Perfect (Had happened), Perfect Continuous (Duration in past)\n• **Future:** Simple (Will happen), Continuous (Will be ongoing), Perfect (Will have completed), Perfect Continuous (Will have been ongoing)\n\nYou can also enter your sentence into the main **Tenses Master** page to see all 12 tenses with formulas and translations generated automatically!`,
      urduExplanation:
        'آپ اس جملے کو ٹینز ماسٹر ٹول میں بھی لکھ سکتے ہیں تاکہ تمام 12 زمانوں کے قواعد اور ترجمہ فوری دیکھا جا سکے۔',
      timestamp: 'Just now'
    };
  };

  const handleSendMessage = (textToSend?: string) => {
    const text = (textToSend || inputValue).trim();
    if (!text) return;

    const userMsg: ChatMessage = {
      id: 'u-' + Date.now(),
      sender: 'user',
      content: text,
      timestamp: 'Just now'
    };

    setMessages(prev => [...prev, userMsg]);
    setInputValue('');
    setIsTyping(true);

    // Simulate intelligent response after short realistic delay
    setTimeout(() => {
      const response = generateLocalResponse(text);
      setMessages(prev => [...prev, response]);
      setIsTyping(false);
    }, 600);
  };

  return (
    <div className="max-w-4xl mx-auto flex flex-col h-[calc(100vh-8.5rem)] pb-2 space-y-4">
      {/* Header with backend connection indicator */}
      <div className="flex items-center justify-between p-3.5 rounded-2xl bg-surface border border-line shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-accent text-accent-fg flex items-center justify-center shadow-sm">
            <Bot className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-sm sm:text-base font-bold text-fg flex items-center gap-2">
              <span>English Learning AI Mentor</span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-yellow/20 text-yellow font-bold uppercase">
                Demo Mode
              </span>
            </h1>
            <p className="text-xs text-muted">
              Specialized exclusively in English tenses, grammar rules, and Urdu/Hindi explanations.
            </p>
          </div>
        </div>

        <div className="hidden sm:flex items-center gap-1.5 text-xs text-muted font-mono bg-surface2 px-2.5 py-1 rounded-lg">
          <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
          <span>Offline Grammar Engine Ready</span>
        </div>
      </div>

      {/* Messages Feed */}
      <div className="flex-1 overflow-y-auto space-y-4 p-4 rounded-2xl bg-surface border border-line shadow-card">
        {messages.map(msg => (
          <div
            key={msg.id}
            className={`flex items-start gap-3 ${
              msg.sender === 'user' ? 'flex-row-reverse' : 'flex-row'
            }`}
          >
            <div
              className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 text-xs font-bold ${
                msg.sender === 'user'
                  ? 'bg-board text-yellow'
                  : 'bg-accent text-accent-fg'
              }`}
            >
              {msg.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
            </div>

            <div
              className={`max-w-[85%] sm:max-w-[75%] rounded-2xl p-4 text-sm leading-relaxed ${
                msg.sender === 'user'
                  ? 'bg-accent text-accent-fg rounded-tr-sm shadow-sm'
                  : 'bg-surface2/70 text-fg rounded-tl-sm border border-line/60'
              }`}
            >
              <div className="whitespace-pre-wrap">{msg.content}</div>

              {/* Correction Card if present */}
              {msg.correction && (
                <div className="mt-3 p-3 rounded-xl bg-surface border border-line text-xs space-y-2">
                  <div className="flex items-center gap-1.5 font-bold text-emerald-600 dark:text-emerald-400">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Correction:</span>
                  </div>
                  <div className="line-through text-red-500/80">
                    {msg.correction.original}
                  </div>
                  <div className="font-semibold text-fg bg-emerald-50 dark:bg-emerald-950/30 p-2 rounded-lg border border-emerald-200 dark:border-emerald-800/40">
                    {msg.correction.corrected}
                  </div>
                  <p className="text-muted leading-relaxed">
                    {msg.correction.explanation}
                  </p>
                </div>
              )}

              {/* Urdu Explanation */}
              {msg.urduExplanation && (
                <div className="mt-2.5 pt-2 border-t border-line/40 font-urdu text-right text-base text-accent leading-relaxed" dir="rtl">
                  {msg.urduExplanation}
                </div>
              )}

              <span className="block mt-1 text-[10px] text-muted/70 text-right font-mono">
                {msg.timestamp}
              </span>
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-accent text-accent-fg flex items-center justify-center text-xs">
              <Bot className="w-4 h-4" />
            </div>
            <div className="bg-surface2 p-3 rounded-2xl rounded-tl-sm flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-accent animate-bounce"></span>
              <span className="w-2 h-2 rounded-full bg-accent animate-bounce [animation-delay:0.2s]"></span>
              <span className="w-2 h-2 rounded-full bg-accent animate-bounce [animation-delay:0.4s]"></span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Suggested Prompts */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs">
        <span className="text-muted font-mono flex items-center gap-1 flex-shrink-0">
          <Sparkles className="w-3.5 h-3.5 text-yellow" />
          <span>Suggestions:</span>
        </span>
        {EXAMPLE_PROMPTS.map((prompt, i) => (
          <button
            key={i}
            type="button"
            onClick={() => handleSendMessage(prompt)}
            className="whitespace-nowrap px-3 py-1.5 rounded-full bg-surface border border-line text-xs text-muted hover:text-fg hover:border-accent transition-colors flex-shrink-0"
          >
            {prompt}
          </button>
        ))}
      </div>

      {/* Composer Input Bar */}
      <form
        onSubmit={e => {
          e.preventDefault();
          handleSendMessage();
        }}
        className="flex items-center gap-2 bg-surface p-2 rounded-2xl border border-line shadow-card"
      >
        <input
          type="text"
          value={inputValue}
          onChange={e => setInputValue(e.target.value)}
          placeholder="Ask a question about tenses, sentences, or translations…"
          className="flex-1 bg-transparent px-3 py-2 text-sm text-fg outline-none placeholder:text-muted/60"
        />
        <button
          type="submit"
          disabled={!inputValue.trim()}
          className="p-2.5 rounded-xl bg-accent text-accent-fg disabled:opacity-40 disabled:cursor-not-allowed hover:bg-accent/90 transition-colors shadow-sm"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
};
