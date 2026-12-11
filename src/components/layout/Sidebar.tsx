import React from 'react';
import { NavTab } from '../../types';
import { LayoutDashboard, Users, ShoppingBag, Settings, Sparkles, Zap, ChevronLeft, X } from 'lucide-react';

interface SidebarProps {
  activeTab: NavTab;
  setActiveTab: (tab: NavTab) => void;
  isOpenMobile: boolean;
  setIsOpenMobile: (open: boolean) => void;
  isCollapsed: boolean;
  setIsCollapsed: (collapsed: boolean) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  setActiveTab,
  isOpenMobile,
  setIsOpenMobile,
  isCollapsed,
  setIsCollapsed,
}) => {
  const showLabels = !isCollapsed || isOpenMobile;

  const navItems: { id: NavTab; label: string; icon: React.ReactNode; badge?: string }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard className="w-5 h-5" /> },
    { id: 'customers', label: 'Customers', icon: <Users className="w-5 h-5" />, badge: '10' },
    { id: 'orders', label: 'Orders', icon: <ShoppingBag className="w-5 h-5" />, badge: 'New' },
    { id: 'settings', label: 'Settings', icon: <Settings className="w-5 h-5" /> },
  ];

  return (
    <>
      {isOpenMobile && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-40 lg:hidden" onClick={() => setIsOpenMobile(false)} />
      )}

      <aside
        className={`fixed top-0 bottom-0 left-0 z-50 flex flex-col bg-white dark:bg-slate-900 border-r border-slate-200/80 dark:border-slate-800/80 shadow-2xl lg:shadow-none transition-all duration-300 ${
          isOpenMobile ? 'translate-x-0 w-64' : '-translate-x-full lg:translate-x-0'
        } ${isCollapsed ? 'lg:w-20' : 'lg:w-64'}`}
      >
        <div
          className={`flex border-b border-slate-200/80 dark:border-slate-800/80 ${
            showLabels ? 'h-16 px-4 flex-row items-center justify-between' : 'px-2 py-3 flex-col items-center gap-2'
          }`}
        >
          <div
            className={`flex items-center overflow-hidden transition-all duration-300 ${
              showLabels ? 'gap-3' : 'gap-0'
            }`}
          >
            <div
              title="Nexus SaaS"
              className="rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-500 flex items-center justify-center text-white shadow-md shadow-indigo-500/20 shrink-0 w-10 h-10"
            >
              <Sparkles className="w-5 h-5" />
            </div>
            <div
              className={`flex flex-col whitespace-nowrap overflow-hidden transition-all duration-300 ${
                showLabels ? 'max-w-[10rem] opacity-100' : 'max-w-0 opacity-0'
              }`}
            >
              <span className="font-bold text-slate-900 dark:text-white">Nexus SaaS</span>
              <span className="text-[10px] text-indigo-600 dark:text-indigo-400 font-semibold">Admin Pro</span>
            </div>
          </div>

          <button
            className="p-2.5 -me-1 text-slate-500 hover:text-slate-700 dark:hover:text-slate-200 rounded-lg lg:hidden"
            onClick={() => setIsOpenMobile(false)}
            aria-label="Close menu"
            title="Close menu"
          >
            <X className="w-5 h-5" />
          </button>

          <button
            className="hidden lg:flex text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-lg p-1.5 mx-auto"
            onClick={() => setIsCollapsed(!isCollapsed)}
            aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            <ChevronLeft className={`w-4 h-4 transition-transform duration-300 ${isCollapsed ? 'rotate-180' : ''}`} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setIsOpenMobile(false);
                }}
                title={!showLabels ? item.label : undefined}
                aria-label={item.label}
                className={`flex items-center rounded-xl font-medium text-sm transition-all ${
                  showLabels ? 'w-full px-3 py-2.5 justify-between' : 'w-11 h-11 mx-auto px-0 justify-center'
                } ${
                  isActive
                    ? 'bg-indigo-600 text-white shadow-md'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <div className={`flex items-center ${showLabels ? 'gap-3' : 'justify-center w-full'}`}>
                  {item.icon}
                  <span
                    className={`whitespace-nowrap overflow-hidden transition-all duration-300 ${
                      showLabels ? 'max-w-[10rem] opacity-100' : 'max-w-0 opacity-0'
                    }`}
                  >
                    {item.label}
                  </span>
                </div>

                {showLabels && item.badge && (
                  <span
                    className={`text-[11px] font-semibold px-2 py-0.5 rounded-full shrink-0 ${isActive ? 'bg-indigo-500 text-white' : 'bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400'}`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {showLabels && (
          <div className="p-3 mx-3 mb-3 bg-indigo-50/50 dark:bg-indigo-950/30 rounded-2xl border border-indigo-200/50 dark:border-indigo-800/50">
            <div className="flex items-center justify-between mb-1.5">
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                <span className="text-xs font-semibold text-slate-800 dark:text-slate-200">Pro Plan</span>
              </div>
              <span className="text-[11px] font-bold text-indigo-600 dark:text-indigo-400">82%</span>
            </div>
            <div
              role="progressbar"
              aria-valuenow={82}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Pro plan usage: 82 percent"
              className="w-full bg-slate-200 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden"
            >
              <div className="bg-indigo-600 h-full w-[82%]" />
            </div>
            <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-1.5">
              18% capacity remaining. Upgrade your plan to increase limits.
            </p>
          </div>
        )}

        <div
          title={!showLabels ? 'Alexander Reed — Product Manager' : undefined}
          className={`p-3 border-t border-slate-200/80 dark:border-slate-800/80 flex items-center ${
            showLabels ? 'gap-3' : 'justify-center'
          }`}
        >
          <img
            src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150"
            alt="Alexander Reed"
            referrerPolicy="no-referrer"
            className="w-10 h-10 rounded-full object-cover shrink-0"
          />
          <div
            className={`flex flex-col truncate whitespace-nowrap overflow-hidden transition-all duration-300 ${
              showLabels ? 'max-w-[10rem] opacity-100' : 'max-w-0 opacity-0'
            }`}
          >
            <span className="text-xs font-semibold text-slate-900 dark:text-white truncate">Alexander Reed</span>
            <span className="text-[11px] text-slate-500 dark:text-slate-400 truncate">Product Manager</span>
          </div>
        </div>
      </aside>
    </>
  );
};
