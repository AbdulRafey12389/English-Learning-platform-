import React from 'react';
import { createBrowserRouter, Navigate } from 'react-router-dom';
import { AppLayout } from '@/components/layout/AppLayout';

// Public pages
import { LandingPage } from '@/pages/LandingPage';
import { LoginPage } from '@/pages/LoginPage';
import { SignupPage } from '@/pages/SignupPage';
import { ForgotPasswordPage } from '@/pages/ForgotPasswordPage';
import { NotFoundPage } from '@/pages/NotFoundPage';

// Learning Modules
import { DashboardPage } from '@/features/dashboard/pages/DashboardPage';
import { TensesMasterPage } from '@/features/tenses/pages/TensesMasterPage';
import { VocabularyPage } from '@/features/vocabulary/pages/VocabularyPage';
import { LessonsPage } from '@/features/lessons/pages/LessonsPage';
import { PracticePage } from '@/features/practice/pages/PracticePage';
import { AssistantPage } from '@/features/assistant/pages/AssistantPage';
import { SavedWordsPage } from '@/features/vocabulary/pages/SavedWordsPage';
import { NotesPage } from '@/features/notes/pages/NotesPage';
import { ProgressPage } from '@/features/progress/pages/ProgressPage';
import { BookmarksPage } from '@/features/bookmarks/pages/BookmarksPage';
import { HistoryPage } from '@/features/history/pages/HistoryPage';
import { ProfilePage } from '@/features/profile/pages/ProfilePage';
import { SettingsPage } from '@/features/settings/pages/SettingsPage';
import { SupportPage } from '@/features/support/pages/SupportPage';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <LandingPage />
  },
  {
    path: '/login',
    element: <LoginPage />
  },
  {
    path: '/signup',
    element: <SignupPage />
  },
  {
    path: '/forgot-password',
    element: <ForgotPasswordPage />
  },
  {
    element: <AppLayout />,
    children: [
      {
        path: '/dashboard',
        element: <DashboardPage />
      },
      {
        path: '/tenses',
        element: <TensesMasterPage />
      },
      {
        path: '/vocabulary',
        element: <VocabularyPage />
      },
      {
        path: '/lessons',
        element: <LessonsPage />
      },
      {
        path: '/practice',
        element: <PracticePage />
      },
      {
        path: '/assistant',
        element: <AssistantPage />
      },
      {
        path: '/saved-words',
        element: <SavedWordsPage />
      },
      {
        path: '/notes',
        element: <NotesPage />
      },
      {
        path: '/progress',
        element: <ProgressPage />
      },
      {
        path: '/bookmarks',
        element: <BookmarksPage />
      },
      {
        path: '/history',
        element: <HistoryPage />
      },
      {
        path: '/profile',
        element: <ProfilePage />
      },
      {
        path: '/settings',
        element: <SettingsPage />
      },
      {
        path: '/support',
        element: <SupportPage />
      }
    ]
  },
  {
    path: '*',
    element: <NotFoundPage />
  }
]);
