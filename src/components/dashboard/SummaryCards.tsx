import React from 'react';
import { DollarSign, TrendingUp, TrendingDown } from 'lucide-react';
import type { SubscriptionTotals } from '../../types/subscription';

interface SummaryCardsProps {
  totals: SubscriptionTotals;
}

export const SummaryCards: React.FC<SummaryCardsProps> = ({ totals }) => {
  const { youOwe, youAreOwed, totalMonthly, netBalance } = totals;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      <div className="bg-slate-800/50 backdrop-blur border border-slate-700 rounded-xl p-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-slate-400 text-sm font-medium">You Owe</span>
          <TrendingDown className="text-red-400" size={20} />
        </div>
        <div className="text-3xl font-bold text-red-400">
          ${youOwe.toFixed(2)}
        </div>
        <p className="text-slate-500 text-sm mt-2">Outstanding payments</p>
      </div>

      <div className="bg-slate-800/50 backdrop-blur border border-slate-700 rounded-xl p-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-slate-400 text-sm font-medium">You're Owed</span>
          <TrendingUp className="text-green-400" size={20} />
        </div>
        <div className="text-3xl font-bold text-green-400">
          ${youAreOwed.toFixed(2)}
        </div>
        <p className="text-slate-500 text-sm mt-2">Pending from others</p>
      </div>

      <div className="bg-slate-800/50 backdrop-blur border border-slate-700 rounded-xl p-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-slate-400 text-sm font-medium">Net Balance</span>
          <DollarSign className={netBalance >= 0 ? "text-green-400" : "text-red-400"} size={20} />
        </div>
        <div className={`text-3xl font-bold ${netBalance >= 0 ? 'text-green-400' : 'text-red-400'}`}>
          {netBalance >= 0 ? '+' : ''}${netBalance.toFixed(2)}
        </div>
        <p className="text-slate-500 text-sm mt-2">
          Total monthly: ${totalMonthly.toFixed(2)}
        </p>
      </div>
    </div>
  );
};