import React from 'react';
import { mockOrders } from '../../data/ordersData';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { ArrowRight } from 'lucide-react';
import { NavTab } from '../../types';

interface RecentActivityProps {
  setActiveTab: (tab: NavTab) => void;
}

export const RecentActivity: React.FC<RecentActivityProps> = ({ setActiveTab }) => {
  const recent = mockOrders.slice(0, 5);

  return (
    <Card className="col-span-1 lg:col-span-3">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-base font-bold text-slate-900 dark:text-white">Recent Orders</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Latest payment transactions from your customers
          </p>
        </div>
        <button
          onClick={() => setActiveTab('orders')}
          className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
        >
          <span>View All</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-slate-100 dark:border-slate-800 text-slate-400 font-medium">
              <th className="pb-3 font-medium">Customer</th>
              <th className="pb-3 font-medium">Order ID</th>
              <th className="pb-3 font-medium">Amount</th>
              <th className="pb-3 font-medium">Payment Method</th>
              <th className="pb-3 font-medium">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
            {recent.map((order) => (
              <tr key={order.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/40">
                <td className="py-3">
                  <div className="flex items-center gap-2.5">
                    <img
                      src={order.customerAvatar}
                      alt={order.customerName}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-9 h-9 rounded-full object-cover shrink-0"
                    />
                    <div>
                      <div className="font-semibold text-slate-800 dark:text-slate-200">
                        {order.customerName}
                      </div>
                      <div className="text-[10px] text-slate-400">{order.customerEmail}</div>
                    </div>
                  </div>
                </td>
                <td className="py-3 font-mono text-slate-600 dark:text-slate-400">{order.id}</td>
                <td className="py-3 font-bold text-slate-900 dark:text-white">
                  ${order.amount.toLocaleString('en-US')}
                </td>
                <td className="py-3 text-slate-600 dark:text-slate-400">{order.paymentMethod}</td>
                <td className="py-3">
                  {order.status === 'Completed' && (
                    <Badge variant="success" dot>
                      Completed
                    </Badge>
                  )}
                  {order.status === 'Pending' && (
                    <Badge variant="warning" dot>
                      Pending
                    </Badge>
                  )}
                  {order.status === 'Failed' && (
                    <Badge variant="danger" dot>
                      Failed
                    </Badge>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
};
