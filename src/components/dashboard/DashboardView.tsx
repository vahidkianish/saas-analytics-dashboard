import React from 'react';
import { StatCards } from './StatCards';
import { RevenueChart } from './RevenueChart';
import { DistributionChart } from './DistributionChart';
import { RecentActivity } from './RecentActivity';
import { NavTab } from '../../types';

interface DashboardViewProps {
  setActiveTab: (tab: NavTab) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({ setActiveTab }) => {
  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-gradient-to-r from-indigo-600 via-indigo-700 to-purple-700 rounded-3xl p-6 text-white shadow-xl shadow-indigo-600/10">
        <div>
          <span className="text-xs font-semibold tracking-wider text-indigo-200 uppercase bg-white/10 px-3 py-1 rounded-full backdrop-blur-sm">
            Live system updates
          </span>
          <h2 className="text-2xl font-extrabold mt-3 tracking-tight">Welcome back, Alexander! 👋</h2>
          <p className="text-sm text-indigo-100 mt-1 max-w-xl leading-relaxed">
            Your monthly performance report is ready. Sales grew 14.2% compared to last month.
          </p>
        </div>
        <button
          onClick={() => setActiveTab('orders')}
          className="px-5 py-2.5 bg-white hover:bg-indigo-50 text-indigo-700 font-bold text-xs rounded-xl shadow-lg transition-all self-start md:self-auto shrink-0"
        >
          Manage Transactions
        </button>
      </div>

      {/* KPI Cards */}
      <StatCards />

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <RevenueChart />
        <DistributionChart />
      </div>

      {/* Recent Activity Table */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <RecentActivity setActiveTab={setActiveTab} />
      </div>
    </div>
  );
};
