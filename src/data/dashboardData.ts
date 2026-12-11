import { StatItem, RevenuePoint, PlanDistribution, NotificationItem } from '../types';

export const mockStatItems: StatItem[] = [
  {
    id: '1',
    title: 'Monthly Revenue',
    value: '$128,450',
    change: '+14.2%',
    isPositive: true,
    timeframe: 'vs. last month',
    iconName: 'DollarSign',
  },
  {
    id: '2',
    title: 'Active Customers',
    value: '3,842',
    change: '+8.1%',
    isPositive: true,
    timeframe: 'last 30 days',
    iconName: 'Users',
  },
  {
    id: '3',
    title: 'New Orders',
    value: '1,240',
    change: '+23.5%',
    isPositive: true,
    timeframe: 'this week',
    iconName: 'ShoppingBag',
  },
  {
    id: '4',
    title: 'Sales Conversion Rate',
    value: '3.82%',
    change: '-0.4%',
    isPositive: false,
    timeframe: 'vs. average',
    iconName: 'TrendingUp',
  },
];

export const mockRevenueData: RevenuePoint[] = [
  { date: 'Jan', revenue: 42000, profit: 24000, orders: 410 },
  { date: 'Feb', revenue: 58000, profit: 32000, orders: 530 },
  { date: 'Mar', revenue: 65000, profit: 39000, orders: 610 },
  { date: 'Apr', revenue: 54000, profit: 31000, orders: 480 },
  { date: 'May', revenue: 78000, profit: 46000, orders: 720 },
  { date: 'Jun', revenue: 89000, profit: 54000, orders: 840 },
  { date: 'Jul', revenue: 95000, profit: 59000, orders: 910 },
  { date: 'Aug', revenue: 112000, profit: 68000, orders: 1050 },
  { date: 'Sep', revenue: 128450, profit: 79000, orders: 1240 },
];

export const mockPlanDistribution: PlanDistribution[] = [
  { name: 'Pro', count: 1998, percentage: 52, color: '#6366f1' },
  { name: 'Enterprise', count: 1076, percentage: 28, color: '#8b5cf6' },
  { name: 'Basic', count: 768, percentage: 20, color: '#ec4899' },
];

export const mockNotifications: NotificationItem[] = [
  {
    id: 'n1',
    title: 'New order received',
    message: 'Michael Thompson renewed the Enterprise plan ($1,250)',
    time: '10 minutes ago',
    read: false,
    type: 'order',
  },
  {
    id: 'n2',
    title: 'New user signup',
    message: 'A new account was created for DevStudio.',
    time: '45 minutes ago',
    read: false,
    type: 'user',
  },
  {
    id: 'n3',
    title: 'Database capacity warning',
    message: 'Primary database usage has reached 82%.',
    time: '2 hours ago',
    read: true,
    type: 'alert',
  },
  {
    id: 'n4',
    title: 'Backup completed',
    message: 'Weekly system backup completed successfully.',
    time: '5 hours ago',
    read: true,
    type: 'system',
  },
];
