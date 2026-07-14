import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, X, Bot, Sparkles, User, HelpCircle, AlertCircle, RefreshCw } from 'lucide-react';
import { ChatMessage } from '../types';

interface AIAssistantModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialQuery?: string;
}

export default function AIAssistantModal({ isOpen, onClose, initialQuery }: AIAssistantModalProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'model',
      content: 'Hello! I am your IndusInd Insurance Assistant. How can I help you today? I can answer coverage questions, compare policies, estimate premiums, or guide you through claims!',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Suggested questions
  const suggestions = [
    'Compare Prime vs Lite',
    'How do I file a health claim?',
    'Maternity cover in Indus Health Prime',
    'Is there a waiting period?',
  ];

  // Auto-scroll to bottom of chat
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  // Handle initial queries when modal is opened with pre-filled context
  useEffect(() => {
    if (isOpen && initialQuery) {
      handleSend(initialQuery);
    }
  }, [isOpen, initialQuery]);

  const handleSend = async (textToSend: string) => {
    if (!textToSend.trim()) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages(prev => [...prev, userMsg]);
    setInputValue('');
    setIsLoading(true);
const text = textToSend.toLowerCase();

let reply = "";

if (text.includes("claim")) {
  reply =
    "You can submit a Health, Motor, Travel or Home claim from the Claims section. Once documents are uploaded, verification usually takes 24–48 hours.";
} else if (
  text.includes("prime") ||
  text.includes("lite") ||
  text.includes("compare")
) {
  reply =
    "Indus Health Prime offers ₹10L coverage with maternity benefits and access to 12,000+ cashless hospitals. Indus Health Lite offers ₹5L coverage with a lower premium.";
} else if (text.includes("premium") || text.includes("price")) {
  reply =
    "Health Prime starts from ₹599/month, while Health Lite starts from ₹349/month. Final premium depends on age and coverage.";
} else if (text.includes("renew")) {
  reply =
    "You can renew your policy online in just a few minutes from the Dashboard or Policies section.";
} else {
  reply =
  "I can help you compare plans, explain policy benefits, estimate premiums and guide you through the claims process. Let me know what you'd like to know.";
}

setTimeout(() => {
  setMessages(prev => [
    ...prev,
    {
      id: `ai-${Date.now()}`,
      role: "model",
      content: reply,
      timestamp: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    },
  ]);

  setIsLoading(false);
}, 700);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div id="ai-modal-overlay" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', duration: 0.4 }}
            className="w-full max-w-lg h-[600px] max-h-[90vh] bg-surface-container-lowest rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-outline-variant"
          >
            {/* Header */}
            <div className="bg-primary text-white p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-secondary-container text-secondary flex items-center justify-center">
                  <Bot size={22} className="text-on-secondary-container" />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <h3 className="font-sora font-semibold text-base leading-none">IndusInd Insurance Assistant</h3>
                    <Sparkles size={14} className="text-secondary-container" />
                  </div>
                  <span className="text-[11px] text-primary-fixed-dim font-sans">24×7 Insurance Support</span>
                </div>
              </div>
              <button 
                onClick={onClose}
                className="p-1.5 hover:bg-white/10 rounded-full transition-colors text-white"
              >
                <X size={20} />
              </button>
            </div>

            {/* Chat Body */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-background">
              {messages.map((msg) => {
                if (msg.role === 'system') {
                  return (
                    <div key={msg.id} className="flex gap-2 p-3 rounded-lg bg-error-container/30 border border-error/10 text-error text-xs items-start">
                      <AlertCircle size={16} className="mt-0.5 shrink-0" />
                      <div>
                        <p>{msg.content}</p>
                        <span className="text-[10px] opacity-70 mt-1 block">{msg.timestamp}</span>
                      </div>
                    </div>
                  );
                }

                const isAI = msg.role === 'model';
                return (
                  <div 
                    key={msg.id} 
                    className={`flex gap-3 max-w-[85%] ${isAI ? 'mr-auto' : 'ml-auto flex-row-reverse'}`}
                  >
                    <div className={`w-8 h-8 rounded-full shrink-0 flex items-center justify-center ${
                      isAI ? 'bg-primary-container text-white' : 'bg-secondary-container text-secondary'
                    }`}>
                      {isAI ? <Bot size={16} /> : <User size={16} />}
                    </div>
                    <div className="space-y-1">
                      <div className={`p-3 rounded-2xl text-sm leading-relaxed ${
                        isAI 
                          ? 'bg-surface-container-lowest border border-outline-variant text-on-surface' 
                          : 'bg-primary text-white rounded-tr-none'
                      }`}>
                        <p className="whitespace-pre-line">{msg.content}</p>
                      </div>
                      <span className={`text-[10px] text-on-surface-variant block ${
                        isAI ? 'text-left' : 'text-right'
                      }`}>
                        {msg.timestamp}
                      </span>
                    </div>
                  </div>
                );
              })}

              {isLoading && (
                <div className="flex gap-3 max-w-[80%] mr-auto">
                  <div className="w-8 h-8 rounded-full bg-primary-container text-white shrink-0 flex items-center justify-center animate-pulse">
                    <Bot size={16} />
                  </div>
                  <div className="bg-surface-container-lowest border border-outline-variant p-3.5 rounded-2xl flex items-center gap-2">
                    <RefreshCw size={14} className="animate-spin text-primary" />
                    <span className="text-xs text-on-surface-variant">Checking policy details...</span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Suggestions & Footer Input */}
            <div className="p-4 bg-surface-container-lowest border-t border-outline-variant space-y-3">
              {messages.length === 1 && !isLoading && (
                <div className="space-y-1.5">
                  <span className="text-[10px] uppercase font-bold text-on-surface-variant tracking-wider flex items-center gap-1">
                    <HelpCircle size={12} /> Suggested Questions
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {suggestions.map((suggestion, i) => (
                      <button
                        key={i}
                        onClick={() => handleSend(suggestion)}
                        className="px-3 py-1.5 bg-surface-container-low border border-outline-variant hover:bg-surface-container text-xs text-primary font-medium rounded-full transition-all cursor-pointer"
                      >
                        {suggestion}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <form 
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSend(inputValue);
                }}
                className="flex gap-2"
              >
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Ask about policies, claims, renewals or coverage..."
                  className="flex-1 bg-background border border-outline-variant focus:border-primary focus:ring-1 focus:ring-primary rounded-xl px-4 py-3 text-sm outline-none transition-all"
                  disabled={isLoading}
                />
                <button
                  type="submit"
                  disabled={isLoading || !inputValue.trim()}
                  className="p-3 bg-primary text-white rounded-xl hover:opacity-95 active:scale-95 transition-all flex items-center justify-center shrink-0 cursor-pointer disabled:opacity-50 disabled:scale-100"
                >
                  <Send size={18} />
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
