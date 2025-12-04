import React from 'react';
import { PlusCircle } from 'lucide-react';

interface HeaderProps {
    onAddClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onAddClick }) => {
  return (
    <div className="flex justify-between items-center mb-8">
      <div>
        <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
          Pay Patrol
        </h1>
        <p className="text-slate-400 mt-1">Track your shared subscriptions</p>
      </div>
      <button 
        onClick={onAddClick}
        className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg font-semibold transition-colors"
      >
        <PlusCircle size={20} />
        Add Subscription
      </button>
    </div>
  );
};