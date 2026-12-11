import React, { useState, useMemo } from 'react';
import { mockOrders } from '../../data/ordersData';
import { Order, OrderStatus } from '../../types';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { Search, ChevronRight, ChevronLeft, RefreshCw } from 'lucide-react';

interface OrdersTableProps {
  externalSearch?: string;
}

export const OrdersTable: React.FC<OrdersTableProps> = ({ externalSearch = '' }) => {
  const [orders, setOrders] = useState<Order[]>(mockOrders);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const filteredOrders = useMemo(() => {
    const query = (searchTerm || externalSearch).toLowerCase();
    return orders
      .filter((o) => {
        const matchesSearch =
          o.customerName.toLowerCase().includes(query) ||
          o.customerEmail.toLowerCase().includes(query) ||
          o.id.toLowerCase().includes(query);
        const matchesStatus = statusFilter === 'all' || o.status === statusFilter;
        return matchesSearch && matchesStatus;
      })
      .sort((a, b) => b.date.localeCompare(a.date));
  }, [orders, searchTerm, externalSearch, statusFilter]);

  const totalPages = Math.ceil(filteredOrders.length / itemsPerPage) || 1;
  const paginatedOrders = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredOrders.slice(start, start + itemsPerPage);
  }, [filteredOrders, currentPage]);

  const statusColors: Record<OrderStatus, 'success' | 'warning' | 'danger' | 'brand'> = {
    Completed: 'success',
    Pending: 'warning',
    Failed: 'danger',
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">Order Management</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Track orders, payment status, and customer transactions
          </p>
        </div>
        <Button
          variant="outline"
          icon={<RefreshCw className="w-4 h-4" />}
          onClick={() => setOrders([...mockOrders])}
        >
          Refresh List
        </Button>
      </div>

      <Card className="p-0 overflow-hidden">
        <div className="p-4 border-b border-slate-200/80 dark:border-slate-800/80 flex flex-col md:flex-row gap-3 items-center justify-between bg-slate-50/50 dark:bg-slate-900/50">
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search by order ID or customer name..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full pl-9 pr-3 py-1.5 text-xs bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:border-indigo-500 text-slate-900 dark:text-white"
            />
          </div>

          <div className="flex items-center gap-2 w-full md:w-auto">
            <span className="text-xs text-slate-500">Status filter:</span>
            <select
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="px-2.5 py-1.5 text-xs bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none text-slate-700 dark:text-slate-200"
            >
              <option value="all">All Orders</option>
              <option value="Completed">Completed</option>
              <option value="Pending">Pending</option>
              <option value="Failed">Failed</option>
            </select>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-100/50 dark:bg-slate-800/40 text-slate-500 font-semibold">
                <th className="p-4">Customer</th>
                <th className="p-4">Order ID</th>
                <th className="p-4">Date</th>
                <th className="p-4">Amount</th>
                <th className="p-4">Payment Method</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
              {paginatedOrders.length > 0 ? (
                paginatedOrders.map((o) => (
                  <tr key={o.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/50 transition-colors">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <img src={o.customerAvatar} alt={o.customerName} loading="lazy" referrerPolicy="no-referrer" className="w-10 h-10 rounded-full object-cover shrink-0" />
                        <div>
                          <div className="font-semibold text-slate-900 dark:text-white">{o.customerName}</div>
                          <div className="text-[11px] text-slate-400">{o.customerEmail}</div>
                        </div>
                      </div>
                    </td>
                    <td className="p-4 font-mono text-slate-600 dark:text-slate-400">{o.id}</td>
                    <td className="p-4 text-slate-600 dark:text-slate-300 font-mono">{o.date}</td>
                    <td className="p-4 font-bold text-slate-900 dark:text-white">${o.amount.toLocaleString('en-US')}</td>
                    <td className="p-4 text-slate-600 dark:text-slate-400">{o.paymentMethod}</td>
                    <td className="p-4">
                      <Badge variant={statusColors[o.status]} dot>
                        {o.status === 'Completed' ? 'Completed' : o.status === 'Pending' ? 'Pending' : 'Failed'}
                      </Badge>
                    </td>
                    <td className="p-4 text-center">
                      <Button variant="ghost" size="sm" className="text-[10px] px-2 py-1">View Details</Button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={7} className="p-8 text-center text-slate-400 text-xs">
                    No orders found matching your criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="bg-slate-50/50 dark:bg-slate-800/50 border-t border-slate-200/80 dark:border-slate-800/80 px-4 py-3 flex items-center justify-between text-xs text-slate-600 dark:text-slate-400">
          <span>Showing: {paginatedOrders.length} of {filteredOrders.length}</span>
          <span>Page total: ${paginatedOrders.reduce((s, o) => s + o.amount, 0).toLocaleString('en-US')}</span>
        </div>

        <div className="p-4 border-t border-slate-200/80 dark:border-slate-800/80 flex items-center justify-between text-xs text-slate-500">
          <span>Showing {paginatedOrders.length} of {filteredOrders.length} orders</span>
          <div className="flex items-center gap-1">
            <button onClick={() => setCurrentPage((p) => Math.max(1, p - 1))} disabled={currentPage === 1} aria-label="Previous page" className="p-1 border border-slate-200 dark:border-slate-700 rounded-lg disabled:opacity-40"><ChevronLeft className="w-4 h-4" /></button>
            <span className="px-2 font-semibold text-slate-900 dark:text-white">Page {currentPage} of {totalPages}</span>
            <button onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages} aria-label="Next page" className="p-1 border border-slate-200 dark:border-slate-700 rounded-lg disabled:opacity-40"><ChevronRight className="w-4 h-4" /></button>
          </div>
        </div>
      </Card>
    </div>
  );
};
