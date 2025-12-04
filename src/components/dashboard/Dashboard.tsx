import React, { useState } from 'react';
import { useSubscriptionStore } from '../../store/subscriptionStore';
import { calculateTotals } from '../../utils/calculations';
import { Header } from '../layout/Header';
import { SummaryCards } from './SummaryCards';
import { SubscriptionCard } from './SubscriptionCard';
import { QuickStats } from './QuickStats';
import { AddSubscriptionModal } from '../subscriptions/AddSubscriptionModal';
import type { Subscription } from '../../types/subscription';

export const Dashboard: React.FC = () => {
  const { subscriptions, markSplitAsPaid, addSubscription } = useSubscriptionStore();
  const [showAddForm, setShowAddForm] = useState(false);

  const totals = calculateTotals(subscriptions);

  const handleAddClick = () => {
    setShowAddForm(true);
  };

  const handleAddSubscription = (subscription: Subscription) => {
    addSubscription(subscription);
    setShowAddForm(false);
  };

  return (
    <>
      <Header onAddClick={handleAddClick} />
      <SummaryCards totals={totals} />
      
      <div className="bg-slate-800/50 backdrop-blur border border-slate-700 rounded-xl p-6">
        <h2 className="text-2xl font-bold mb-6">Active Subscriptions</h2>
        
        {subscriptions.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-slate-400 text-lg mb-4">No subscriptions yet</p>
            <button
              onClick={handleAddClick}
              className="text-blue-400 hover:text-blue-300 font-semibold"
            >
              Add your first subscription
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {subscriptions.map(sub => (
              <SubscriptionCard 
                key={sub.id} 
                subscription={sub}
                onMarkPaid={markSplitAsPaid}
              />
            ))}
          </div>
        )}
      </div>

      <QuickStats subscriptions={subscriptions} />

      <AddSubscriptionModal
        isOpen={showAddForm}
        onClose={() => setShowAddForm(false)}
        onSubmit={handleAddSubscription}
      />
    </>
  );
};