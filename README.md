# Tenses Master — Modern English Learning Platform

> **One Sentence. All 12 Tenses. Mastered by Rule.**

An enterprise-grade, responsive React + TypeScript platform transformed from the original single-file HTML website, preserving 100% of the custom grammar engine, verb dictionaries, and bilingual Urdu/Hindi translation rules while upgrading to a modern SaaS application architecture.

---

## 🚀 Key Features

### 1. Core Grammar Engine (Preserved & Typed)
- **12 English Tenses**: Present, Past, and Future (Simple, Continuous, Perfect, Perfect Continuous).
- **All 4 Sentence Forms**: Positive, Negative, Interrogative, and Negative-Interrogative.
- **Active & Passive Voice**: Intelligent voice conversion with transitive/intransitive validation.
- **Direct & Indirect Speech**: Backshifting rules, pronoun shifts, and reporting clauses.
- **Word-Level Highlighting**: Distinct role colors for Subject, Helping Verb, Not, Main Verb, Object, Place/Time Adverbs, and By+Agent.
- **Dual View Modes**:
  - **By Tense**: Filter by category (Present, Past, Future, All 12).
  - **By Subject**: Inspect all subjects (I, We, You, They, He, She, It, Ali, Adnan & Zafar, The students, plus custom input) for a chosen tense.

### 2. Rule-Based Urdu & Hindi Translation Engine
- Authentic stem conjugation for verbs (`کھایا، کھاتا ہے، کھا رہا ہے...`).
- Grammatical agreement for gender (masculine/feminine) and number (singular/plural).
- Proper Urdu Nastaliq typography with right-to-left (`dir="rtl"`) direction.
- Real-time vocabulary overrides in the **Translation Settings** panel.

### 3. Modern Application Shell & Navigation
- **Collapsible Desktop Sidebar & Mobile Drawer**: Clean grouping for Main, Learning Assistant, Personal, and Account.
- **Top Navigation**: Contextual breadcrumbs, quick search, theme toggle, notifications popover, and user profile menu.
- **Audio Pronunciation**: Integrated speech synthesis for English sentences and vocabulary.
- **One-Click Copy**: Instant clipboard copy with visual confirmation.

### 4. Rich Learning Modules
- **Dashboard**: Streak counter, daily learning target tracker, quick action jumps, and recent activity.
- **Vocabulary & Flashcards**: Word of the Day, verb forms (V1, V2, V3, V-ing), interactive flip cards, and known/learning status.
- **AI Grammar Mentor (Assistant)**: Dedicated English learning chat assistant with sentence correction and bilingual explanations.
- **Practice & Quizzes**: Multiple choice and tense identification quizzes with instant rule explanations.
- **Grammar Lessons**: Structured guides covering all 12 tenses, passive voice rules, and reported speech.
- **Learning Analytics & History**: Detailed progress breakdown across tense categories and past quiz records.

---

## 🛠️ Technology Stack

- **Framework**: React 19 + TypeScript (strict mode)
- **Bundler**: Vite 8 with optimized Rollup code splitting
- **Styling**: Tailwind CSS with custom theme design tokens
- **Icons**: Lucide React
- **Routing**: React Router DOM (v7)
- **Testing**: Vitest for grammar and translation regression test suites
- **Typography**: Google Fonts (*Bricolage Grotesque*, *Figtree*, *IBM Plex Mono*, *Noto Nastaliq Urdu*, *Noto Sans Devanagari*)

---

## 📁 Project Architecture

```
src/
├── app/
│   ├── App.tsx                    # Root application wrapping providers
│   └── router.tsx                 # Route definitions and layout mapping
├── components/
│   └── layout/
│       ├── AppLayout.tsx          # Main shell coordinating sidebar and top nav
│       ├── Sidebar.tsx            # Collapsible desktop sidebar & mobile drawer
│       └── TopNav.tsx             # Breadcrumbs, search, theme toggler, profile menu
├── context/
│   ├── AuthContext.tsx            # Demo session management & learner profile
│   ├── LearningStateContext.tsx   # Saved words, notes, bookmarks, history, quizzes
│   └── ThemeContext.tsx           # Light, dark, and system theme manager
├── features/
│   ├── assistant/pages/           # Learning Chat Assistant page
│   ├── bookmarks/pages/           # Bookmarked topics page
│   ├── dashboard/pages/           # Learning overview & progress dashboard
│   ├── history/pages/             # Sentence generation history
│   ├── lessons/pages/             # Structured grammar lessons reference
│   ├── notes/pages/               # Personal student learning notes
│   ├── practice/pages/            # Interactive grammar quizzes & explanations
│   ├── profile/pages/             # User profile & target language goals
│   ├── progress/pages/            # Streak & tense mastery analytics
│   ├── settings/pages/            # App preferences, theme, and language defaults
│   ├── support/pages/             # FAQ accordion & feedback form
│   ├── tenses/                    # Core Tenses Master Feature
│   │   ├── components/            # ChalkboardHero, TenseControlsBar, TenseCard, etc.
│   │   ├── data/                  # Verb dictionaries, subjects, and translation data
│   │   ├── engine/                # GrammarEngine and TranslationEngine (source of truth)
│   │   ├── hooks/                 # useTensesMaster custom hook
│   │   └── types/                 # TypeScript interfaces and types
│   └── vocabulary/pages/          # Word of the Day, Flashcards, and Saved Words
├── pages/
│   ├── ForgotPasswordPage.tsx     # Password recovery interface
│   ├── LandingPage.tsx            # Public marketing landing page
│   ├── LoginPage.tsx              # Sign In interface with 1-click demo entry
│   ├── NotFoundPage.tsx           # 404 handler
│   └── SignupPage.tsx             # New student registration interface
├── index.css                      # Global styles, CSS tokens, and font classes
└── main.tsx                       # React application entry point
```

---

## 💻 Getting Started Locally

### Prerequisites
- Node.js (v18 or higher recommended)
- npm or yarn

### Installation
```bash
# Install project dependencies
npm install
```

### Running Development Server
```bash
npm run dev
```
Open `http://localhost:5173` in your browser.

### Running Regression Tests
```bash
npm run test
```
Executes the comprehensive Vitest suite verifying verb morphology, parsing, all 12 tense generations, voice transformations, speech shifts, and Urdu/Hindi translations.

### Building for Production
```bash
npm run build
```
Creates an optimized, minified production build in the `dist/` directory.

---

## 🔒 Source Code Protection & Privacy

- All sentence parsing, grammar logic, and vocabulary lookups execute entirely **client-side** in the browser.
- No third-party tracking scripts or remote analytics are loaded.
- Sensitive environment configurations use `.env.example` as a template without exposing secrets.

---

## 🔮 Future Backend Integration Points

The application is structured for seamless backend connectivity:
1. **Authentication API**: Replace `AuthContext` demo state with JWT/OAuth session endpoints (`/api/auth/login`, `/api/auth/signup`).
2. **AI Assistant API**: Connect `AssistantPage` to a secure backend endpoint (`/api/assistant/chat`) utilizing OpenAI, Gemini, or Claude without exposing API keys on the frontend.
3. **Database Persistence**: Sync `savedWords`, `quizRecords`, and `notes` with MongoDB / PostgreSQL database tables.
