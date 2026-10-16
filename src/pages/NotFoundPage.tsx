import React from 'react';
import { Link } from 'react-router-dom';
import { Layers, ArrowLeft, Home } from 'lucide-react';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-bg text-fg font-body flex flex-col justify-center items-center px-4 text-center">
      <div className="w-16 h-16 rounded-3xl bg-board text-yellow font-display font-extrabold text-3xl flex items-center justify-center shadow-lg border border-yellow/20 mb-6">
        404
      </div>
      <h1 className="text-3xl sm:text-4xl font-display font-extrabold text-fg tracking-tight">
        Page Not Found
      </h1>
      <p className="mt-2 text-sm text-muted max-w-md">
        The grammar lesson or tool page you requested does not exist or has been moved.
      </p>

      <div className="mt-6 flex flex-wrap gap-3 justify-center">
        <Link
          to="/"
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-line bg-surface text-fg font-bold text-xs sm:text-sm hover:bg-surface2 transition-colors"
        >
          <Home className="w-4 h-4" />
          <span>Go to Home</span>
        </Link>
        <Link
          to="/tenses"
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-accent text-accent-fg font-bold text-xs sm:text-sm shadow-md hover:bg-accent/90 transition-colors"
        >
          <Layers className="w-4 h-4" />
          <span>Launch Tenses Master</span>
        </Link>
      </div>
    </div>
  );
};
