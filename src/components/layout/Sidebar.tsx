import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Layers,
  BookOpen,
  GraduationCap,
  CheckCircle2,
  Bot,
  BookmarkCheck,
  FileText,
  TrendingUp,
  Bookmark,
  History,
  User,
  Settings,
  HelpCircle,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  X
} from 'lucide-react';

interface SidebarProps {
  isCollapsed: boolean;
  onToggleCollapse: () => void;
  isMobileOpen: boolean;
  onCloseMobile: () => void;
}

interface NavItem {
  name: string;
  path: string;
  icon: React.ElementType;
  badge?: string;
  isUrdu?: string;
}

interface NavGroup {
  groupName: string;
  items: NavItem[];
}

const NAV_GROUPS: NavGroup[] = [
  {
    groupName: 'Main',
    items: [
      { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
      { name: 'Tenses Master', path: '/tenses', icon: Layers, badge: 'Core' },
      { name: 'Vocabulary', path: '/vocabulary', icon: BookOpen },
      { name: 'Grammar Lessons', path: '/lessons', icon: GraduationCap },
      { name: 'Practice & Quizzes', path: '/practice', icon: CheckCircle2 }
    ]
  },
  {
    groupName: 'Learning Assistant',
    items: [
      { name: 'Learning Chat Assistant', path: '/assistant', icon: Bot, badge: 'AI' },
      { name: 'Saved Words', path: '/saved-words', icon: BookmarkCheck },
      { name: 'My Learning Notes', path: '/notes', icon: FileText }
    ]
  },
  {
    groupName: 'Personal',
    items: [
      { name: 'Learning Progress', path: '/progress', icon: TrendingUp },
      { name: 'Bookmarks', path: '/bookmarks', icon: Bookmark },
      { name: 'Learning History', path: '/history', icon: History }
    ]
  },
  {
    groupName: 'Account',
    items: [
      { name: 'Profile', path: '/profile', icon: User },
      { name: 'Settings', path: '/settings', icon: Settings },
      { name: 'Help & Support', path: '/support', icon: HelpCircle }
    ]
  }
];

export const Sidebar: React.FC<SidebarProps> = ({
  isCollapsed,
  onToggleCollapse,
  isMobileOpen,
  onCloseMobile
}) => {
  return (
    <>
      {/* Mobile Backdrop */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
          onClick={onCloseMobile}
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed top-0 bottom-0 left-0 z-50 flex flex-col bg-surface border-r border-line transition-all duration-300 ease-in-out ${
          isMobileOpen ? 'translate-x-0 w-72' : '-translate-x-full lg:translate-x-0'
        } ${isCollapsed ? 'lg:w-20' : 'lg:w-64'}`}
      >
        {/* Brand Header */}
        <div className="h-16 flex items-center justify-between px-4 border-b border-line">
          <NavLink
            to="/"
            className="flex items-center gap-3 overflow-hidden"
            onClick={onCloseMobile}
          >
            <div className="w-10 h-10 rounded-xl bg-board flex-shrink-0 flex items-center justify-center text-yellow font-display font-extrabold text-xl shadow-sm border border-yellow/20">
              12
            </div>
            {!isCollapsed && (
              <div className="flex flex-col truncate">
                <span className="font-display font-extrabold text-base tracking-tight text-fg leading-none">
                  Tenses Master
                </span>
                <span className="font-urdu text-xs text-muted leading-tight mt-0.5" dir="rtl">
                  ٹینس ماسٹر
                </span>
              </div>
            )}
          </NavLink>

          {/* Mobile close button */}
          <button
            type="button"
            onClick={onCloseMobile}
            className="lg:hidden p-1.5 rounded-lg text-muted hover:text-fg hover:bg-surface2"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Groups */}
        <div className="flex-1 overflow-y-auto px-3 py-4 space-y-6">
          {NAV_GROUPS.map((group, groupIdx) => (
            <div key={groupIdx} className="space-y-1">
              {!isCollapsed && (
                <h4 className="text-[11px] font-mono uppercase font-bold tracking-wider text-muted/70 px-3 py-1">
                  {group.groupName}
                </h4>
              )}
              <div className="space-y-0.5">
                {group.items.map(item => {
                  const Icon = item.icon;
                  return (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      onClick={onCloseMobile}
                      title={isCollapsed ? item.name : undefined}
                      className={({ isActive }) =>
                        `flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium text-sm transition-all group ${
                          isActive
                            ? 'bg-accent text-accent-fg font-semibold shadow-sm'
                            : 'text-muted hover:text-fg hover:bg-surface2'
                        } ${isCollapsed ? 'justify-center px-0' : ''}`
                      }
                    >
                      <Icon className="w-5 h-5 flex-shrink-0" />
                      {!isCollapsed && (
                        <span className="truncate flex-1">{item.name}</span>
                      )}
                      {!isCollapsed && item.badge && (
                        <span className="text-[10px] font-mono font-bold uppercase px-1.5 py-0.5 rounded-md bg-yellow/20 text-yellow group-hover:bg-yellow/30">
                          {item.badge}
                        </span>
                      )}
                    </NavLink>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Footer info & collapse toggle */}
        <div className="p-3 border-t border-line flex items-center justify-between">
          {!isCollapsed && (
            <div className="flex items-center gap-2 text-xs text-muted px-2">
              <Sparkles className="w-4 h-4 text-accent" />
              <span>Version 2.0 • Pro</span>
            </div>
          )}

          {/* Desktop collapse button */}
          <button
            type="button"
            onClick={onToggleCollapse}
            className={`hidden lg:flex p-2 rounded-xl text-muted hover:text-fg hover:bg-surface2 transition-colors ${
              isCollapsed ? 'mx-auto' : ''
            }`}
            title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {isCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </button>
        </div>
      </aside>
    </>
  );
};
