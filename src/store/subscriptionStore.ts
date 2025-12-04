import { create } from 'zustand';
import type { Subscription } from '../types/subscription';

interface SubscriptionStore {
  subscriptions: Subscription[];
  addSubscription: (subscription: Subscription) => void;
  updateSubscription: (id: string, subscription: Partial<Subscription>) => void;
  deleteSubscription: (id: string) => void;
  markSplitAsPaid: (subscriptionId: string, splitName: string) => void;
}

export const useSubscriptionStore = create<SubscriptionStore>((set) => ({
  subscriptions: [
    {
      id: '1',
      name: 'Netflix Premium',
      cost: 22.99,
      category: 'Streaming',
      billingDate: 15,
      isPayer: true,
      splits: [
        { name: 'You', percentage: 25, paid: true },
        { name: 'Sarah', percentage: 25, paid: true },
        { name: 'Mike', percentage: 25, paid: false },
        { name: 'Jenny', percentage: 25, paid: true }
      ]
    },
    {
      id: '2',
      name: 'Spotify Family',
      cost: 16.99,
      category: 'Music',
      billingDate: 8,
      isPayer: false,
      splits: [
        { name: 'You', percentage: 20, paid: false },
        { name: 'Alex', percentage: 80, paid: false }
      ]
    }
  ],
  
  addSubscription: (subscription) =>
    set((state) => ({
      subscriptions: [...state.subscriptions, subscription]
    })),
  
  updateSubscription: (id, updatedSubscription) =>
    set((state) => ({
      subscriptions: state.subscriptions.map((sub) =>
        sub.id === id ? { ...sub, ...updatedSubscription } : sub
      )
    })),
  
  deleteSubscription: (id) =>
    set((state) => ({
      subscriptions: state.subscriptions.filter((sub) => sub.id !== id)
    })),
  
  markSplitAsPaid: (subscriptionId, splitName) =>
    set((state) => ({
      subscriptions: state.subscriptions.map((sub) =>
        sub.id === subscriptionId
          ? {
              ...sub,
              splits: sub.splits.map((split) =>
                split.name === splitName ? { ...split, paid: !split.paid } : split
              )
            }
          : sub
      )
    }))
}));