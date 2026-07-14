import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, FileText, Upload, CheckCircle, ShieldAlert, AlertCircle } from 'lucide-react';
import { Policy, Claim } from '../types';

interface FileClaimModalProps {
  isOpen: boolean;
  onClose: () => void;
  activePolicies: Policy[];
  onClaimSubmitted: (claim: Claim) => void;
}

export default function FileClaimModal({ isOpen, onClose, activePolicies, onClaimSubmitted }: FileClaimModalProps) {
  const [selectedPolicyId, setSelectedPolicyId] = useState(activePolicies[0]?.id || '');
  const [hospitalGarage, setHospitalGarage] = useState('');
  const [amount, setAmount] = useState('');
  const [incidentDate, setIncidentDate] = useState(new Date().toISOString().split('T')[0]);
  const [description, setDescription] = useState('');
  
  // File upload drag-and-drop states
  const [dragActive, setDragActive] = useState(false);
  const [attachedFiles, setAttachedFiles] = useState<File[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const filesArray = Array.from(e.dataTransfer.files);
      setAttachedFiles(prev => [...prev, ...filesArray]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const filesArray = Array.from(e.target.files);
      setAttachedFiles(prev => [...prev, ...filesArray]);
    }
  };

  const removeFile = (index: number) => {
    setAttachedFiles(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const policyObj = activePolicies.find(p => p.id === selectedPolicyId);
    
    const newClaim: Claim = {
      id: `CLM-${Math.floor(1000 + Math.random() * 9000)}`,
      type: policyObj?.category === 'motor' ? 'MOTOR CLAIM' : 'HEALTH CLAIM',
      title: policyObj ? `${policyObj.name} Claim` : 'General Claim',
      hospitalName: hospitalGarage || 'IndusInd Partner Center',
      policyId: policyObj?.policyNo || 'IND-GEN-2026',
      amount: parseFloat(amount) || 25000,
      status: 'IN PROGRESS',
      date: new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
      currentStep: 0, // Submitted/Filed
      currentStatusText: 'Claim submitted. Under preliminary documents review.',
      lastUpdated: 'Just now',
    };

    onClaimSubmitted(newClaim);
    
    // Reset state
    setHospitalGarage('');
    setAmount('');
    setDescription('');
    setAttachedFiles([]);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div id="claim-modal-overlay" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs overflow-y-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="w-full max-w-lg bg-surface-container-lowest rounded-2xl shadow-2xl overflow-hidden border border-outline-variant my-8"
          >
            {/* Title Header */}
            <div className="bg-primary text-white p-5 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <FileText size={22} className="text-secondary-container" />
                <h3 className="font-sora font-semibold text-lg">File New Claim</h3>
              </div>
              <button onClick={onClose} className="p-1.5 hover:bg-white/10 rounded-full transition-colors text-white">
                <X size={20} />
              </button>
            </div>

            {/* Submission Form */}
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              {/* Select Policy */}
              <div className="space-y-1.5">
                <label className="text-xs uppercase font-bold text-on-surface-variant tracking-wider">Select Associated Policy</label>
                <select
                  value={selectedPolicyId}
                  onChange={(e) => setSelectedPolicyId(e.target.value)}
                  className="w-full bg-background border border-outline-variant rounded-xl px-4 py-3 text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                  required
                >
                  {activePolicies.map(p => (
                    <option key={p.id} value={p.id}>{p.name} ({p.policyNo || 'Active'})</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {/* Hospital / Garage */}
                <div className="space-y-1.5">
                  <label className="text-xs uppercase font-bold text-on-surface-variant tracking-wider">Medical Center / Workshop</label>
                  <input
                    type="text"
                    value={hospitalGarage}
                    onChange={(e) => setHospitalGarage(e.target.value)}
                    placeholder="e.g., Nanavati Hospital"
                    className="w-full bg-background border border-outline-variant rounded-xl px-4 py-3 text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                    required
                  />
                </div>

                {/* Estimate Amount */}
                <div className="space-y-1.5">
                  <label className="text-xs uppercase font-bold text-on-surface-variant tracking-wider">Estimated Amount (₹)</label>
                  <input
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="e.g., 45000"
                    className="w-full bg-background border border-outline-variant rounded-xl px-4 py-3 text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                    required
                  />
                </div>
              </div>

              {/* Incident Date */}
              <div className="space-y-1.5">
                <label className="text-xs uppercase font-bold text-on-surface-variant tracking-wider">Date of Incident</label>
                <input
                  type="date"
                  value={incidentDate}
                  onChange={(e) => setIncidentDate(e.target.value)}
                  className="w-full bg-background border border-outline-variant rounded-xl px-4 py-3 text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                  required
                />
              </div>

              {/* Description */}
              <div className="space-y-1.5">
                <label className="text-xs uppercase font-bold text-on-surface-variant tracking-wider">Incident Details</label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Please describe briefly what happened..."
                  rows={3}
                  className="w-full bg-background border border-outline-variant rounded-xl px-4 py-3 text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all resize-none"
                  required
                />
              </div>

              {/* Upload Documents (Flexible drag and drop + manual upload) */}
              <div className="space-y-1.5">
                <label className="text-xs uppercase font-bold text-on-surface-variant tracking-wider">Attach Bills / Invoices</label>
                <div 
                  onDragEnter={handleDrag}
                  onDragOver={handleDrag}
                  onDragLeave={handleDrag}
                  onDrop={handleDrop}
                  onClick={() => fileInputRef.current?.click()}
                  className={`border-2 border-dashed rounded-xl p-5 text-center cursor-pointer transition-all flex flex-col items-center justify-center ${
                    dragActive 
                      ? 'border-secondary bg-secondary-container/10' 
                      : 'border-outline-variant bg-background hover:bg-surface-container-low'
                  }`}
                >
                  <input 
                    type="file" 
                    ref={fileInputRef}
                    onChange={handleFileChange}
                    multiple
                    className="hidden"
                  />
                  <Upload size={28} className="text-outline mb-2" />
                  <p className="text-xs text-on-surface font-semibold">Drag and drop files here, or <span className="text-primary underline">browse</span></p>
                  <p className="text-[10px] text-on-surface-variant mt-1">Upload PDF, PNG, JPG (Max 5MB each)</p>
                </div>

                {/* Uploaded Files List */}
                {attachedFiles.length > 0 && (
                  <div className="mt-2 space-y-1.5">
                    {attachedFiles.map((f, idx) => (
                      <div key={idx} className="flex items-center justify-between bg-surface-container-low border border-outline-variant rounded-lg p-2 text-xs">
                        <div className="flex items-center gap-2 truncate">
                          <CheckCircle size={14} className="text-green-600" />
                          <span className="truncate max-w-[240px] font-medium">{f.name}</span>
                          <span className="text-on-surface-variant text-[10px]">({(f.size / 1024).toFixed(1)} KB)</span>
                        </div>
                        <button 
                          type="button" 
                          onClick={() => removeFile(idx)}
                          className="text-error font-semibold hover:underline"
                        >
                          Remove
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 py-3 border border-outline-variant text-on-surface-variant rounded-xl text-sm font-semibold hover:bg-surface-container-low active:scale-95 transition-all cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 bg-primary text-white rounded-xl text-sm font-bold hover:opacity-95 active:scale-95 transition-all shadow-md cursor-pointer"
                >
                  Submit Claim
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
