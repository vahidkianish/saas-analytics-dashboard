import React from 'react';
import { mockPlanDistribution } from '../../data/dashboardData';
import { Card } from '../ui/Card';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

export const DistributionChart: React.FC = () => {
  return (
    <Card className="col-span-1">
      <div className="mb-4">
        <h3 className="text-base font-bold text-slate-900 dark:text-white">Customers by Plan</h3>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
          Share of each subscription tier in total revenue
        </p>
      </div>

      <div className="h-52 w-full relative">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={mockPlanDistribution}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={80}
              paddingAngle={5}
              dataKey="count"
            >
              {mockPlanDistribution.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: '#0f172a',
                borderColor: '#1e293b',
                borderRadius: '12px',
                color: '#fff',
                fontSize: '12px',
              }}
              formatter={(value: number) => [`${value.toLocaleString()} users`, 'Count']}
            />
          </PieChart>
        </ResponsiveContainer>
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <span className="text-xl font-bold text-slate-900 dark:text-white">3,842</span>
          <span className="text-[10px] text-slate-400">Total Customers</span>
        </div>
      </div>

      <div className="space-y-2 mt-2 pt-3 border-t border-slate-100 dark:border-slate-800">
        {mockPlanDistribution.map((plan) => (
          <div key={plan.name} className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: plan.color }} />
              <span className="font-medium text-slate-700 dark:text-slate-300">{plan.name} Plan</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="font-semibold text-slate-900 dark:text-white">{plan.count}</span>
              <span className="text-slate-400 w-8 text-left">{plan.percentage}%</span>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
};
