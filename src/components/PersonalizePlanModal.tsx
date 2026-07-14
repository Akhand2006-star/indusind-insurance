import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Sparkles, Shield, User, Users, Check, AlertCircle } from 'lucide-react';
import { Policy } from '../types';

interface PersonalizePlanModalProps {
  isOpen: boolean;
  onClose: () => void;
  policy: Policy;
  onPurchaseComplete: (policy: Policy) => void;
}

export const sumInsuredOptions = [
  { label: '₹5 Lakhs', multiplier: 0.7, value: 500000 },
  { label: '₹10 Lakhs', multiplier: 1.0, value: 1000000 },
  { label: '₹15 Lakhs', multiplier: 1.3, value: 1500000 },
  { label: '₹20 Lakhs', multiplier: 1.5, value: 2000000 },
];

export default function PersonalizePlanModal({ isOpen, onClose, policy, onPurchaseComplete }: PersonalizePlanModalProps) {
  const [selectedSum, setSelectedSum] = useState(sumInsuredOptions[1]); // Default 10L
  const [covers, setCovers] = useState({
    self: true,
    spouse: false,
    children: false,
  });

  // Calculate dynamic premium
  let basePremium = policy.monthlyPremium;
  let multiplier = selectedSum.multiplier;
  let coverCount = 1;
  if (covers.spouse) coverCount += 0.5;
  if (covers.children) coverCount += 0.3;

  const currentMonthlyPremium = Math.round(basePremium * multiplier * coverCount);
  const currentAnnualPremium = Math.round(currentMonthlyPremium * 12 * 0.9); // 10% discount on annual

  const handleCheckbox = (key: 'self' | 'spouse' | 'children') => {
    if (key === 'self') return; // Must cover self
    setCovers(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handlePurchaseSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const purchasedPolicy: Policy = {
      ...policy,
      id: `${policy.id}-${Date.now()}`,
      status: 'active',
      validUntil: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: '2-digit' }),
      daysLeft: 365,
      policyNo: `IND-${policy.category.toUpperCase().slice(0,3)}-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      keyBenefit: `${selectedSum.label} Cover`,
      monthlyPremium: currentMonthlyPremium,
      annualPremium: currentAnnualPremium,
    };

    onPurchaseComplete(purchasedPolicy);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div id="personalize-modal-overlay" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs overflow-y-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="w-full max-w-md bg-surface-container-lowest rounded-2xl shadow-2xl overflow-hidden border border-outline-variant my-8"
          >
            {/* Header */}
            <div className="bg-primary text-white p-5 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Shield size={22} className="text-secondary-container" />
                <h3 className="font-sora font-semibold text-base leading-none">Personalize Plan</h3>
              </div>
              <button onClick={onClose} className="p-1.5 hover:bg-white/10 rounded-full transition-colors text-white">
                <X size={20} />
              </button>
            </div>

            {/* Customizer Body */}
            <form onSubmit={handlePurchaseSubmit} className="p-6 space-y-5">
              {/* Product Info Banner */}
              <div className="bg-surface-container p-4 rounded-xl flex gap-3.5 border border-outline-variant/30">
                <div className="w-12 h-12 rounded-full overflow-hidden shrink-0">
                  <img src={policy.image} className="w-full h-full object-cover" alt="" />
                </div>
                <div>
                  <h4 className="font-sora font-semibold text-sm text-primary">{policy.name}</h4>
                  <p className="text-xs text-on-surface-variant line-clamp-1">{policy.type}</p>
                </div>
              </div>

              {/* Step 1: Select Sum Insured */}
              <div className="space-y-2">
                <label className="text-xs uppercase font-bold text-on-surface-variant tracking-wider block">1. Coverage Amount (Sum Insured)</label>
                <div className="grid grid-cols-2 gap-2.5">
                  {sumInsuredOptions.map((opt) => (
                    <button
                      key={opt.label}
                      type="button"
                      onClick={() => setSelectedSum(opt)}
                      className={`p-3 rounded-xl border text-center transition-all text-sm font-semibold flex items-center justify-center gap-1.5 cursor-pointer ${
                        selectedSum.label === opt.label
                          ? 'border-primary bg-surface-container text-primary font-bold shadow-sm'
                          : 'border-outline-variant bg-background text-on-surface-variant hover:bg-surface-container-low'
                      }`}
                    >
                      {selectedSum.label === opt.label && <Check size={14} />}
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Step 2: Choose Covered Members */}
              <div className="space-y-2">
                <label className="text-xs uppercase font-bold text-on-surface-variant tracking-wider block">2. Who is Covered?</label>
                <div className="space-y-2">
                  {/* Self */}
                  <label className="flex items-center justify-between p-3 rounded-xl bg-surface-container-low border border-outline-variant/30 cursor-pointer select-none">
                    <div className="flex items-center gap-3">
                      <User size={18} className="text-primary" />
                      <span className="text-sm font-medium">Self (Primary Insured)</span>
                    </div>
                    <input
                      type="checkbox"
                      checked={covers.self}
                      disabled
                      className="w-5 h-5 rounded text-primary focus:ring-primary border-outline-variant opacity-80"
                    />
                  </label>

                  {/* Spouse */}
                  <label 
                    onClick={() => handleCheckbox('spouse')}
                    className="flex items-center justify-between p-3 rounded-xl bg-background hover:bg-surface-container-low border border-outline-variant/30 cursor-pointer select-none"
                  >
                    <div className="flex items-center gap-3">
                      <Users size={18} className="text-on-surface-variant" />
                      <span className="text-sm font-medium">Spouse (+50% premium)</span>
                    </div>
                    <input
                      type="checkbox"
                      checked={covers.spouse}
                      onChange={() => {}}
                      className="w-5 h-5 rounded text-primary focus:ring-primary border-outline-variant"
                    />
                  </label>

                  {/* Children */}
                  <label 
                    onClick={() => handleCheckbox('children')}
                    className="flex items-center justify-between p-3 rounded-xl bg-background hover:bg-surface-container-low border border-outline-variant/30 cursor-pointer select-none"
                  >
                    <div className="flex items-center gap-3">
                      <Users size={18} className="text-on-surface-variant" />
                      <span className="text-sm font-medium">Children (+30% premium)</span>
                    </div>
                    <input
                      type="checkbox"
                      checked={covers.children}
                      onChange={() => {}}
                      className="w-5 h-5 rounded text-primary focus:ring-primary border-outline-variant"
                    />
                  </label>
                </div>
              </div>

              {/* Dynamic Premium Showcase */}
              <div className="bg-primary text-white p-4 rounded-xl flex items-center justify-between shadow-lg">
                <div>
                  <p className="text-[10px] uppercase font-bold text-primary-fixed-dim tracking-wider">Estimated Premium</p>
                  <div className="flex items-baseline gap-1 mt-0.5">
                    <span className="font-sora font-bold text-2xl text-secondary-container">₹{currentMonthlyPremium}</span>
                    <span className="text-xs text-white/80">/ month</span>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-[10px] text-white/60">Annualized Savings</p>
                  <p className="text-xs font-semibold text-green-300">₹{currentAnnualPremium} / Year</p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 py-3 border border-outline-variant text-on-surface-variant rounded-xl text-sm font-semibold hover:bg-surface-container-low active:scale-95 transition-all cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 bg-secondary text-white rounded-xl text-sm font-bold hover:opacity-95 active:scale-95 transition-all shadow-md flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Sparkles size={16} />
                  Buy & Activate
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
