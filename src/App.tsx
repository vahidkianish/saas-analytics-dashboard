import React, { useState } from 'react';
import { Sidebar } from './components/layout/Sidebar';
import { Header } from './components/layout/Header';
import { DashboardView } from './components/dashboard/DashboardView';
import { CustomerTable } from './components/customers/CustomerTable';
import { OrdersView } from './components/orders/OrdersView';
import { SettingsView } from './components/settings/SettingsView';
import type { NavTab } from './types';

export const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<NavTab>('dashboard');
  const [searchQuery, setSearchQuery] = useState('');
  const [isOpenMobile, setIsOpenMobile] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#090d16] text-slate-900 dark:text-slate-100 transition-colors">
      <Sidebar
        isOpenMobile={isOpenMobile}
        setIsOpenMobile={setIsOpenMobile}
        isCollapsed={isCollapsed}
        setIsCollapsed={setIsCollapsed}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      {/* Sidebar is fixed on the left (LTR), so main content needs left padding on desktop */}
      <main
        className={`transition-all duration-300 ${
          isCollapsed ? 'lg:pl-20' : 'lg:pl-64'
        }`}
      >
        <Header
          onOpenMobileMenu={() => setIsOpenMobile(true)}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
        />

        <div className="px-4 lg:px-8 py-6">
          {activeTab === 'dashboard' && (
            <DashboardView setActiveTab={setActiveTab} />
          )}
          {activeTab === 'customers' && (
            <CustomerTable externalSearch={searchQuery} />
          )}
          {activeTab === 'orders' && (
            <OrdersView externalSearch={searchQuery} />
          )}
          {activeTab === 'settings' && <SettingsView />}
        </div>
      </main>
    </div>
  );
};
