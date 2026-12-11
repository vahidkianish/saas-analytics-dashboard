import React, { useState, useMemo } from 'react';
import { mockCustomers } from '../../data/customersData';
import { Customer } from '../../types';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { CustomerTableFilters } from './CustomerTableFilters';
import { Plus, ChevronRight, ChevronLeft, UserCheck, UserX, ArrowUp, ArrowDown, ArrowUpDown } from 'lucide-react';

interface CustomerTableProps {
  externalSearch?: string;
}

export const CustomerTable: React.FC<CustomerTableProps> = ({ externalSearch = '' }) => {
  const [customers, setCustomers] = useState<Customer[]>(mockCustomers);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [planFilter, setPlanFilter] = useState('all');
  const [sortBy, setSortBy] = useState<'name' | 'totalSpent' | 'joinDate'>('totalSpent');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const filteredCustomers = useMemo(() => {
    const query = (searchTerm || externalSearch).toLowerCase();
    return customers
      .filter((c) => {
        const matchesSearch = c.name.toLowerCase().includes(query) || c.email.toLowerCase().includes(query);
        const matchesStatus = statusFilter === 'all' || c.status === statusFilter;
        const matchesPlan = planFilter === 'all' || c.plan === planFilter;
        return matchesSearch && matchesStatus && matchesPlan;
      })
      .sort((a, b) => {
        if (sortBy === 'name') return sortOrder === 'asc' ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name);
        if (sortBy === 'totalSpent') return sortOrder === 'asc' ? a.totalSpent - b.totalSpent : b.totalSpent - a.totalSpent;
        return sortOrder === 'asc' ? a.joinDate.localeCompare(b.joinDate) : b.joinDate.localeCompare(a.joinDate);
      });
  }, [customers, searchTerm, externalSearch, statusFilter, planFilter, sortBy, sortOrder]);

  const totalPages = Math.ceil(filteredCustomers.length / itemsPerPage) || 1;
  const paginatedCustomers = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredCustomers.slice(start, start + itemsPerPage);
  }, [filteredCustomers, currentPage]);

  const handleSort = (field: 'name' | 'totalSpent' | 'joinDate') => {
    if (sortBy === field) {
      setSortOrder((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortBy(field);
      setSortOrder(field === 'name' ? 'asc' : 'desc');
    }
    setCurrentPage(1);
  };

  const renderSortIcon = (field: 'name' | 'totalSpent' | 'joinDate') => {
    if (sortBy !== field) return <ArrowUpDown className="w-3 h-3 opacity-40" />;
    return sortOrder === 'asc' ? <ArrowUp className="w-3 h-3" /> : <ArrowDown className="w-3 h-3" />;
  };

  const toggleCustomerStatus = (id: string) => {
    setCustomers((prev) =>
      prev.map((c) => (c.id === id ? { ...c, status: c.status === 'Active' ? 'Suspended' : 'Active' } : c))
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">Customer Management</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Complete customer list and engagement status</p>
        </div>
        <Button variant="primary" icon={<Plus className="w-4 h-4" />}>Add New Customer</Button>
      </div>

      <Card className="p-0 overflow-hidden">
        <CustomerTableFilters
          searchTerm={searchTerm}
          setSearchTerm={(t) => { setSearchTerm(t); setCurrentPage(1); }}
          statusFilter={statusFilter}
          setStatusFilter={(s) => { setStatusFilter(s); setCurrentPage(1); }}
          planFilter={planFilter}
          setPlanFilter={(p) => { setPlanFilter(p); setCurrentPage(1); }}
        />
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-100/50 dark:bg-slate-800/40 text-slate-500 font-semibold">
                <th className="p-4">
                  <button onClick={() => handleSort('name')} className="inline-flex items-center gap-1 hover:text-slate-700 dark:hover:text-slate-200 transition-colors">
                    Customer Info
                    {renderSortIcon('name')}
                  </button>
                </th>
                <th className="p-4">Plan</th>
                <th className="p-4">Status</th>
                <th className="p-4">
                  <button onClick={() => handleSort('joinDate')} className="inline-flex items-center gap-1 hover:text-slate-700 dark:hover:text-slate-200 transition-colors">
                    Join Date
                    {renderSortIcon('joinDate')}
                  </button>
                </th>
                <th className="p-4">
                  <button onClick={() => handleSort('totalSpent')} className="inline-flex items-center gap-1 hover:text-slate-700 dark:hover:text-slate-200 transition-colors">
                    Total Spent
                    {renderSortIcon('totalSpent')}
                  </button>
                </th>
                <th className="p-4 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
              {paginatedCustomers.map((c) => (
                <tr key={c.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/50">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <img src={c.avatar} alt={c.name} loading="lazy" referrerPolicy="no-referrer" className="w-10 h-10 rounded-full object-cover shrink-0" />
                      <div>
                        <div className="font-bold text-slate-900 dark:text-white">{c.name}</div>
                        <div className="text-[11px] text-slate-400">{c.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="p-4"><Badge variant={c.plan === 'Enterprise' ? 'brand' : c.plan === 'Pro' ? 'info' : 'neutral'}>{c.plan}</Badge></td>
                  <td className="p-4">
                    {c.status === 'Active' && <Badge variant="success" dot>Active</Badge>}
                    {c.status === 'Suspended' && <Badge variant="warning" dot>Suspended</Badge>}
                    {c.status === 'Expired' && <Badge variant="danger" dot>Expired</Badge>}
                  </td>
                  <td className="p-4 text-slate-600 dark:text-slate-300 font-mono">{c.joinDate}</td>
                  <td className="p-4 font-bold text-slate-900 dark:text-white">${c.totalSpent.toLocaleString('en-US')}</td>
                  <td className="p-4 text-center">
                    <button onClick={() => toggleCustomerStatus(c.id)} className="p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg">
                      {c.status === 'Active' ? <UserX className="w-4 h-4 text-amber-500" /> : <UserCheck className="w-4 h-4 text-emerald-500" />}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="p-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500">
          <span>Showing {paginatedCustomers.length} of {filteredCustomers.length} customers</span>
          <div className="flex items-center gap-1">
            <button onClick={() => setCurrentPage((p) => Math.max(1, p - 1))} disabled={currentPage === 1} aria-label="Previous page" className="p-1 border rounded-lg disabled:opacity-40"><ChevronLeft className="w-4 h-4" /></button>
            <span className="px-2 font-semibold text-slate-900 dark:text-white">Page {currentPage} of {totalPages}</span>
            <button onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages} aria-label="Next page" className="p-1 border rounded-lg disabled:opacity-40"><ChevronRight className="w-4 h-4" /></button>
          </div>
        </div>
      </Card>
    </div>
  );
};
