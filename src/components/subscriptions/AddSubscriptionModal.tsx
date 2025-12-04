import React, { useState } from 'react';
import { X, Plus, Trash2, AlertCircle } from 'lucide-react';
import type { Subscription, Split } from '../../types/subscription';

interface AddSubscriptionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (subscription: Subscription) => void;
}

interface SplitInput {
  id: string;
  name: string;
  percentage: string;
}

export const AddSubscriptionModal: React.FC<AddSubscriptionModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
}) => {
  const [formData, setFormData] = useState({
    name: '',
    cost: '',
    category: 'Streaming' as Subscription['category'],
    billingDate: '',
    isPayer: true,
  });

  const [splits, setSplits] = useState<SplitInput[]>([
    { id: '1', name: 'You', percentage: '' },
    { id: '2', name: '', percentage: '' },
  ]);

  const [errors, setErrors] = useState<string[]>([]);

  if (!isOpen) return null;

  const handleAddSplit = () => {
  setSplits([
    ...splits,
    { id: crypto.randomUUID(), name: '', percentage: '' },
  ]);
};

  const handleRemoveSplit = (id: string) => {
    if (splits.length > 1) {
      setSplits(splits.filter((s) => s.id !== id));
    }
  };

  const handleSplitChange = (id: string, field: 'name' | 'percentage', value: string) => {
    setSplits(
      splits.map((s) => (s.id === id ? { ...s, [field]: value } : s))
    );
  };

  const distributeEvenly = () => {
    const validSplits = splits.filter((s) => s.name.trim() !== '');
    if (validSplits.length === 0) return;

    const evenPercentage = (100 / validSplits.length).toFixed(2);
    setSplits(
      splits.map((s) =>
        s.name.trim() !== '' ? { ...s, percentage: evenPercentage } : s
      )
    );
  };

  const validateForm = (): boolean => {
    const newErrors: string[] = [];

    // Basic validation
    if (!formData.name.trim()) newErrors.push('Subscription name is required');
    if (!formData.cost || parseFloat(formData.cost) <= 0) {
      newErrors.push('Valid cost is required');
    }
    if (!formData.billingDate || parseInt(formData.billingDate) < 1 || parseInt(formData.billingDate) > 31) {
      newErrors.push('Billing date must be between 1 and 31');
    }

    // Validate splits
    const validSplits = splits.filter((s) => s.name.trim() !== '');
    if (validSplits.length < 1) {
      newErrors.push('At least one person with a name is required');
    }

    // Check if "You" exists
    const hasYou = validSplits.some((s) => s.name === 'You');
    if (!hasYou) {
      newErrors.push('"You" must be included in the splits');
    }

    // Validate percentages
    validSplits.forEach((split) => {
      const percentage = parseFloat(split.percentage);
      if (isNaN(percentage) || percentage <= 0) {
        newErrors.push(`${split.name} needs a valid percentage`);
      }
    });

    // Check if percentages add up to 100
    const totalPercentage = validSplits.reduce(
      (sum, split) => sum + parseFloat(split.percentage || '0'),
      0
    );

    if (Math.abs(totalPercentage - 100) > 0.01) {
      newErrors.push(`Total percentage must equal 100% (currently ${totalPercentage.toFixed(2)}%)`);
    }

    setErrors(newErrors);
    return newErrors.length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
  e.preventDefault();

  if (!validateForm()) {
    return;
  }

  const validSplits: Split[] = splits
    .filter((s) => s.name.trim() !== '' && parseFloat(s.percentage) > 0)
    .map((s) => ({
      name: s.name.trim(),
      percentage: parseFloat(s.percentage),
      paid: s.name === 'You' ? true : false, 
    }));

  const newSubscription: Subscription = {
    id: crypto.randomUUID(),
    name: formData.name.trim(),
    cost: parseFloat(formData.cost),
    category: formData.category,
    billingDate: parseInt(formData.billingDate),
    isPayer: formData.isPayer,
    splits: validSplits,
    createdAt: new Date(),
  };

  onSubmit(newSubscription);
  handleClose();
};

  const handleClose = () => {
    // Reset form
    setFormData({
      name: '',
      cost: '',
      category: 'Streaming',
      billingDate: '',
      isPayer: true,
    });
    setSplits([
      { id: '1', name: 'You', percentage: '' },
      { id: '2', name: '', percentage: '' },
    ]);
    setErrors([]);
    onClose();
  };

  const totalPercentage = splits.reduce(
    (sum, split) => sum + parseFloat(split.percentage || '0'),
    0
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-slate-800 border border-slate-700 rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-700">
          <h2 className="text-2xl font-bold text-white">Add Subscription</h2>
          <button
            onClick={handleClose}
            className="text-slate-400 hover:text-white transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {errors.length > 0 && (
            <div className="bg-red-500/10 border border-red-500/50 rounded-lg p-4">
              <div className="flex items-start gap-3">
                <AlertCircle className="text-red-400 flex-shrink-0 mt-0.5" size={20} />
                <div className="flex-1">
                  <h3 className="text-red-400 font-semibold mb-2">Please fix the following errors:</h3>
                  <ul className="text-red-300 text-sm space-y-1">
                    {errors.map((error, index) => (
                      <li key={index}>• {error}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* Basic Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Subscription Name *
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full bg-slate-900 border border-slate-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500"
                placeholder="e.g. Netflix Premium"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Monthly Cost ($) *
              </label>
              <input
                type="number"
                step="0.01"
                value={formData.cost}
                onChange={(e) => setFormData({ ...formData, cost: e.target.value })}
                className="w-full bg-slate-900 border border-slate-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500"
                placeholder="e.g. 22.99"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Category *
              </label>
              <select
                value={formData.category}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    category: e.target.value as Subscription['category'],
                  })
                }
                className="w-full bg-slate-900 border border-slate-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500"
              >
                <option value="Streaming">Streaming</option>
                <option value="Music">Music</option>
                <option value="Gaming">Gaming</option>
                <option value="Software">Software</option>
                <option value="Storage">Storage</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Billing Date (Day of Month) *
              </label>
              <input
                type="number"
                min="1"
                max="31"
                value={formData.billingDate}
                onChange={(e) =>
                  setFormData({ ...formData, billingDate: e.target.value })
                }
                className="w-full bg-slate-900 border border-slate-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500"
                placeholder="e.g. 15"
              />
            </div>
          </div>

          {/* Payer Selection */}
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Who pays for this subscription?
            </label>
            <div className="flex gap-4">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  checked={formData.isPayer}
                  onChange={() => setFormData({ ...formData, isPayer: true })}
                  className="w-4 h-4 text-blue-500"
                />
                <span className="text-white">I pay (You)</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  checked={!formData.isPayer}
                  onChange={() => setFormData({ ...formData, isPayer: false })}
                  className="w-4 h-4 text-blue-500"
                />
                <span className="text-white">Someone else pays</span>
              </label>
            </div>
          </div>

          {/* Splits Section */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <label className="block text-sm font-medium text-slate-300">
                Split Details *
              </label>
              <button
                type="button"
                onClick={distributeEvenly}
                className="text-sm text-blue-400 hover:text-blue-300 transition-colors"
              >
                Distribute Evenly
              </button>
            </div>

            <div className="space-y-3">
              {splits.map((split, index) => (
                <div key={split.id} className="flex gap-3">
                  <div className="flex-1">
                    <input
                      type="text"
                      value={split.name}
                      onChange={(e) =>
                        handleSplitChange(split.id, 'name', e.target.value)
                      }
                      disabled={split.name === 'You'}
                      className="w-full bg-slate-900 border border-slate-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
                      placeholder="Person name"
                    />
                  </div>
                  <div className="w-28">
                    <input
                      type="number"
                      step="0.01"
                      value={split.percentage}
                      onChange={(e) =>
                        handleSplitChange(split.id, 'percentage', e.target.value)
                      }
                      className="w-full bg-slate-900 border border-slate-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500"
                      placeholder="25.00"
                    />
                  </div>
                  <div className="flex items-center">
                    <span className="text-slate-400 mr-2">%</span>
                    {split.name !== 'You' && splits.length > 1 && (
                      <button
                        type="button"
                        onClick={() => handleRemoveSplit(split.id)}
                        className="text-red-400 hover:text-red-300 transition-colors"
                      >
                        <Trash2 size={20} />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={handleAddSplit}
              className="mt-3 flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors text-sm"
            >
              <Plus size={16} />
              Add Person
            </button>

            {/* Percentage Total */}
            <div className="mt-4 flex items-center justify-between p-3 bg-slate-900 rounded-lg border border-slate-600">
              <span className="text-slate-300 font-medium">Total Percentage:</span>
              <span
                className={`text-lg font-bold ${
                  Math.abs(totalPercentage - 100) < 0.01
                    ? 'text-green-400'
                    : 'text-red-400'
                }`}
              >
                {totalPercentage.toFixed(2)}%
              </span>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={handleClose}
              className="flex-1 px-6 py-3 bg-slate-700 hover:bg-slate-600 rounded-lg font-semibold transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg font-semibold transition-colors"
            >
              Add Subscription
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};