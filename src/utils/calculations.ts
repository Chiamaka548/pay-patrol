import type { Subscription, SubscriptionTotals } from '../types/subscription';

export const calculateTotals = (subscriptions: Subscription[]): SubscriptionTotals => {
  let youOwe = 0;
  let youAreOwed = 0;
  let totalMonthly = 0;

  subscriptions.forEach(sub => {
    totalMonthly += sub.cost;
    const yourSplit = sub.splits.find(s => s.name === 'You');
    
    if (!yourSplit) return;
    
    const yourAmount = (sub.cost * yourSplit.percentage) / 100;

    if (sub.isPayer) {
      // You paid, others owe you
      sub.splits.forEach(split => {
        if (split.name !== 'You' && !split.paid) {
          youAreOwed += (sub.cost * split.percentage) / 100;
        }
      });
    } else {
      // Someone else paid, you owe them
      if (!yourSplit.paid) {
        youOwe += yourAmount;
      }
    }
  });

  const netBalance = youAreOwed - youOwe;

  return { youOwe, youAreOwed, totalMonthly, netBalance };
};