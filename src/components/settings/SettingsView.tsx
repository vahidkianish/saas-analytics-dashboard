import React, { useState } from 'react';
import { useTheme } from '../../context/ThemeContext';
import { Moon, Sun, Save, CheckCircle2 } from 'lucide-react';

interface ToggleProps {
  enabled: boolean;
  onToggle: () => void;
  label: string;
  description: string;
}

const Toggle: React.FC<ToggleProps> = ({ enabled, onToggle, label, description }) => (
  <div className="flex items-center justify-between gap-4 py-3">
    <div>
      <div className="text-sm font-semibold text-slate-900 dark:text-white">{label}</div>
      <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{description}</div>
    </div>
    <button
      type="button"
      role="switch"
      aria-checked={enabled}
      onClick={onToggle}
      className={`relative w-11 h-6 rounded-full transition-colors shrink-0 ${
        enabled ? 'bg-indigo-600' : 'bg-slate-300 dark:bg-slate-700'
      }`}
    >
      <span
        className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-all ${
          enabled ? 'left-[22px]' : 'left-0.5'
        }`}
      />
    </button>
  </div>
);

export const SettingsView: React.FC = () => {
  const { theme, setTheme } = useTheme();
  const [displayName, setDisplayName] = useState('Alexander Reed');
  const [email, setEmail] = useState('alexander.reed@nexus-saas.com');
  const [saved, setSaved] = useState(false);
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [orderAlerts, setOrderAlerts] = useState(true);
  const [weeklyReport, setWeeklyReport] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    window.setTimeout(() => setSaved(false), 2500);
  };
  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">System Settings</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Manage your account profile, appearance, and notifications.
        </p>
      </div>

      {/* Profile */}
      <form
        onSubmit={handleSave}
        className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4"
      >
        <h3 className="text-sm font-bold text-slate-900 dark:text-white">Profile Information</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <label className="block">
            <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">Display Name</span>
            <input
              type="text"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              className="mt-1.5 w-full px-3 py-2 text-sm bg-slate-100 dark:bg-slate-800 border border-transparent focus:border-indigo-500/50 rounded-xl text-slate-900 dark:text-slate-100 outline-none"
            />
          </label>
          <label className="block">
            <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">Email</span>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1.5 w-full px-3 py-2 text-sm bg-slate-100 dark:bg-slate-800 border border-transparent focus:border-indigo-500/50 rounded-xl text-slate-900 dark:text-slate-100 outline-none"
            />
          </label>
        </div>
        <div className="flex items-center gap-3 pt-1">
          <button
            type="submit"
            className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl transition-colors"
          >
            <Save className="w-4 h-4" />
            Save Changes
          </button>
          {saved && (
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
              <CheckCircle2 className="w-4 h-4" />
              Changes saved
            </span>
          )}
        </div>
      </form>

      {/* Appearance */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6">
        <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-4">Appearance</h3>
        <div className="grid grid-cols-2 gap-3 max-w-sm">
          <button
            type="button"
            onClick={() => setTheme('light')}
            className={`flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold border transition-colors ${
              theme === 'light'
                ? 'border-indigo-600 text-indigo-600 bg-indigo-50 dark:bg-indigo-950/40'
                : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
          >
            <Sun className="w-4 h-4" />
            Light
          </button>
          <button
            type="button"
            onClick={() => setTheme('dark')}
            className={`flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold border transition-colors ${
              theme === 'dark'
                ? 'border-indigo-600 text-indigo-600 bg-indigo-50 dark:bg-indigo-950/40'
                : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
          >
            <Moon className="w-4 h-4" />
            Dark
          </button>
        </div>
      </div>

      {/* Notifications */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 divide-y divide-slate-100 dark:divide-slate-800">
        <h3 className="text-sm font-bold text-slate-900 dark:text-white pb-1">Notifications</h3>
        <Toggle
          enabled={emailNotifications}
          onToggle={() => setEmailNotifications((v) => !v)}
          label="Email Notifications"
          description="Receive important updates via email"
        />
        <Toggle
          enabled={orderAlerts}
          onToggle={() => setOrderAlerts((v) => !v)}
          label="New Order Alerts"
          description="Show an alert when a new order is placed"
        />
        <Toggle
          enabled={weeklyReport}
          onToggle={() => setWeeklyReport((v) => !v)}
          label="Weekly Report"
          description="Send a weekly performance summary to your email"
        />
      </div>
    </div>
  );
};
