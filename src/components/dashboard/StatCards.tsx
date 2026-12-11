import React from 'react';
import { mockStatItems } from '../../data/dashboardData';
import { Card } from '../ui/Card';
import { DollarSign, Users, ShoppingBag, TrendingUp, ArrowUpRight, ArrowDownRight } from 'lucide-react';

export const StatCards: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'DollarSign':
        return <DollarSign className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />;
      case 'Users':
        return <Users className="w-5 h-5 text-purple-600 dark:text-purple-400" />;
      case 'ShoppingBag':
        return <ShoppingBag className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />;
      case 'TrendingUp':
      default:
        return <TrendingUp className="w-5 h-5 text-amber-600 dark:text-amber-400" />;
    }
  };

  const getIconBg = (iconName: string) => {
    switch (iconName) {
      case 'DollarSign':
        return 'bg-indigo-50 dark:bg-indigo-950/60';
      case 'Users':
        return 'bg-purple-50 dark:bg-purple-950/60';
      case 'ShoppingBag':
        return 'bg-emerald-50 dark:bg-emerald-950/60';
      case 'TrendingUp':
      default:
        return 'bg-amber-50 dark:bg-amber-950/60';
    }
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {mockStatItems.map((stat) => (
        <Card key={stat.id} hoverEffect className="relative overflow-hidden">
          <div className="flex items-start justify-between">
            <div>
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {stat.title}
              </span>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mt-1.5 tracking-tight">
                {stat.value}
              </h3>
            </div>
            <div className={`p-2.5 rounded-2xl ${getIconBg(stat.iconName)}`}>
              {getIcon(stat.iconName)}
            </div>
          </div>

          <div className="flex items-center gap-1.5 mt-4 text-xs font-medium">
            <span
              className={`inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-md font-semibold ${
                stat.isPositive
                  ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400'
                  : 'bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-400'
              }`}
            >
              {stat.isPositive ? (
                <ArrowUpRight className="w-3.5 h-3.5" />
              ) : (
                <ArrowDownRight className="w-3.5 h-3.5" />
              )}
              {stat.change}
            </span>
            <span className="text-slate-400 dark:text-slate-500">{stat.timeframe}</span>
          </div>
        </Card>
      ))}
    </div>
  );
};
