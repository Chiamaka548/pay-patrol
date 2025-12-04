import React from 'react';
import { Calendar, Users, Check, X } from 'lucide-react';
import type { Subscription } from '../../types/subscription';

interface SubscriptionCardProps {
  subscription: Subscription;
  onMarkPaid: (subscriptionId: string, splitName: string) => void;
}

const categoryColors: Record<string, string> = {
  Streaming: 'bg-purple-500',
  Music: 'bg-green-500',
  Software: 'bg-blue-500',
  Gaming: 'bg-red-500',
  Storage: 'bg-yellow-500',
  Other: 'bg-gray-500'
};

export const SubscriptionCard: React.FC<SubscriptionCardProps> = ({ 
  subscription, 
  onMarkPaid 
}) => {
  const yourSplit = subscription.splits.find(s => s.name === 'You');
  const yourAmount = yourSplit ? (subscription.cost * yourSplit.percentage) / 100 : 0;

  return (
    <div className="bg-slate-900/50 border border-slate-700 rounded-lg p-5 hover:border-slate-600 transition-colors">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className={`w-2 h-2 rounded-full ${categoryColors[subscription.category]}`}></div>
          <div>
            <h3 className="text-lg font-semibold">{subscription.name}</h3>
            <span className="text-slate-400 text-sm">{subscription.category}</span>
          </div>
        </div>
        <div className="text-right">
          <div className="text-xl font-bold">${subscription.cost}</div>
          <div className="text-sm text-slate-400">per month</div>
        </div>
      </div>

      <div className="flex items-center gap-6 text-sm text-slate-400 mb-4">
        <div className="flex items-center gap-2">
          <Calendar size={16} />
          Bills on the {subscription.billingDate}th
        </div>
        <div className="flex items-center gap-2">
          <Users size={16} />
          {subscription.splits.length} people
        </div>
        <div className={`px-3 py-1 rounded-full text-xs font-semibold ${
          subscription.isPayer ? 'bg-blue-500/20 text-blue-400' : 'bg-slate-700 text-slate-300'
        }`}>
          {subscription.isPayer ? 'You Pay' : 'Others Pay'}
        </div>
      </div>

      <div className="border-t border-slate-700 pt-4">
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm font-medium text-slate-300">Split Details</span>
          <span className="text-sm text-slate-400">
            Your share: ${yourAmount.toFixed(2)} ({yourSplit?.percentage}%)
          </span>
        </div>
        
        <div className="grid grid-cols-2 gap-3">
          {subscription.splits.map((split, idx) => (
            <div 
              key={idx} 
              className="flex items-center justify-between bg-slate-800/50 rounded-lg p-3 cursor-pointer hover:bg-slate-800 transition-colors"
              onClick={() => onMarkPaid(subscription.id, split.name)}
            >
              <div className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                  split.name === 'You' ? 'bg-blue-500' : 'bg-slate-700'
                }`}>
                  {split.name.charAt(0).toUpperCase()}
                </div>
                <div>
                  <div className="text-sm font-medium">{split.name}</div>
                  <div className="text-xs text-slate-400">
                    ${((subscription.cost * split.percentage) / 100).toFixed(2)}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-400">{split.percentage}%</span>
                {split.paid ? (
                  <Check size={16} className="text-green-400" />
                ) : (
                  <X size={16} className="text-red-400" />
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};