import React from 'react';
import { RouterProvider } from 'react-router-dom';
import { router } from './router';
import { ThemeProvider } from '@/context/ThemeContext';
import { AuthProvider } from '@/context/AuthContext';
import { LearningStateProvider } from '@/context/LearningStateContext';

export const App: React.FC = () => {
  return (
    <ThemeProvider>
      <AuthProvider>
        <LearningStateProvider>
          <RouterProvider router={router} />
        </LearningStateProvider>
      </AuthProvider>
    </ThemeProvider>
  );
};

export default App;
