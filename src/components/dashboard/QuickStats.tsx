import React from 'react';
import type { Subscription } from '../../types/subscription';

interface QuickStatsProps {
  subscriptions: Subscription[];
}

export const QuickStats: React.FC<QuickStatsProps> = ({ subscriptions }) => {
  const totalSplits = subscriptions.reduce((acc, sub) => acc + sub.splits.length, 0);
  const youPayFor = subscriptions.filter(s => s.isPayer).length;
  const totalMonthly = subscriptions.reduce((acc, sub) => acc + sub.cost, 0);

  return (
    <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
      <div className="bg-slate-800/30 border border-slate-700 rounded-lg p-4 text-center">
        <div className="text-2xl font-bold text-blue-400">{subscriptions.length}</div>
        <div className="text-sm text-slate-400 mt-1">Active Subs</div>
      </div>
      <div className="bg-slate-800/30 border border-slate-700 rounded-lg p-4 text-center">
        <div className="text-2xl font-bold text-purple-400">{totalSplits}</div>
        <div className="text-sm text-slate-400 mt-1">Total Splits</div>
      </div>
      <div className="bg-slate-800/30 border border-slate-700 rounded-lg p-4 text-center">
        <div className="text-2xl font-bold text-green-400">{youPayFor}</div>
        <div className="text-sm text-slate-400 mt-1">You Pay For</div>
      </div>
      <div className="bg-slate-800/30 border border-slate-700 rounded-lg p-4 text-center">
        <div className="text-2xl font-bold text-yellow-400">
          ${(totalMonthly / 12).toFixed(0)}
        </div>
        <div className="text-sm text-slate-400 mt-1">Avg Per Month</div>
      </div>
    </div>
  );
};