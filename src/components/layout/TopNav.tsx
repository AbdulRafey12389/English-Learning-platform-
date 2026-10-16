import React, { useState, useRef, useEffect } from 'react';
import { useLocation, Link, useNavigate } from 'react-router-dom';
import {
  Menu,
  Sun,
  Moon,
  Bell,
  Search,
  User,
  Settings,
  HelpCircle,
  LogOut,
  ChevronDown,
  Sparkles,
  CheckCircle2
} from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';
import { useAuth } from '@/context/AuthContext';

interface TopNavProps {
  onOpenMobile: () => void;
  isCollapsed: boolean;
}

export const TopNav: React.FC<TopNavProps> = ({ onOpenMobile, isCollapsed }) => {
  const { theme, effectiveTheme, setTheme } = useTheme();
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const profileRef = useRef<HTMLDivElement>(null);
  const notifRef = useRef<HTMLDivElement>(null);

  // Close dropdowns on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setIsProfileOpen(false);
      }
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setIsNotificationsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Compute page title and breadcrumbs
  const getPageInfo = () => {
    const path = location.pathname;
    if (path === '/dashboard') return { title: 'Dashboard', sub: 'Overview & daily targets' };
    if (path === '/tenses') return { title: 'Tenses Master', sub: 'One sentence. All 12 tenses.' };
    if (path === '/vocabulary') return { title: 'Vocabulary & Flashcards', sub: 'Word of the day & practice' };
    if (path === '/lessons') return { title: 'Grammar Lessons', sub: 'Structured reference & formulas' };
    if (path === '/practice') return { title: 'Practice & Quizzes', sub: 'Test your understanding' };
    if (path === '/assistant') return { title: 'Learning Chat Assistant', sub: 'English learning AI mentor' };
    if (path === '/saved-words') return { title: 'Saved Words', sub: 'Your personal vocabulary list' };
    if (path === '/notes') return { title: 'Learning Notes', sub: 'Rules and grammar insights' };
    if (path === '/progress') return { title: 'Learning Progress', sub: 'Streaks & mastery analytics' };
    if (path === '/bookmarks') return { title: 'Bookmarks', sub: 'Quick access to saved topics' };
    if (path === '/history') return { title: 'Learning History', sub: 'Recently generated sentences' };
    if (path === '/profile') return { title: 'User Profile', sub: 'Account and learning goals' };
    if (path === '/settings') return { title: 'Preferences & Settings', sub: 'Themes, fonts, and language' };
    if (path === '/support') return { title: 'Help & Support', sub: 'Grammar FAQs and guide' };
    return { title: 'Tenses Master', sub: 'English Learning Platform' };
  };

  const pageInfo = getPageInfo();

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/tenses?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
    }
  };

  return (
    <header className="h-16 bg-surface/90 backdrop-blur-md border-b border-line px-4 sm:px-6 flex items-center justify-between sticky top-0 z-30 transition-colors">
      {/* Left: Mobile Toggle & Page Title / Breadcrumbs */}
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onOpenMobile}
          className="lg:hidden p-2 rounded-xl text-muted hover:text-fg hover:bg-surface2 transition-colors"
          aria-label="Open navigation menu"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="flex flex-col truncate">
          <div className="flex items-center gap-2">
            <h2 className="text-base sm:text-lg font-display font-bold text-fg truncate">
              {pageInfo.title}
            </h2>
            <span className="hidden md:inline-block text-xs font-mono px-2 py-0.5 rounded-full bg-surface2 text-muted">
              English • اردو • हिन्दी
            </span>
          </div>
          <p className="text-xs text-muted truncate hidden sm:block">
            {pageInfo.sub}
          </p>
        </div>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Quick Search Bar */}
        <form onSubmit={handleSearchSubmit} className="hidden md:flex relative items-center">
          <Search className="w-4 h-4 text-muted absolute left-3 pointer-events-none" />
          <input
            type="text"
            placeholder="Type sentence or verb…"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-48 lg:w-64 bg-surface2/60 border border-line rounded-xl pl-9 pr-3 py-1.5 text-xs text-fg placeholder:text-muted/60 outline-none focus:border-accent transition-all"
          />
        </form>

        {/* Theme Toggle */}
        <button
          type="button"
          onClick={() => setTheme(effectiveTheme === 'dark' ? 'light' : 'dark')}
          className="p-2 rounded-xl text-muted hover:text-fg hover:bg-surface2 border border-line transition-colors"
          title={`Switch to ${effectiveTheme === 'dark' ? 'light' : 'dark'} mode`}
          aria-label="Toggle theme"
        >
          {effectiveTheme === 'dark' ? (
            <Sun className="w-4 h-4 text-yellow" />
          ) : (
            <Moon className="w-4 h-4 text-muted" />
          )}
        </button>

        {/* Notifications Popover */}
        <div className="relative" ref={notifRef}>
          <button
            type="button"
            onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
            className="p-2 rounded-xl text-muted hover:text-fg hover:bg-surface2 border border-line relative transition-colors"
            title="Notifications"
            aria-label="Notifications"
          >
            <Bell className="w-4 h-4" />
            <span className="w-2 h-2 rounded-full bg-accent absolute top-1.5 right-1.5"></span>
          </button>

          {isNotificationsOpen && (
            <div className="absolute right-0 mt-2 w-72 sm:w-80 bg-surface border border-line rounded-2xl shadow-xl p-3 z-50">
              <div className="flex items-center justify-between pb-2 mb-2 border-b border-line">
                <span className="font-bold text-xs text-fg">Notifications</span>
                <span className="text-[10px] font-mono text-muted bg-surface2 px-1.5 py-0.5 rounded">
                  2 new
                </span>
              </div>
              <div className="space-y-2 text-xs">
                <div className="p-2 rounded-lg bg-surface2/50 flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-fg">Grammar engine updated</p>
                    <p className="text-muted text-[11px]">All 12 tenses with Urdu/Hindi are ready.</p>
                  </div>
                </div>
                <div className="p-2 rounded-lg bg-surface2/50 flex items-start gap-2">
                  <Sparkles className="w-4 h-4 text-yellow mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-fg">Daily streak achieved!</p>
                    <p className="text-muted text-[11px]">You have completed 4 days in a row.</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* User Profile Dropdown */}
        <div className="relative" ref={profileRef}>
          <button
            type="button"
            onClick={() => setIsProfileOpen(!isProfileOpen)}
            className="flex items-center gap-2 p-1 pl-2 rounded-xl hover:bg-surface2 border border-line transition-colors"
          >
            <div className="w-7 h-7 rounded-lg bg-board text-yellow font-display font-extrabold text-xs flex items-center justify-center border border-yellow/20">
              {user ? user.name.charAt(0).toUpperCase() : 'L'}
            </div>
            <div className="hidden sm:flex flex-col text-left">
              <span className="text-xs font-bold text-fg leading-tight">
                {user ? user.name : 'Guest Learner'}
              </span>
              <span className="text-[10px] text-muted leading-tight">
                {user ? user.level : 'Demo Mode'}
              </span>
            </div>
            <ChevronDown className="w-3.5 h-3.5 text-muted mr-1" />
          </button>

          {isProfileOpen && (
            <div className="absolute right-0 mt-2 w-56 bg-surface border border-line rounded-2xl shadow-xl py-2 z-50">
              <div className="px-4 py-2 border-b border-line mb-1">
                <p className="font-bold text-sm text-fg truncate">
                  {user ? user.name : 'Guest Learner'}
                </p>
                <p className="text-xs text-muted truncate">
                  {user ? user.email : 'guest@example.com'}
                </p>
                <span className="inline-block mt-1 text-[10px] font-mono px-2 py-0.5 rounded bg-accent/10 text-accent font-semibold">
                  Demo Session
                </span>
              </div>

              <div className="space-y-0.5 px-1.5">
                <Link
                  to="/profile"
                  onClick={() => setIsProfileOpen(false)}
                  className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium text-muted hover:text-fg hover:bg-surface2 transition-colors"
                >
                  <User className="w-4 h-4" />
                  <span>Profile Overview</span>
                </Link>
                <Link
                  to="/settings"
                  onClick={() => setIsProfileOpen(false)}
                  className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium text-muted hover:text-fg hover:bg-surface2 transition-colors"
                >
                  <Settings className="w-4 h-4" />
                  <span>Account & Preferences</span>
                </Link>
                <Link
                  to="/support"
                  onClick={() => setIsProfileOpen(false)}
                  className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium text-muted hover:text-fg hover:bg-surface2 transition-colors"
                >
                  <HelpCircle className="w-4 h-4" />
                  <span>Help & FAQs</span>
                </Link>
              </div>

              <div className="border-t border-line mt-1 pt-1 px-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setIsProfileOpen(false);
                    logout();
                    navigate('/login');
                  }}
                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors text-left"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Sign Out</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
