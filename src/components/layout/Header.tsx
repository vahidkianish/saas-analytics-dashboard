import React, { useState } from 'react';
import { useTheme } from '../../context/ThemeContext';
import { mockNotifications } from '../../data/dashboardData';
import { Search, Moon, Sun, Bell, Menu, CheckCircle2, AlertTriangle, User, LogOut, ChevronDown } from 'lucide-react';

interface HeaderProps {
  onOpenMobileMenu: () => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenMobileMenu,
  searchQuery,
  setSearchQuery,
}) => {
  const { theme, toggleTheme } = useTheme();
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const unreadCount = mockNotifications.filter((n) => !n.read).length;

  return (
    <header className="sticky top-0 z-30 h-16 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800/80 px-4 lg:px-8 flex items-center justify-between">
      <div className="flex items-center gap-4 flex-1 max-w-xl">
        <button
          onClick={onOpenMobileMenu}
          aria-label="Open menu"
          className="p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl lg:hidden"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="relative w-full max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search customers, orders..."
            className="w-full pl-10 pr-12 py-2 text-sm bg-slate-100 dark:bg-slate-800/70 border border-transparent focus:border-indigo-500/50 rounded-xl text-slate-900 dark:text-slate-100 outline-none"
          />
          <span className="hidden sm:inline-flex absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-mono px-1.5 py-0.5 bg-slate-200 dark:bg-slate-700/60 text-slate-500 dark:text-slate-400 rounded">
            ⌘K
          </span>
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-3">
        <button
          onClick={toggleTheme}
          className="p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors"
          aria-label="Toggle theme"
        >
          {theme === 'dark' ? (
            <Sun className="w-5 h-5 text-amber-400" />
          ) : (
            <Moon className="w-5 h-5 text-indigo-600" />
          )}
        </button>

        <div className="relative">
          <button
            onClick={() => {
              setShowNotifications(!showNotifications);
              setShowProfileMenu(false);
            }}
            aria-expanded={showNotifications}
            aria-label={`Notifications (${unreadCount} unread)`}
            className="p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl relative"
          >
            <Bell className="w-5 h-5" />
            {unreadCount > 0 && <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full" />}
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl z-50 p-4 text-xs">
              <div className="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-slate-800 font-bold">
                <span>Notifications ({unreadCount})</span>
              </div>
              <div className="py-2 space-y-2 max-h-64 overflow-y-auto">
                {mockNotifications.map((n) => (
                  <div key={n.id} className="p-2 rounded-xl bg-slate-50 dark:bg-slate-800/50 flex gap-2">
                    {n.type === 'order' && <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-500" />}
                    {n.type === 'alert' && <AlertTriangle className="w-4 h-4 shrink-0 text-amber-500" />}
                    {n.type === 'user' && <User className="w-4 h-4 shrink-0 text-indigo-500" />}
                    {n.type === 'system' && <Bell className="w-4 h-4 shrink-0 text-sky-500" />}
                    <div className="min-w-0">
                      <div className="font-semibold text-slate-900 dark:text-white">{n.title}</div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400">{n.message}</div>
                      <div className="text-[10px] text-slate-400 dark:text-slate-500 mt-0.5">{n.time}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="relative">
          <button
            onClick={() => {
              setShowProfileMenu(!showProfileMenu);
              setShowNotifications(false);
            }}
            aria-expanded={showProfileMenu}
            aria-label="Account menu"
            className="flex items-center gap-2 p-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl"
          >
            <img
              src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150"
              alt="Alexander Reed"
              referrerPolicy="no-referrer"
              className="w-8 h-8 rounded-lg object-cover shrink-0"
            />
            <span className="hidden sm:inline-block text-xs font-semibold text-slate-700 dark:text-slate-200">Alexander Reed</span>
            <ChevronDown className={`hidden sm:block w-3.5 h-3.5 text-slate-400 transition-transform ${showProfileMenu ? 'rotate-180' : ''}`} />
          </button>

          {showProfileMenu && (
            <div className="absolute right-0 mt-2 w-44 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl z-50 p-2 text-xs">
              <div className="flex items-center gap-2 px-3 py-2 text-slate-700 dark:text-slate-300">
                <User className="w-4 h-4" />
                <span>User profile</span>
              </div>
              <button className="w-full flex items-center gap-2 px-3 py-2 text-rose-600 hover:bg-rose-50 rounded-xl">
                <LogOut className="w-4 h-4" />
                <span>Log out</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
