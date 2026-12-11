export type PlanType = 'Basic' | 'Pro' | 'Enterprise';
export type CustomerStatus = 'Active' | 'Suspended' | 'Expired';
export type OrderStatus = 'Completed' | 'Pending' | 'Failed';
export type NavTab = 'dashboard' | 'customers' | 'orders' | 'settings';

export interface Customer {
  id: string;
  name: string;
  email: string;
  avatar: string;
  plan: PlanType;
  status: CustomerStatus;
  joinDate: string;
  totalSpent: number;
  ordersCount: number;
}

export interface Order {
  id: string;
  customerName: string;
  customerEmail: string;
  customerAvatar: string;
  amount: number;
  status: OrderStatus;
  date: string;
  paymentMethod: 'Credit Card' | 'PayPal' | 'Crypto' | 'Bank Transfer';
  itemsCount: number;
}

export interface StatItem {
  id: string;
  title: string;
  value: string;
  change: string;
  isPositive: boolean;
  timeframe: string;
  iconName: 'DollarSign' | 'Users' | 'ShoppingBag' | 'TrendingUp';
}

export interface RevenuePoint {
  date: string;
  revenue: number;
  profit: number;
  orders: number;
}

export interface PlanDistribution {
  name: PlanType;
  count: number;
  percentage: number;
  color: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
  type: 'order' | 'user' | 'system' | 'alert';
}
