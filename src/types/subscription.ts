export interface Split {
  id?: string;
  name: string;
  percentage: number;
  paid: boolean;
}

export interface Subscription {
  id: string;
  name: string;
  cost: number;
  category: 'Streaming' | 'Music' | 'Gaming' | 'Software' | 'Storage' | 'Other';
  billingDate: number;
  isPayer: boolean;
  splits: Split[];
  createdAt?: Date;
  updatedAt?: Date;
}

export interface SubscriptionTotals {
  youOwe: number;
  youAreOwed: number;
  totalMonthly: number;
  netBalance: number;
}