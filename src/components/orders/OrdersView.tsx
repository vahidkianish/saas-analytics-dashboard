import React, { useState } from 'react';
import { OrdersTable } from './OrdersTable';
import { Button } from '../ui/Button';
import { mockNotifications } from '../../data/dashboardData';
import { ArrowRight, Plus, Bell, CheckCircle2, AlertTriangle, User } from 'lucide-react';

interface OrdersViewProps {
  externalSearch?: string;
}

export const OrdersView: React.FC<OrdersViewProps> = ({ externalSearch = '' }) => {
  const [showNotifications, setShowNotifications] = useState(false);

  const unreadCount = mockNotifications.filter((n) => !n.read).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button onClick={() => history.back()} aria-label="Go back">
            <ArrowRight className="w-4 h-4 text-slate-600 hover:text-slate-800 dark:text-slate-300 dark:hover:text-white transition-colors" />
          </button>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">Order Management</h2>
        </div>
        <Button variant="secondary" icon={<Plus className="w-4 h-4" />}>Add New Order</Button>
      </div>

      <OrdersTable externalSearch={externalSearch} />

      <div className="relative flex items-center gap-2 sm:gap-3">
        <button
          onClick={() => setShowNotifications(!showNotifications)}
          aria-expanded={showNotifications}
          aria-label="Notifications"
          className="relative p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors"
        >
          <Bell className="w-5 h-5" />
          {unreadCount > 0 && <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full" />}
        </button>

        {showNotifications && (
          <div className="absolute right-0 top-full mt-2 w-80 sm:w-96 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl z-50 p-4 text-xs">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-slate-800 font-bold text-xs text-slate-600 dark:text-slate-400">
              <span>Notifications ({unreadCount})</span>
            </div>
            <div className="py-2 space-y-2 max-h-64 overflow-y-auto">
              {mockNotifications.slice(0, 3).map((n) => (
                <div key={n.id} className="p-2 rounded-xl bg-indigo-50/50 dark:bg-indigo-950/30 flex gap-2">
                  {n.type === 'order' && <CheckCircle2 className="w-3 h-3 text-emerald-500" />}
                  {n.type === 'alert' && <AlertTriangle className="w-3 h-3 text-amber-500" />}
                  {n.type === 'user' && <User className="w-3 h-3 text-indigo-500" />}
                  {n.type === 'system' && <Bell className="w-3 h-3 text-sky-500" />}
                  <div className="flex-1">
                    <div className="font-semibold text-slate-900 dark:text-white">{n.title}</div>
                    <p className="text-[10px] text-slate-500 dark:text-slate-400">{n.message}</p>
                    <span className="text-[9px] text-slate-400 mt-0.5">{n.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};