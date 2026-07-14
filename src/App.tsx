import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Menu,
  ChevronRight,
  Plus,
  Search,
  Filter,
  ArrowRight,
  ArrowLeft,
  Check,
  CheckCircle,
  X,
  Shield,
  ShieldAlert,
  Award,
  Sparkles,
  Clock,
  ArrowLeftRight,
  MessageSquare,
  PlusCircle,
  Activity,
  FileText,
  Phone,
  ShieldCheck,
  AlertCircle,
  Calendar,
  ChevronDown,
  UserCheck,
  Compass,
  Wallet,
  User,
  Heart,
  Car,
  Plane,
  Home as HomeIcon,
  HelpCircle,
  TrendingUp,
  UserMinus,
  RefreshCw,
  LogOut,
  ThumbsUp,
  Sliders,
  PhoneCall,
  Flame,
  FileSpreadsheet,
  Bot
} from 'lucide-react';

import { ViewState, Policy, Claim, UserProfile } from './types';
import { initialUserProfile, defaultPolicies, initialClaims } from './data';
import AIAssistantModal from './components/AIAssistantModal';
import FileClaimModal from './components/FileClaimModal';
import PersonalizePlanModal from './components/PersonalizePlanModal';

export default function App() {
  // Global States
  const [view, setView] = useState<ViewState>('splash');
  const [user, setUserProfile] = useState<UserProfile>(initialUserProfile);
  const [policies, setPolicies] = useState<Policy[]>(defaultPolicies);
  const [claims, setClaims] = useState<Claim[]>(initialClaims);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'health' | 'motor' | 'life' | 'travel' | 'home'>('health');
  
  // Navigation / Interactive States
  const [onboardingSlide, setOnboardingSlide] = useState(0);
  const [phoneInput, setPhoneInput] = useState('');
  const [otpRequested, setOtpRequested] = useState(false);
  const [otpValue, setOtpValue] = useState('');
  const [activeWalletTab, setActiveWalletTab] = useState<'active' | 'expired' | 'family'>('active');
  const [selectedComparePlans, setSelectedComparePlans] = useState<string[]>([]);
  const [selectedPolicyForDetails, setSelectedPolicyForDetails] = useState<Policy | null>(null);

  // Accordion state on details page
  const [activeAccordion, setActiveAccordion] = useState<string | null>(null);

  // Modals & Interactive Overlays
  const [aiModalOpen, setAiModalOpen] = useState(false);
  const [aiModalInitialQuery, setAiModalInitialQuery] = useState<string | undefined>(undefined);
  const [claimModalOpen, setClaimModalOpen] = useState(false);
  const [personalizeModalOpen, setPersonalizeModalOpen] = useState(false);
  const [policyToPersonalize, setPolicyToPersonalize] = useState<Policy | null>(null);

  // Custom Toast state
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Automate splash to onboarding transition
  useEffect(() => {
    if (view === 'splash') {
      const timer = setTimeout(() => {
        setView('onboarding');
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [view]);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  const handleRequestOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (phoneInput.length < 10) {
      triggerToast('Please enter a valid 10-digit mobile number.');
      return;
    }
    setOtpRequested(true);
    triggerToast('OTP code 1234 sent to your mobile number!');
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (otpValue === '1234' || otpValue.length === 4) {
      setView('dashboard');
      triggerToast(`Welcome back, ${user.name}!`);
    } else {
      triggerToast('Invalid OTP. Please enter 1234.');
    }
  };

  const handleBiometricLogin = () => {
    setView('dashboard');
    triggerToast(`Welcome back, ${user.name}! (Authenticated via Biometrics)`);
  };

  const handleClaimSubmitted = (newClaim: Claim) => {
    setClaims(prev => [newClaim, ...prev]);
    triggerToast(`Success! Your claim ${newClaim.id} has been submitted.`);
  };

  const handlePurchaseComplete = (purchasedPolicy: Policy) => {
    setPolicies(prev => [purchasedPolicy, ...prev]);
    triggerToast(`Congratulations! Policy ${purchasedPolicy.policyNo} is now active.`);
  };

  const toggleAccordion = (section: string) => {
    setActiveAccordion(prev => (prev === section ? null : section));
  };

  const handleToggleCompare = (policyId: string) => {
    setSelectedComparePlans(prev => {
      if (prev.includes(policyId)) {
        return prev.filter(id => id !== policyId);
      }
      if (prev.length >= 2) {
        triggerToast('You can compare a maximum of 2 policies side by side.');
        return prev;
      }
      return [...prev, policyId];
    });
  };

  const handleLaunchCompare = () => {
    if (selectedComparePlans.length < 2) {
      triggerToast('Please select exactly 2 plans to compare.');
      return;
    }
    setView('compare');
  };

  const handleLaunchPersonalize = (policy: Policy) => {
    setPolicyToPersonalize(policy);
    setPersonalizeModalOpen(true);
  };

  // Onboarding Slides Data
  const onboardingSlides = [
    {
      title: 'Simplified Insurance',
      desc: 'Experience a new era of protection with transparent policies and straightforward coverage designed for your modern lifestyle.',
      image: 'https://lh3.usercontent.com/aida-public/AB6AXuCyBXCz3lUahqikNSgqQysu_udH9B_kGxz6YP2wL_AkRTg9ueb-rek7oAF4rOLQyL_bXLDa5Y2MmWT7et8NfpcITGl27n2xkEuXI73OuhRM4lYs2TtAy6vCQi6ILLSh2Idj6UuZWTIUYKQpvkBXSBfVTgOzU5c448IoIpgxl2znjYwmiVT0GF3G9doNCYHlYX78pg_NAZ5FjS70xWxapA2Ix4x4_lPcBRqE2H8vEIlYiARR7o3LJc2Gbo18XW01RT4HIrizUosU-ro0',
    },
    {
      title: 'Fastest Claims',
      desc: 'No more endless paperwork. Our digital-first approach ensures your claims are processed and settled in record time.',
      timeline: true,
    },
    {
      title: 'AI-Powered Insights',
      desc: 'Personalized risk analysis and smart recommendations to help you optimize your coverage and save more.',
      interactiveMock: true,
    }
  ];

  return (
    <div className="min-h-screen bg-background text-on-background font-sans relative overflow-x-hidden flex flex-col">
      {/* Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.9 }}
            className="fixed top-6 left-1/2 -translate-x-1/2 z-50 px-5 py-3.5 bg-primary-container text-white rounded-xl shadow-xl flex items-center gap-3 border border-white/10"
          >
            <ShieldCheck className="text-secondary-container shrink-0" size={20} />
            <span className="text-sm font-medium">{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Global Header for Post-Login Views */}
      {['dashboard', 'explore', 'compare', 'details', 'wallet', 'claims'].includes(view) && (
        <header className="fixed top-0 w-full z-40 bg-surface-container-lowest shadow-[0px_10px_30px_rgba(0,51,102,0.04)] border-b border-outline-variant">
          <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
            <div className="flex items-center gap-4">
              <button
  onClick={() => {
    triggerToast("Menu coming soon");
  }}
  className="p-2 hover:bg-surface-container-low rounded-xl text-primary transition-all active:scale-95 shrink-0"
>
  <Menu size={22} />
</button>
              <h1 
                onClick={() => setView('dashboard')}
                className="font-sora font-bold text-xl text-primary tracking-tight cursor-pointer flex items-center gap-1.5"
              >
                <Shield className="text-secondary text-lg" />
                <span>IndusInd</span>
                <span className="text-secondary font-light text-sm tracking-widest uppercase hidden sm:inline">Insurance</span>
              </h1>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-6">
              <button onClick={() => setView('dashboard')} className={`font-semibold text-sm transition-colors cursor-pointer ${view === 'dashboard' ? 'text-primary border-b-2 border-secondary pb-1' : 'text-on-surface-variant hover:text-primary'}`}>Dashboard</button>
              <button onClick={() => setView('explore')} className={`font-semibold text-sm transition-colors cursor-pointer ${view === 'explore' || view === 'compare' || view === 'details' ? 'text-primary border-b-2 border-secondary pb-1' : 'text-on-surface-variant hover:text-primary'}`}>Policies</button>
              <button onClick={() => setView('claims')} className={`font-semibold text-sm transition-colors cursor-pointer ${view === 'claims' ? 'text-primary border-b-2 border-secondary pb-1' : 'text-on-surface-variant hover:text-primary'}`}>Claims</button>
              <button onClick={() => setView('wallet')} className={`font-semibold text-sm transition-colors cursor-pointer ${view === 'wallet' ? 'text-primary border-b-2 border-secondary pb-1' : 'text-on-surface-variant hover:text-primary'}`}>Wallet</button>
            </nav>

            {/* User Profile Avatar with trigger to Wallet */}
            <div className="flex items-center gap-3">
              <button 
                onClick={() => {
                  setAiModalInitialQuery("Tell me about Indus Health Prime");
                  setAiModalOpen(true);
                }}
                className="p-2 text-primary hover:bg-surface-container-low rounded-xl relative cursor-pointer"
              >
                <Sparkles size={20} className="text-secondary" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-error"></span>
              </button>
              <div 
                onClick={() => setView('wallet')}
                className="w-10 h-10 rounded-full overflow-hidden border-2 border-secondary/20 cursor-pointer active:scale-95 transition-transform"
              >
                <img src={user.avatar} alt="Profile" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </header>
      )}

      {/* Main View Router */}
      <main className="flex-1 flex flex-col">
        {/* 1. Splash Screen */}
        {view === 'splash' && (
          <div 
            onClick={() => setView('onboarding')}
            className="flex-1 bg-primary text-white flex flex-col items-center justify-center p-6 relative cursor-pointer h-screen"
          >
            {/* Soft Ambient Shader */}
            <div className="absolute inset-0 bg-radial-[circle_at_center,_var(--color-primary-container)_0%,_transparent_80%] opacity-60"></div>
            
            <div className="relative z-10 flex flex-col items-center text-center space-y-6">
              {/* Shield Logo Representation */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8, rotate: -15 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ duration: 1, type: 'spring' }}
                className="w-24 h-24 bg-primary-container border border-white/10 rounded-2xl flex items-center justify-center shadow-2xl relative shimmer-effect"
              >
                <ShieldCheck size={56} className="text-secondary" />
                <div className="absolute -inset-2 bg-secondary/10 blur-xl rounded-full scale-150 -z-10"></div>
              </motion.div>

              <div>
                <motion.h1 
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="font-sora font-bold text-4xl tracking-tight text-white"
                >
                  IndusInd
                </motion.h1>
                <motion.p 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.8 }}
                  transition={{ delay: 0.6 }}
                  className="font-sora font-semibold text-lg tracking-[0.25em] uppercase text-on-primary-container mt-1"
                >
                  Insurance
                </motion.p>
              </div>
            </div>

            {/* Bottom Motto */}
            <div className="absolute bottom-16 w-full flex flex-col items-center space-y-5 px-6">
              <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-widest text-surface-container-highest/60">
                <span>Trust</span>
                <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                <span>Effortless</span>
                <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                <span>Proactive</span>
              </div>

              {/* Progress Bar (Subtle) */}
              <div className="w-36 h-[2px] bg-white/15 rounded-full overflow-hidden mt-2">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: '100%' }}
                  transition={{ duration: 2.8, ease: 'easeInOut' }}
                  className="h-full bg-secondary"
                ></motion.div>
              </div>
            </div>
          </div>
        )}

        {/* 2. Onboarding Screen */}
        {view === 'onboarding' && (
          <div className="flex-1 bg-background text-on-background flex flex-col justify-between p-6 max-w-lg mx-auto w-full h-screen">
            {/* Header */}
            <div className="flex justify-between items-center py-2">
              <h2 className="font-sora font-bold text-2xl text-primary tracking-tight">IndusInd</h2>
              <button 
                onClick={() => setView('login')}
                className="text-xs font-bold uppercase tracking-wider text-on-surface-variant hover:text-primary px-3 py-1.5 bg-surface-container rounded-full transition-all cursor-pointer"
              >
                Skip
              </button>
            </div>

            {/* Carousel Item Area */}
            <div className="flex-1 flex flex-col items-center justify-center py-6 text-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={onboardingSlide}
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ duration: 0.3 }}
                  className="w-full flex flex-col items-center space-y-6"
                >
                  {/* Visual Renderings */}
                  {onboardingSlides[onboardingSlide].image && (
                    <div className="w-64 h-64 relative flex items-center justify-center bg-primary-container/5 rounded-full">
                      <img 
                        src={onboardingSlides[onboardingSlide].image} 
                        className="w-4/5 h-4/5 object-contain" 
                        alt="Illustration" 
                      />
                    </div>
                  )}

                  {/* Claims Timeline (Slide 2) */}
                  {onboardingSlides[onboardingSlide].timeline && (
                    <div className="w-full max-w-sm bg-surface-container-lowest border border-outline-variant p-5 rounded-2xl shadow-md space-y-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white font-bold text-xs">
                          ✓
                        </div>
                        <div className="text-left">
                          <p className="text-xs uppercase font-bold text-primary tracking-wider">Claim Initiated</p>
                          <p className="text-[10px] text-on-surface-variant">10:45 AM Today</p>
                        </div>
                      </div>
                      <div className="w-px h-6 bg-outline-variant ml-4"></div>
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full border-2 border-primary bg-background flex items-center justify-center text-primary font-bold text-xs animate-pulse">
                          ●
                        </div>
                        <div className="text-left">
                          <p className="text-xs uppercase font-bold text-primary tracking-wider">Verification</p>
                          <p className="text-[10px] text-on-surface-variant">In Progress</p>
                        </div>
                      </div>
                      <div className="w-px h-6 bg-outline-variant ml-4 opacity-40"></div>
                      <div className="flex items-center gap-3 opacity-40">
                        <div className="w-8 h-8 rounded-full border-2 border-outline-variant flex items-center justify-center text-outline text-xs">
                          ●
                        </div>
                        <div className="text-left">
                          <p className="text-xs uppercase font-bold text-outline tracking-wider">Payment</p>
                          <p className="text-[10px] text-on-surface-variant">Estimated: 12:00 PM</p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* AI Risk Analysis (Slide 3) */}
                  {onboardingSlides[onboardingSlide].interactiveMock && (
                    <div className="w-full max-w-sm glass-card border border-primary/10 rounded-2xl shadow-lg p-4 text-left">
                      <div className="flex items-center gap-2 mb-3 pb-2 border-b border-outline-variant/30">
                        <Sparkles size={16} className="text-secondary" />
                        <span className="text-xs font-bold uppercase tracking-wider text-primary">AI recommendation</span>
                      </div>
                      <h4 className="font-sora font-bold text-sm text-primary">Enhance Family Health</h4>
                      <p className="text-xs text-on-surface-variant mt-1 leading-relaxed">Based on your family size of 4, we recommend topping up your current cover by ₹10L for full peace of mind.</p>
                      <div className="mt-4 flex justify-end">
                        <span className="text-[10px] bg-secondary/15 text-secondary px-3 py-1 rounded-full font-bold uppercase">10% Savings</span>
                      </div>
                    </div>
                  )}

                  {/* Slide Content Typography */}
                  <div className="space-y-2.5 px-4">
                    <h3 className="font-sora font-bold text-2xl text-primary">{onboardingSlides[onboardingSlide].title}</h3>
                    <p className="text-sm text-on-surface-variant leading-relaxed max-w-sm mx-auto">{onboardingSlides[onboardingSlide].desc}</p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Bottom Controls */}
            <div className="flex flex-col items-center gap-6 pb-6">
              {/* Dots */}
              <div className="flex gap-2">
                {onboardingSlides.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setOnboardingSlide(i)}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                      onboardingSlide === i ? 'w-6 bg-primary' : 'w-2 bg-outline-variant'
                    }`}
                  ></button>
                ))}
              </div>

              {/* Action Button */}
              <div className="w-full">
                {onboardingSlide === onboardingSlides.length - 1 ? (
                  <button
                    onClick={() => setView('login')}
                    className="w-full py-4 bg-primary hover:opacity-95 text-white font-sora font-semibold text-sm rounded-xl shadow-lg transition-all active:scale-[0.98] cursor-pointer"
                  >
                    Get Started
                  </button>
                ) : (
                  <button
                    onClick={() => setOnboardingSlide(prev => prev + 1)}
                    className="w-full py-4 bg-primary hover:opacity-95 text-white font-sora font-semibold text-sm rounded-xl shadow-lg transition-all active:scale-[0.98] flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <span>Next</span>
                    <ArrowRight size={16} />
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        {/* 3. Login Screen */}
        {view === 'login' && (
          <div className="flex-1 bg-background text-on-background flex flex-col justify-center items-center p-6 relative h-screen">
            {/* Circular blobs decoration */}
            <div className="absolute top-10 right-10 w-44 h-44 bg-surface-container rounded-full blur-3xl opacity-60"></div>
            <div className="absolute bottom-10 left-10 w-48 h-48 bg-secondary-container/20 rounded-full blur-3xl opacity-40"></div>

            <div className="w-full max-w-md space-y-6 relative z-10">
              {/* Brand Anchor */}
              <div className="flex flex-col items-center text-center space-y-3">
                <div className="w-16 h-16 bg-primary-container rounded-2xl flex items-center justify-center shadow-lg animate-bounce">
                  <ShieldCheck size={36} className="text-white" />
                </div>
                <div>
                  <h2 className="font-sora font-bold text-2xl text-primary tracking-tight">IndusInd Insurance</h2>
                  <p className="text-sm text-on-surface-variant">Secure your future with confidence</p>
                </div>
              </div>

              {/* Login Card */}
              <div className="glass-card border border-outline-variant p-6 rounded-2xl shadow-xl space-y-6">
                <h3 className="font-sora font-bold text-lg text-primary">Welcome Back</h3>
                
                {!otpRequested ? (
                  /* Form: Phone Input */
                  <form onSubmit={handleRequestOtp} className="space-y-4">
                    <div className="space-y-1.5">
                      <label className="text-xs uppercase font-bold text-on-surface-variant tracking-wider">Mobile Number</label>
                      <div className="flex gap-2">
                        <select className="bg-surface-container-lowest border border-outline-variant rounded-xl px-3 py-3.5 text-sm outline-none">
                          <option>+91</option>
                          <option>+1</option>
                          <option>+44</option>
                        </select>
                        <input
                          type="tel"
                          maxLength={10}
                          value={phoneInput}
                          onChange={(e) => setPhoneInput(e.target.value.replace(/\D/g, ''))}
                          placeholder="Enter 10-digit number"
                          className="flex-1 bg-surface-container-lowest border border-outline-variant rounded-xl px-4 py-3.5 text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                          required
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-4 bg-primary text-white rounded-xl font-semibold text-sm hover:opacity-95 shadow-md active:scale-[0.98] transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <span>Get OTP</span>
                      <ArrowRight size={16} />
                    </button>
                  </form>
                ) : (
                  /* Form: OTP Input */
                  <form onSubmit={handleVerifyOtp} className="space-y-4 animate-fade-in">
                    <div className="space-y-1.5">
                      <div className="flex justify-between items-center">
                        <label className="text-xs uppercase font-bold text-on-surface-variant tracking-wider">Enter OTP Code (1234)</label>
                        <button 
                          type="button" 
                          onClick={() => setOtpRequested(false)}
                          className="text-[10px] font-bold text-primary underline uppercase tracking-wider"
                        >
                          Change Number
                        </button>
                      </div>
                      <input
                        type="text"
                        maxLength={4}
                        value={otpValue}
                        onChange={(e) => setOtpValue(e.target.value.replace(/\D/g, ''))}
                        placeholder="Enter 4-digit code"
                        className="w-full text-center tracking-widest font-sora font-semibold text-xl bg-surface-container-lowest border border-outline-variant rounded-xl px-4 py-3.5 outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                        required
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-4 bg-secondary text-white rounded-xl font-sora font-semibold text-sm hover:opacity-95 shadow-md active:scale-[0.98] transition-all cursor-pointer"
                    >
                      Verify & Log In
                    </button>
                  </form>
                )}

                <div className="flex items-center justify-between text-xs pt-1">
                  <a href="#" onClick={(e) => {e.preventDefault(); triggerToast("Enter your registered mobile number above.");}} className="text-primary font-medium hover:underline">Forgot Number?</a>
                  <a href="#" onClick={(e) => {e.preventDefault(); triggerToast("Sign up flow coming soon!");}} className="text-secondary font-bold hover:underline">New to IndusInd?</a>
                </div>

                {/* Divider */}
                <div className="relative flex items-center py-2">
                  <div className="flex-grow border-t border-outline-variant"></div>
                  <span className="flex-shrink mx-4 text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">OR SIGN IN WITH</span>
                  <div className="flex-grow border-t border-outline-variant"></div>
                </div>

                {/* Biometrics */}
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={handleBiometricLogin}
                    className="flex flex-col items-center justify-center p-3 bg-surface-container-low border border-outline-variant rounded-xl hover:bg-surface-container transition-colors active:scale-95 group cursor-pointer"
                  >
                    <ShieldAlert size={24} className="text-primary mb-1 group-hover:scale-110 transition-transform" />
                    <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">Fingerprint</span>
                  </button>
                  <button
                    onClick={handleBiometricLogin}
                    className="flex flex-col items-center justify-center p-3 bg-surface-container-low border border-outline-variant rounded-xl hover:bg-surface-container transition-colors active:scale-95 group cursor-pointer"
                  >
                    <UserCheck size={24} className="text-primary mb-1 group-hover:scale-110 transition-transform" />
                    <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">Face ID</span>
                  </button>
                </div>
              </div>

              {/* Footer Terms */}
              <div className="flex justify-center gap-4 text-xs text-on-surface-variant">
                <a href="#" onClick={(e) => {e.preventDefault(); triggerToast("Privacy policy doc coming soon.");}} className="hover:text-primary transition-colors">Privacy Policy</a>
                <span>•</span>
                <a href="#" onClick={(e) => {e.preventDefault(); triggerToast("Terms of service doc coming soon.");}} className="hover:text-primary transition-colors">Terms of Service</a>
                <span>•</span>
                <a href="#" onClick={(e) => {e.preventDefault(); triggerToast("Support email is sumitraruak@gmail.com.");}} className="hover:text-primary transition-colors">Help</a>
              </div>
            </div>
          </div>
        )}

        {/* 4. Dashboard View */}
        {view === 'dashboard' && (
          <div className="flex-1 max-w-5xl mx-auto w-full px-6 pt-24 pb-32 space-y-6">
            {/* Welcome / Summary Header */}
            <div className="animate-fade-in">
              <h2 className="font-sora font-bold text-2xl text-primary">Good morning, {user.name}</h2>
              <p className="text-sm text-on-surface-variant mt-1">Your protection summary is up to date.</p>
            </div>

            {/* Quick Actions Bento Items */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5">
              <button 
                onClick={() => setView('explore')}
                className="flex flex-col items-center justify-center p-5 bg-surface-container-lowest border border-outline-variant/35 rounded-2xl shadow-xs hover:shadow-md transition-all active:scale-95 group cursor-pointer"
              >
                <div className="w-12 h-12 rounded-full bg-primary-container text-white flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                  <Compass size={22} className="text-secondary-container" />
                </div>
                <span className="text-xs font-bold text-primary uppercase tracking-wider">Buy New</span>
              </button>

              <button 
                onClick={() => {
                  triggerToast('Opening Car Insurance quick renewal flow!');
                  setView('wallet');
                  setActiveWalletTab('active');
                }}
                className="flex flex-col items-center justify-center p-5 bg-surface-container-lowest border border-outline-variant/35 rounded-2xl shadow-xs hover:shadow-md transition-all active:scale-95 group cursor-pointer"
              >
                <div className="w-12 h-12 rounded-full bg-secondary-container text-secondary flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                  <RefreshCw size={22} className="text-on-secondary-container animate-spin-slow" />
                </div>
                <span className="text-xs font-bold text-primary uppercase tracking-wider">Renew</span>
              </button>

              <button 
                onClick={() => setClaimModalOpen(true)}
                className="flex flex-col items-center justify-center p-5 bg-surface-container-lowest border border-outline-variant/35 rounded-2xl shadow-xs hover:shadow-md transition-all active:scale-95 group cursor-pointer"
              >
                <div className="w-12 h-12 rounded-full bg-surface-container-high text-primary flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                  <FileText size={22} className="text-primary" />
                </div>
                <span className="text-xs font-bold text-primary uppercase tracking-wider">File Claim</span>
              </button>

              <button 
                onClick={() => {
                  setAiModalInitialQuery("How can I update my personal details?");
                  setAiModalOpen(true);
                }}
                className="flex flex-col items-center justify-center p-5 bg-surface-container-lowest border border-outline-variant/35 rounded-2xl shadow-xs hover:shadow-md transition-all active:scale-95 group cursor-pointer"
              >
                <div className="w-12 h-12 rounded-full bg-surface-container text-primary flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                  <MessageSquare size={22} className="text-primary" />
                </div>
                <span className="text-xs font-bold text-primary uppercase tracking-wider">AI Support</span>
              </button>
            </div>

            {/* Main Stats Bento Row */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              {/* Insurance Score Widget */}
              <div className="md:col-span-4 bg-surface-container-lowest p-6 rounded-2xl shadow-xs border border-outline-variant/30 flex flex-col items-center justify-center text-center">
                <h3 className="text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-4">Insurance Score</h3>
                <div className="relative w-32 h-32 flex items-center justify-center mb-4">
                  {/* Outer circle simulation */}
                  <div className="absolute inset-0 rounded-full border-4 border-surface-container"></div>
                  <div className="absolute inset-0 rounded-full border-4 border-primary border-t-transparent border-r-transparent animate-spin-slow"></div>
                  
                  <div className="text-center z-10">
                    <span className="font-sora font-bold text-3xl text-primary block leading-none">{user.insuranceScore}</span>
                    <span className="text-[10px] font-bold text-on-surface-variant block uppercase mt-1">/ 100</span>
                  </div>
                </div>
                <div className="px-3 py-1 bg-green-50 text-green-700 rounded-full text-[10px] font-bold uppercase mb-2">Excellent Coverage</div>
                <p className="text-xs text-on-surface-variant">You're better protected than {user.betterThanPercentage}% of users.</p>
                <div className="mt-5 w-full border-t border-outline-variant pt-4 space-y-2">
  <div className="flex justify-between text-xs">
    <span className="text-on-surface-variant">Active Policies</span>
    <span className="font-bold text-primary">2</span>
  </div>

  <div className="flex justify-between text-xs">
    <span className="text-on-surface-variant">Total Coverage</span>
    <span className="font-bold text-primary">₹15 Lakh</span>
  </div>

  <div className="flex justify-between text-xs">
    <span className="text-on-surface-variant">Renewal Due</span>
    <span className="font-bold text-red-600">14 Days</span>
  </div>
</div>
              </div>

              {/* Expiring Policies Highlight Card */}
              <div className="md:col-span-8 bg-surface-container-lowest rounded-2xl shadow-xs border border-outline-variant/30 overflow-hidden flex flex-col min-h-[320px]">
                <div className="relative h-44 overflow-hidden group">
                  <div 
                    className="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-105" 
                    style={{ backgroundImage: `url('https://lh3.usercontent.com/aida-public/AB6AXuDqcchvXmDY8qDPTxtQrH3nCxiLijenAqzPkwEHECCDQaH3J8lP1FPb9V2SByf0nklbuIE6iHuvcRgbQhD3AQTkWGYL4xp9SV0a7x1nFmRsZDgnmvEGlSswfuzrS4F4cAPo0XJIV_kbcWvVJyK-VCI0L1YPX4pCIYGcR1GIBe7Yqbk2Y0tTJPEmMri9T_kr89YW6fXFyiDlR3w5CMXI4e4KVjMJZQuKL7ao9UH30HZlz8UnK4MwDBiEcuucwFK9UQ1oLHg3xDI8vs25')` }}
                  ></div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 text-white">
                    <span className="px-2 py-0.5 bg-error text-white text-[9px] font-bold uppercase tracking-wider rounded-md">Expiring Soon</span>
                    <h4 className="font-sora font-semibold text-lg mt-1.5">Car Insurance Package</h4>
                    <p className="text-white/80 text-xs font-mono">Policy No: IND-CAR-2023-8842</p>
                  </div>
                </div>
                <div className="p-6 bg-surface-container-lowest">
                  <div className="grid grid-cols-2 gap-8 items-center">

  <div className="space-y-3">
    <div>
      <p className="text-xs text-on-surface-variant uppercase font-bold tracking-wider">
        Days to Expiration
      </p>

      <p className="font-sora font-bold text-2xl text-primary mt-1">
        14 Days Left
      </p>
    </div>

    <div className="text-sm space-y-2">
      <div className="flex justify-between items-center">
        <span>Policy Holder</span>
        <span className="font-semibold">Arjun</span>
      </div>

      <div className="flex justify-between items-center">
        <span>Insured Value</span>
        <span className="font-semibold">₹8,50,000</span>
      </div>

      <div className="flex justify-between items-center">
        <span>Premium</span>
        <span className="font-semibold">₹14,499/year</span>
      </div>

      <div className="flex justify-between items-center">
        <span>Status</span>
        <span className="text-green-600 font-bold">Active</span>
      </div>
    </div>

    <div>
      <div className="flex justify-between text-xs mb-1">
        <span>Policy Validity</span>
        <span>92%</span>
      </div>

      <div className="w-full h-2 bg-surface-container rounded-full">
        <div className="w-[92%] h-2 bg-green-500 rounded-full"></div>
      </div>
    </div>
  </div>

 <div className="flex justify-center items-center">
  <button
    onClick={() => {
      triggerToast("Car policy successfully renewed for next 1 year!");
      setPolicies(prev =>
        prev.map(p =>
          p.id === "swift-package"
            ? {
                ...p,
                status: "active",
                daysLeft: 365,
                validUntil: "Oct 24, 2027",
              }
            : p
        )
      );
    }}
    className="px-8 py-3 bg-secondary text-white font-bold rounded-xl shadow-lg hover:scale-105 hover:opacity-95 transition-all duration-300"
  >
    Renew Now
  </button>
</div>

</div>
              
                  
                </div>
              </div>
            </div>

            {/* Smart Suggestions & Wallet Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Smart AI recommendation panel */}
              <div className="bg-primary text-white p-6 rounded-2xl shadow-lg relative overflow-hidden flex flex-col justify-between min-h-[180px] group border border-white/5">
                <div className="absolute -right-6 -top-6 w-32 h-32 bg-white/10 rounded-full blur-2xl group-hover:scale-125 transition-transform duration-1000"></div>
                
                <div className="space-y-3 z-10">
                  <div className="flex items-center gap-1.5 text-secondary-container">
                    <Sparkles size={16} />
                    <span className="text-[10px] uppercase font-bold tracking-widest">AI Recommendation</span>
                  </div>
                  <h4 className="font-sora font-bold text-lg">Enhance Family Health</h4>
                  <p className="text-white/70 text-xs leading-relaxed max-w-sm">Based on your family size of 4, we recommend topping up your current cover by ₹10L for full peace of mind.</p>
                </div>

                <button 
                  onClick={() => {
                    const healthPrime = policies.find(p => p.id === 'health-prime');
                    if (healthPrime) {
                      setSelectedPolicyForDetails(healthPrime);
                      setView('details');
                    } else {
                      setView('explore');
                    }
                  }}
                  className="mt-4 flex items-center gap-1 text-secondary-container font-semibold text-xs tracking-wider uppercase hover:gap-2 transition-all cursor-pointer w-fit z-10"
                >
                  <span>View Offer</span>
                  <ArrowRight size={14} />
                </button>
              </div>

              {/* Fast Wallet Insight summary widget */}
              <div className="bg-surface-container p-6 rounded-2xl border border-outline-variant/30 flex items-center gap-5 justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-primary shadow-xs">
                    <Wallet size={22} className="text-primary" />
                  </div>
                  <div>
                    <h4 className="font-sora font-semibold text-sm text-primary">Secure Wallet</h4>
                    <p className="text-xs text-on-surface-variant font-medium mt-0.5">₹4,250 in Claim Credits available</p>
                  </div>
                </div>
                <button 
                  onClick={() => setView('wallet')}
                  className="p-1.5 hover:bg-white rounded-full transition-all text-on-surface-variant"
                >
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>

            {/* Upcoming Services Section */}
            <div className="space-y-4">
              <div className="flex justify-between items-end">
                <h3 className="font-sora font-bold text-lg text-primary">Upcoming Services</h3>
                <button 
                  onClick={() => triggerToast('No further schedules at this moment.')} 
                  className="text-xs font-bold text-primary underline decoration-secondary"
                >
                  View Schedule
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Service 1 */}
                <div className="p-4 bg-white border border-outline-variant/40 rounded-xl flex gap-3.5 items-start">
                  <div className="p-2 bg-secondary/10 rounded-lg text-secondary">
                    <Heart size={20} />
                  </div>
                  <div className="space-y-1">
                    <h5 className="font-semibold text-sm text-primary">Health Checkup</h5>
                    <p className="text-xs text-on-surface-variant">Complimentary for policy holders</p>
                    <button 
                      type="button"
                      onClick={() => triggerToast('Success! Health checkup booking request submitted.')}
                      className="text-[10px] font-bold text-primary uppercase border-b border-primary pt-2.5 cursor-pointer block hover:opacity-85"
                    >
                      Book Now
                    </button>
                  </div>
                </div>

                {/* Service 2 */}
                <div className="p-4 bg-white border border-outline-variant/40 rounded-xl flex gap-3.5 items-start opacity-70">
                  <div className="p-2 bg-primary-container/10 rounded-lg text-primary">
                    <Car size={20} />
                  </div>
                  <div className="space-y-1">
                    <h5 className="font-semibold text-sm text-primary">Roadside Assistance</h5>
                    <p className="text-xs text-on-surface-variant">Active 24/7 across India</p>
                    <button 
                      type="button"
                      onClick={() => triggerToast('Roadside support contact number: 1800-4492-AX')}
                      className="text-[10px] font-bold text-primary uppercase border-b border-primary pt-2.5 cursor-pointer block hover:opacity-85"
                    >
                      Details
                    </button>
                  </div>
                </div>

                {/* Service 3 */}
                <div className="p-4 bg-white border border-outline-variant/40 rounded-xl flex gap-3.5 items-start">
                  <div className="p-2 bg-secondary/10 rounded-lg text-secondary">
                    <HomeIcon size={20} />
                  </div>
                  <div className="space-y-1">
                    <h5 className="font-semibold text-sm text-primary">Home Shield Visit</h5>
                    <p className="text-xs text-on-surface-variant">Schedule annual inspection</p>
                    <button 
                      type="button"
                      onClick={() => triggerToast('Successfully scheduled annual home shield checkup!')}
                      className="text-[10px] font-bold text-primary uppercase border-b border-primary pt-2.5 cursor-pointer block hover:opacity-85"
                    >
                      Schedule
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 5. Policy Explore & Discovery View */}
        {view === 'explore' && (
          <div className="flex-1 max-w-5xl mx-auto w-full px-6 pt-24 pb-32 space-y-6">
            {/* Search & Filter Bar */}
            <div className="space-y-4">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-outline" size={18} />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search insurance products..."
                  className="w-full pl-12 pr-12 py-3.5 bg-surface-container-lowest border border-outline-variant rounded-xl focus:ring-1 focus:ring-primary focus:border-primary outline-none transition-all text-sm shadow-xs"
                />
                <button 
                  onClick={() => triggerToast('Filter triggers applied')}
                  className="absolute right-4 top-1/2 -translate-y-1/2 p-1.5 hover:bg-surface-container-low rounded-lg text-primary cursor-pointer"
                >
                  <Filter size={18} />
                </button>
              </div>

              {/* Policy Category Tabs */}
              <div className="flex gap-2 overflow-x-auto pb-2 scroll-hide">
                {[
                  { id: 'health', label: 'Health', icon: Heart },
                  { id: 'motor', label: 'Motor', icon: Car },
                  { id: 'life', label: 'Life', icon: Award },
                  { id: 'travel', label: 'Travel', icon: Plane },
                  { id: 'home', label: 'Home', icon: HomeIcon }
                ].map(cat => {
                  const Icon = cat.icon;
                  const isSelected = selectedCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      onClick={() => setSelectedCategory(cat.id as any)}
                      className={`flex items-center gap-2 px-4 py-2.5 rounded-full font-semibold text-xs uppercase tracking-wider transition-all cursor-pointer shrink-0 ${
                        isSelected 
                          ? 'bg-primary text-white shadow-md' 
                          : 'bg-surface-container-lowest text-on-surface-variant border border-outline-variant/60 hover:bg-surface-container-low'
                      }`}
                    >
                      <Icon size={14} />
                      <span>{cat.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Recommended Products Showcase List */}
            <div className="space-y-4">
              <div className="flex justify-between items-end">
                <div>
                  <h3 className="font-sora font-bold text-lg text-primary">Recommended for You</h3>
                  <p className="text-xs text-on-surface-variant">Personalized plans based on your profile</p>
                </div>
                <button 
                  onClick={() => triggerToast('Showing all options...')}
                  className="text-xs font-bold text-primary underline decoration-secondary"
                >
                  View All
                </button>
              </div>

              {/* Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {policies
                  .filter(p => p.status === 'none') // Show purchasable plans
                  .filter(p => p.category === selectedCategory) // Filter by category
                  .filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase())) // Search filter
                  .map((p) => {
                    const isChecked = selectedComparePlans.includes(p.id);
                    return (
                      <div 
                        key={p.id}
                        className="bg-surface-container-lowest rounded-2xl border border-outline-variant/30 overflow-hidden shadow-xs hover:shadow-md transition-all group flex flex-col h-full"
                      >
                        {/* Policy Banner image */}
                        <div className="relative h-36 overflow-hidden">
                          <img src={p.image} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt="" />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                          {p.isPopular && (
                            <span className="absolute top-3 left-3 px-2.5 py-1 bg-white/90 backdrop-blur rounded-full text-[9px] font-bold uppercase tracking-wider text-primary">Popular Choice</span>
                          )}
                          {p.isBestValue && (
                            <span className="absolute top-3 left-3 px-2.5 py-1 bg-secondary text-white rounded-full text-[9px] font-bold uppercase tracking-wider">Best Value</span>
                          )}
                        </div>

                        {/* Card Contents */}
                        <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                          <div className="space-y-2">
                            <div className="flex justify-between items-start">
                              <h4 className="font-sora font-bold text-base text-primary leading-tight">{p.name}</h4>
                              
                              {/* Compare Checkbox */}
                              <label className="flex items-center gap-1.5 cursor-pointer text-xs font-semibold text-on-surface-variant select-none">
                                <span>Compare</span>
                                <input
                                  type="checkbox"
                                  checked={isChecked}
                                  onChange={() => handleToggleCompare(p.id)}
                                  className="w-4 h-4 rounded text-primary focus:ring-primary border-outline-variant"
                                />
                              </label>
                            </div>
                            <p className="text-xs text-on-surface-variant leading-relaxed line-clamp-2">{p.description}</p>
                          </div>

                          {/* Highlights grid */}
                          <div className="grid grid-cols-2 gap-3.5">
                            <div className="bg-surface-container-low p-2.5 rounded-xl border border-outline-variant/15 text-center">
                              <span className="text-[9px] font-bold uppercase tracking-wider text-on-surface-variant block">Key Benefit</span>
                              <span className="font-sora font-bold text-sm text-primary block mt-0.5">{p.keyBenefit}</span>
                            </div>
                            <div className="bg-surface-container-low p-2.5 rounded-xl border border-outline-variant/15 text-center">
                              <span className="text-[9px] font-bold uppercase tracking-wider text-on-surface-variant block">Monthly Premium</span>
                              <span className="font-sora font-bold text-sm text-secondary block mt-0.5">₹{p.monthlyPremium}/mo</span>
                            </div>
                          </div>

                          {/* Actions */}
                          <div className="flex gap-2 pt-1.5">
                            <button
                              onClick={() => {
                                setSelectedPolicyForDetails(p);
                                setView('details');
                              }}
                              className="flex-1 py-3 bg-surface-container border border-outline-variant/40 hover:bg-surface-container-highest text-primary font-bold text-xs uppercase tracking-wider rounded-xl transition-all cursor-pointer text-center"
                            >
                              Details
                            </button>
                            <button
                              onClick={() => handleLaunchPersonalize(p)}
                              className="flex-grow-[2] py-3 bg-primary text-white font-bold text-xs uppercase tracking-wider rounded-xl hover:opacity-95 active:scale-95 transition-all shadow-md cursor-pointer"
                            >
                              Buy Now
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
              </div>
            </div>

            {/* Special Offers Section */}
            <div className="space-y-4">
              <h3 className="font-sora font-bold text-lg text-primary">Special Offers</h3>
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                {/* Offer 1 */}
                <div className="md:col-span-8 bg-primary-container rounded-2xl p-6 relative overflow-hidden text-white min-h-[160px] flex flex-col justify-center border border-white/5 shadow-md">
                  <div className="absolute right-0 bottom-0 top-0 w-1/3 opacity-20 pointer-events-none flex items-center justify-center">
                    <ShieldCheck size={180} className="text-white" />
                  </div>
                  <div className="relative z-10 space-y-2 max-w-md">
                    <span className="bg-secondary px-2.5 py-0.5 rounded-md text-[9px] font-bold uppercase tracking-wider inline-block">Limited Time</span>
                    <h4 className="font-sora font-bold text-lg leading-tight">Get 15% off Life Cover</h4>
                    <p className="text-white/80 text-xs leading-relaxed">Secure your family's future with our highest-rated term life policy. Offer ends this weekend.</p>
                  </div>
                </div>

                {/* Offer 2 */}
                <div className="md:col-span-4 bg-surface-container-high rounded-2xl p-6 border border-outline-variant/35 flex flex-col justify-center text-center space-y-2 shadow-xs">
                  <Award size={36} className="text-secondary mx-auto shrink-0" />
                  <h4 className="font-sora font-semibold text-sm text-primary leading-tight">Refer & Earn</h4>
                  <p className="text-xs text-on-surface-variant leading-relaxed">Get ₹500 in your wallet for every successful referral.</p>
                </div>
              </div>
            </div>

            {/* Compare Floating FAB */}
            {selectedComparePlans.length > 0 && (
              <div className="fixed bottom-24 right-6 z-40">
                <button
                  onClick={handleLaunchCompare}
                  className="bg-secondary text-white font-sora font-semibold text-xs uppercase tracking-wider px-6 py-4 rounded-full shadow-2xl flex items-center gap-2 hover:scale-105 transition-all cursor-pointer"
                >
                  <ArrowLeftRight size={16} />
                  <span>Compare ({selectedComparePlans.length})</span>
                </button>
              </div>
            )}
          </div>
        )}

        {/* 6. Compare Plans side-by-side view */}
        {view === 'compare' && (
          <div className="flex-1 max-w-5xl mx-auto w-full px-6 pt-24 pb-32 space-y-6">
            {/* Navigation Header */}
            <div className="flex items-center gap-3">
              <button 
                onClick={() => setView('explore')}
                className="p-2 hover:bg-surface-container-low rounded-xl text-primary cursor-pointer"
              >
                <ArrowLeft size={20} />
              </button>
              <h2 className="font-sora font-bold text-xl text-primary">Compare Plans (2)</h2>
            </div>

            {/* Comparison Grid and Table */}
            <div className="bg-surface-container-lowest rounded-2xl shadow-md border border-outline-variant/30 overflow-hidden">
              {/* Sticky Header block */}
              <div className="grid grid-cols-3 border-b border-outline-variant bg-surface-container-low/30">
                <div className="p-4 flex items-end">
                  <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">Key Features</span>
                </div>
                <div className="p-4 text-center border-l border-outline-variant">
                  <span className="px-2.5 py-0.5 bg-primary-container text-white text-[8px] font-bold uppercase rounded-md">Most Popular</span>
                  <h4 className="font-sora font-bold text-sm text-primary block mt-1.5 leading-tight">Indus Health Prime</h4>
                  <p className="text-[10px] text-on-surface-variant">Comprehensive</p>
                </div>
                <div className="p-4 text-center border-l border-outline-variant">
                  <div className="h-4"></div>
                  <h4 className="font-sora font-bold text-sm text-on-surface block mt-1.5 leading-tight">Indus Health Lite</h4>
                  <p className="text-[10px] text-on-surface-variant">Essential</p>
                </div>
              </div>

              {/* Rows */}
              {/* 1. Annual Premium */}
              <div className="grid grid-cols-3 border-b border-outline-variant hover:bg-surface-container-low/20 transition-colors">
                <div className="p-4 flex flex-col justify-center">
                  <span className="text-xs font-bold text-primary">Annual Premium</span>
                  <span className="text-[9px] text-on-surface-variant">Starting prices incl. tax</span>
                </div>
                <div className="p-4 text-center border-l border-outline-variant flex flex-col justify-center">
                  <span className="font-sora font-bold text-lg text-primary">₹14,499</span>
                  <span className="text-[9px] text-on-surface-variant">per year</span>
                </div>
                <div className="p-4 text-center border-l border-outline-variant flex flex-col justify-center">
                  <span className="font-sora font-bold text-lg text-on-surface">₹8,250</span>
                  <span className="text-[9px] text-on-surface-variant">per year</span>
                </div>
              </div>

              {/* 2. Cashless Network */}
              <div className="grid grid-cols-3 border-b border-outline-variant hover:bg-surface-container-low/20 transition-colors">
                <div className="p-4 flex flex-col justify-center">
                  <span className="text-xs font-bold text-primary">Cashless Networks</span>
                  <span className="text-[9px] text-on-surface-variant">Across Indian cities</span>
                </div>
                <div className="p-4 text-center border-l border-outline-variant flex flex-col items-center justify-center gap-1">
                  <CheckCircle size={18} className="text-primary" />
                  <span className="text-[10px] font-bold text-primary">12,000+ Hospitals</span>
                </div>
                <div className="p-4 text-center border-l border-outline-variant flex flex-col items-center justify-center gap-1">
                  <CheckCircle size={18} className="text-on-surface-variant" />
                  <span className="text-[10px] font-bold text-on-surface-variant">8,500+ Hospitals</span>
                </div>
              </div>

              {/* 3. Maternity Cover */}
              <div className="grid grid-cols-3 border-b border-outline-variant hover:bg-surface-container-low/20 transition-colors">
                <div className="p-4 flex flex-col justify-center">
                  <span className="text-xs font-bold text-primary">Maternity Cover</span>
                  <span className="text-[9px] text-on-surface-variant">Cover for mom & child</span>
                </div>
                <div className="p-4 text-center border-l border-outline-variant flex flex-col justify-center">
                  <span className="text-xs font-bold text-on-surface">Up to ₹50,000</span>
                </div>
                <div className="p-4 text-center border-l border-outline-variant flex flex-col items-center justify-center text-error">
                  <X size={18} />
                  <span className="text-[10px] font-bold uppercase tracking-wider">Not Included</span>
                </div>
              </div>

              {/* 4. Waiting Period */}
              <div className="grid grid-cols-3 border-b border-outline-variant hover:bg-surface-container-low/20 transition-colors">
                <div className="p-4 flex flex-col justify-center">
                  <span className="text-xs font-bold text-primary">Waiting Period</span>
                  <span className="text-[9px] text-on-surface-variant">For pre-existing diseases</span>
                </div>
                <div className="p-4 text-center border-l border-outline-variant flex flex-col justify-center">
                  <span className="text-xs font-bold text-on-surface">2 Years</span>
                </div>
                <div className="p-4 text-center border-l border-outline-variant flex flex-col justify-center">
                  <span className="text-xs font-semibold text-on-surface-variant">4 Years</span>
                </div>
              </div>
              {/* 5. Room Rent */}
<div className="grid grid-cols-3 border-b border-outline-variant hover:bg-surface-container-low/20 transition-colors">
  <div className="p-4 flex flex-col justify-center">
    <span className="text-xs font-bold text-primary">Room Rent</span>
    <span className="text-[9px] text-on-surface-variant">
      Maximum room eligibility
    </span>
  </div>

  <div className="p-4 text-center border-l border-outline-variant">
    <span className="text-xs font-bold">
      No Limit
    </span>
  </div>

  <div className="p-4 text-center border-l border-outline-variant">
    <span className="text-xs">
      ₹5,000 / day
    </span>
  </div>
</div>
{/* 6. ICU Cover */}
<div className="grid grid-cols-3 border-b border-outline-variant hover:bg-surface-container-low/20 transition-colors">
  <div className="p-4">
    <span className="text-xs font-bold text-primary">ICU Cover</span>
  </div>

  <div className="p-4 text-center border-l border-outline-variant">
    <CheckCircle size={18} className="mx-auto text-primary" />
    <span className="text-[10px]">Included</span>
  </div>

  <div className="p-4 text-center border-l border-outline-variant">
    <CheckCircle size={18} className="mx-auto text-primary" />
    <span className="text-[10px]">Included</span>
  </div>
</div>


              {/* Additional Exclusives Bento Sub-section */}
              <div className="p-5 bg-surface-container-low/20 space-y-4">
                <h4 className="text-[10px] uppercase font-bold tracking-widest text-primary">Premium Exclusives</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 bg-white border border-outline-variant rounded-xl flex gap-3 shadow-xs">
                    <div className="p-2.5 bg-secondary-container/25 text-secondary rounded-lg shrink-0 h-fit">
                      <Sparkles size={18} />
                    </div>
                    <div className="space-y-1">
                      <h5 className="font-semibold text-xs text-primary uppercase tracking-wider">OPD Consultations</h5>
                      <p className="text-[10px] text-on-surface-variant leading-relaxed">Unlimited online doctor consultations with top specialists across India, exclusive to Prime members.</p>
                    </div>
                  </div>

                  <div className="p-4 bg-white border border-outline-variant rounded-xl flex gap-3 shadow-xs">
                    <div className="p-2.5 bg-primary-container/10 text-primary rounded-lg shrink-0 h-fit">
                      <ShieldCheck size={18} />
                    </div>
                    <div className="space-y-1">
                      <h5 className="font-semibold text-xs text-primary uppercase tracking-wider">Restoration Benefit</h5>
                      <p className="text-[10px] text-on-surface-variant leading-relaxed">100% restoration of the sum insured once a year for different illnesses if your balance hits zero.</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action purchase Row */}
              <div className="grid grid-cols-3 border-t border-outline-variant">
                <div className="p-4"></div>
                <div className="p-4 text-center border-l border-outline-variant">
                  <button 
                    onClick={() => {
                      const prime = policies.find(p => p.id === 'health-prime');
                      if (prime) handleLaunchPersonalize(prime);
                    }}
                    className="w-full py-3 bg-primary text-white rounded-xl text-xs font-bold uppercase tracking-wider hover:opacity-95 cursor-pointer shadow-md active:scale-95 transition-all"
                  >
                    Buy Prime
                  </button>
                  <p onClick={() => triggerToast('Terms of Prime plan downloaded!')} className="text-[10px] text-on-surface-variant font-medium underline mt-2.5 cursor-pointer">View T&C</p>
                </div>
                <div className="p-4 text-center border-l border-outline-variant">
                  <button 
                    onClick={() => {
                      const lite = policies.find(p => p.id === 'health-lite');
                      if (lite) handleLaunchPersonalize(lite);
                    }}
                    className="w-full py-3 bg-white border border-primary text-primary rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-surface-container-low cursor-pointer shadow-xs active:scale-95 transition-all"
                  >
                    Buy Lite
                  </button>
                  <p onClick={() => triggerToast('Terms of Lite plan downloaded!')} className="text-[10px] text-on-surface-variant font-medium underline mt-2.5 cursor-pointer">View T&C</p>
                </div>
              </div>
            </div>

            {/* Help Expert Banner */}
            <div className="bg-primary-container text-white p-6 rounded-2xl shadow-lg flex flex-col md:flex-row justify-between items-center gap-6 relative overflow-hidden">
              <div className="space-y-2 z-10 text-center md:text-left">
                <h3 className="font-sora font-bold text-lg">Confused between plans?</h3>
                <p className="text-xs text-white/80 max-w-sm">Our insurance experts can help you choose the best plan based on your family needs and medical history.</p>
              </div>
              <button 
                onClick={() => {
                  setAiModalInitialQuery("I am confused between Health Prime and Health Lite plans. Can you compare them for my family of 3?");
                  setAiModalOpen(true);
                }}
                className="px-6 py-3 bg-secondary text-white font-sora font-semibold text-xs uppercase tracking-wider rounded-full hover:opacity-95 active:scale-95 transition-all flex items-center gap-1.5 cursor-pointer shadow-md z-10"
              >
                <Phone size={14} />
                <span>Talk to Expert</span>
              </button>
            </div>
          </div>
        )}

        {/* 7. Policy Details View (Indus Health Prime) */}
        {selectedPolicyForDetails && view === 'details' && (
          <div className="flex-1 max-w-5xl mx-auto w-full px-6 pt-24 pb-32 space-y-6">
            {/* Header back navigation */}
            <div className="flex items-center gap-3">
              <button 
                onClick={() => setView('explore')}
                className="p-2 hover:bg-surface-container-low rounded-xl text-primary cursor-pointer"
              >
                <ArrowLeft size={20} />
              </button>
              <h2 className="font-sora font-bold text-xl text-primary">{selectedPolicyForDetails.name}</h2>
            </div>

            {/* Hero Card details */}
            <div className="bg-surface-container-lowest p-6 rounded-2xl shadow-sm border border-outline-variant/30 space-y-5">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-sora font-bold text-lg text-primary">{selectedPolicyForDetails.name}</h3>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="flex items-center text-secondary font-bold text-xs">
                      ★ {selectedPolicyForDetails.rating || '4.8'}
                    </span>
                    <span className="text-[11px] text-on-surface-variant font-medium">({selectedPolicyForDetails.reviewsCount?.toLocaleString() || '12,000'} Reviews)</span>
                  </div>
                </div>
                <div className="bg-surface-container px-3 py-1 rounded-full text-[10px] font-bold text-primary flex items-center gap-1 uppercase tracking-wider shrink-0">
                  <ShieldCheck size={14} className="text-primary" />
                  <span>Top Rated</span>
                </div>
              </div>

              {/* Grid of core metrics */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div className="bg-surface-container-low p-4 rounded-xl border border-outline-variant/15 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0 shadow-xs">
                    <ShieldCheck size={22} />
                  </div>
                  <div>
                    <span className="text-[9px] font-bold text-on-surface-variant uppercase tracking-wider block">Sum Insured</span>
                    <span className="font-sora font-bold text-base text-primary block mt-0.5">{selectedPolicyForDetails.keyBenefit}</span>
                  </div>
                </div>

                <div className="bg-surface-container-low p-4 rounded-xl border border-outline-variant/15 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0 shadow-xs">
                    <Clock size={22} />
                  </div>
                  <div>
                    <span className="text-[9px] font-bold text-on-surface-variant uppercase tracking-wider block">Cashless Network</span>
                    <span className="font-sora font-bold text-base text-primary block mt-0.5">{selectedPolicyForDetails.hospitals}</span>
                  </div>
                </div>

                <div className="bg-surface-container-low p-4 rounded-xl border border-outline-variant/15 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0 shadow-xs">
                    <Award size={22} />
                  </div>
                  <div>
                    <span className="text-[9px] font-bold text-on-surface-variant uppercase tracking-wider block">Room Rent limit</span>
                    <span className="font-sora font-bold text-base text-primary block mt-0.5">{selectedPolicyForDetails.roomRent}</span>
                  </div>
                </div>
              </div>

              {/* Premium banner box */}
              <div className="bg-primary text-white p-5 rounded-xl flex flex-col md:flex-row justify-between items-center gap-4 shadow-lg">
                <div className="text-center md:text-left space-y-0.5">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-primary-fixed-dim">Starting Premium</span>
                  <div className="flex items-baseline justify-center md:justify-start gap-1">
                    <span className="font-sora font-bold text-3xl text-secondary-container">₹{selectedPolicyForDetails.monthlyPremium}</span>
                    <span className="text-xs text-white/80">/ month</span>
                  </div>
                </div>
                <button
                  onClick={() => handleLaunchPersonalize(selectedPolicyForDetails)}
                  className="w-full md:w-auto px-10 py-3.5 bg-secondary text-white font-sora font-semibold text-xs uppercase tracking-widest rounded-xl hover:opacity-95 active:scale-95 transition-all shadow-md cursor-pointer text-center"
                >
                  Personalize Plan
                </button>
              </div>
            </div>

            {/* Download brochure */}
            <div className="flex justify-center">
              <button 
                onClick={() => triggerToast('Brochure and coverage terms downloaded!')}
                className="flex items-center gap-1.5 text-primary text-xs font-bold hover:underline"
              >
                <FileText size={16} />
                <span>Download Brochure (PDF)</span>
              </button>
            </div>

            {/* Collapsible details accordions */}
            <div className="space-y-3">
              {[
                {
                  id: 'covered',
                  title: "What's Covered",
                  icon: CheckCircle,
                  color: 'text-green-600',
                  content: [
                    'In-patient hospitalization expenses for major illness, surgery, or injury.',
                    'Pre-hospitalization checkup costs (up to 60 days) and Post-hospitalization therapies (up to 90 days).',
                    'Day care procedures (all 586 medical daycare operations fully covered without overnight stay).'
                  ]
                },
                {
                  id: 'not-covered',
                  title: "What's Not Covered",
                  icon: ShieldAlert,
                  color: 'text-error',
                  content: [
                    'Self-inflicted injuries or alternative experimental treatments.',
                    'Cosmetic surgery or cosmetic dental corrections unless necessitated directly by severe accident trauma.',
                    'Hospitalization expenses directly arising from war, civilian unrest, or nuclear/radiation accidents.'
                  ]
                },
                {
                  id: 'reviews',
                  title: "Customer Reviews",
                  icon: ThumbsUp,
                  color: 'text-primary',
                  reviews: [
                    { name: 'Rahul Sharma', rating: '5.0 ★', text: 'Great cashless experience at Nanavati Hospital. The claim process was entirely digital and hassle-free.' },
                    { name: 'Ananya Verma', rating: '4.0 ★', text: 'Highly responsive customer support. The mobile app makes tracking premium tax invoice documents very easy.' }
                  ]
                },
                {
                  id: 'faq',
                  title: "Frequently Asked Questions",
                  icon: HelpCircle,
                  color: 'text-primary',
                  faqs: [
                    { q: 'Is there a waiting period for pre-existing diseases?', a: 'Yes, there is a 3-year waiting period for pre-existing medical conditions under this plan.' },
                    { q: 'Can I pay premiums quarterly or semi-annually?', a: 'Absolutely, we offer monthly, quarterly, semi-annual, and annualized payment choices.' }
                  ]
                }
              ].map(sec => {
                const Icon = sec.icon;
                const isActive = activeAccordion === sec.id;
                return (
                  <div key={sec.id} className="bg-surface-container-lowest rounded-xl border border-outline-variant/30 overflow-hidden shadow-xs">
                    <div 
                      onClick={() => toggleAccordion(sec.id)}
                      className="p-4 flex justify-between items-center cursor-pointer select-none hover:bg-surface-container-low/20"
                    >
                      <div className="flex items-center gap-3">
                        <Icon size={18} className={sec.color} />
                        <h4 className="font-sora font-semibold text-sm text-primary">{sec.title}</h4>
                      </div>
                      <ChevronDown size={18} className={`text-on-surface-variant transition-transform duration-200 ${isActive ? 'rotate-180' : ''}`} />
                    </div>

                    <AnimatePresence>
                      {isActive && (
                        <motion.div
                          initial={{ height: 0 }}
                          animate={{ height: 'auto' }}
                          exit={{ height: 0 }}
                          className="overflow-hidden border-t border-outline-variant/10 bg-background/30"
                        >
                          <div className="p-4 text-xs text-on-surface-variant space-y-3 leading-relaxed">
                            {sec.content && (
                              <ul className="space-y-2 list-disc pl-4">
                                {sec.content.map((item, idx) => <li key={idx}>{item}</li>)}
                              </ul>
                            )}
                            {sec.reviews && (
                              <div className="space-y-3">
                                {sec.reviews.map((rev, idx) => (
                                  <div key={idx} className="space-y-1 pb-2 border-b border-outline-variant/10 last:border-0 last:pb-0">
                                    <div className="flex justify-between items-center">
                                      <span className="font-semibold text-primary">{rev.name}</span>
                                      <span className="text-secondary font-bold text-[10px]">{rev.rating}</span>
                                    </div>
                                    <p className="italic font-medium">"{rev.text}"</p>
                                  </div>
                                ))}
                              </div>
                            )}
                            {sec.faqs && (
                              <div className="space-y-3">
                                {sec.faqs.map((faq, idx) => (
                                  <div key={idx} className="space-y-1">
                                    <p className="font-semibold text-primary">Q: {faq.q}</p>
                                    <p className="font-medium text-on-surface-variant">A: {faq.a}</p>
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

            {/* Trusted Image Anchor */}
            <div className="relative h-64 rounded-2xl overflow-hidden shadow-lg border border-outline-variant/30 group">
              <div className="absolute inset-0 bg-primary/20 z-10 group-hover:bg-primary/10 transition-colors"></div>
              <img 
                src="https://lh3.usercontent.com/aida-public/AB6AXuChCuKHg09x-dB5QVm2EWR9yI_vrl8N_jrYKQ5qaBLWFAXTGebG1ASJ2pYsJ2W6JmpTQ-wyGJQBuD8jZBG2zOGebl-zaBjDCTrXsHh6sMY2lAMdEtysgIWZ5kkDleNj7KwjG69wFwN3u02CReqdTZpJcdpNZ1oJg6sa6ZGynS9Q3uB4GUCJ-aXgnjyy9Q9DISs4eVCv--lLuVi_tsww-62UYXyrQLcGlUjefXJp5NIUyuqXMD2rTFWJV3SLFtlcxzDaJlTDSlizidUT" 
                className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-[1500ms]"
                alt="Hospital corridor" 
              />
              <div className="absolute bottom-0 left-0 p-6 z-20 text-white w-full bg-gradient-to-t from-black/80 to-transparent">
                <h4 className="font-sora font-semibold text-base">Trusted by 2M+ Indian Families</h4>
                <p className="text-[11px] opacity-80 mt-1">Providing total security for a lifetime of health and absolute wellness.</p>
              </div>
            </div>
          </div>
        )}

        {/* 8. Policy Wallet Screen */}
        {view === 'wallet' && (
          <div className="flex-1 max-w-5xl mx-auto w-full px-6 pt-24 pb-32 space-y-6 animate-fade-in">
            {/* Header info */}
            <div>
              <h2 className="font-sora font-bold text-2xl text-primary">Policy Wallet</h2>
              <p className="text-xs text-on-surface-variant mt-1">Manage and renew your protection plans in one place.</p>
            </div>

            {/* Segmented Control tab switcher */}
            <div className="flex bg-surface-container-low p-1 rounded-xl max-w-md border border-outline-variant/30">
              {[
                { id: 'active', label: 'Active (2)' },
                { id: 'expired', label: 'Expired (1)' },
                { id: 'family', label: 'Family (3)' }
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveWalletTab(tab.id as any)}
                  className={`flex-1 py-2.5 rounded-lg font-bold text-xs uppercase tracking-wider transition-all cursor-pointer ${
                    activeWalletTab === tab.id
                      ? 'bg-white text-primary shadow-sm font-extrabold'
                      : 'text-on-surface-variant hover:text-primary'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Policies Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {activeWalletTab === 'active' && (
                <>
                  {policies
                    .filter(p => p.status === 'active' || p.status === 'expiring')
                    .map(p => {
                      const isExpiring = p.status === 'expiring';
                      return (
                        <div 
                          key={p.id}
                          className={`rounded-2xl p-6 text-white shadow-xl relative overflow-hidden group hover:-translate-y-1 transition-all duration-300 ${
                            p.category === 'motor' ? 'premium-gradient-car' : 'premium-gradient-health'
                          }`}
                        >
                          <div className="absolute top-0 right-0 p-8 opacity-10 scale-150 group-hover:scale-[1.7] transition-transform duration-500">
                            {p.category === 'motor' ? <Car size={100} /> : <Heart size={100} />}
                          </div>

                          <div className="relative z-10 space-y-6">
                            <div className="flex justify-between items-start">
                              <div>
                                <span className="bg-white/20 text-[9px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full mb-2 inline-block">
                                  {p.type}
                                </span>
                                <h3 className="font-sora font-bold text-lg leading-tight">{p.name}</h3>
                              </div>

                              {isExpiring ? (
                                <div className="bg-orange-500/20 text-orange-300 text-[10px] font-bold px-3 py-1 rounded-full border border-orange-500/30 flex items-center gap-1">
                                  <span className="w-1.5 h-1.5 rounded-full bg-orange-400 animate-pulse"></span>
                                  <span>Expiring Soon</span>
                                </div>
                              ) : (
                                <div className="bg-green-500/20 text-green-300 text-[10px] font-bold px-3 py-1 rounded-full border border-green-500/30 flex items-center gap-1">
                                  <span className="w-1.5 h-1.5 rounded-full bg-green-400"></span>
                                  <span>Active</span>
                                </div>
                              )}
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                              <div>
                                <span className="text-white/60 text-[9px] font-bold uppercase tracking-widest block mb-0.5">Policy ID</span>
                                <span className="font-mono text-xs font-semibold">{p.policyNo}</span>
                              </div>
                              <div>
                                <span className="text-white/60 text-[9px] font-bold uppercase tracking-widest block mb-0.5">
                                  {isExpiring ? 'Days Left' : 'Valid Until'}
                                </span>
                                <span className={`text-xs font-semibold ${isExpiring ? 'text-orange-300 font-bold' : ''}`}>
                                  {isExpiring ? `${p.daysLeft} Days` : p.validUntil}
                                </span>
                              </div>
                            </div>

                            {/* Buttons inside */}
                            <div className="flex flex-col gap-2">
                              {isExpiring && (
                                <button
                                  onClick={() => {
                                    triggerToast(`Success! Your policy ${p.policyNo} is renewed.`);
                                    setPolicies(prev => prev.map(pItem => pItem.id === p.id ? { ...pItem, status: 'active', daysLeft: 365, validUntil: 'Jul 27, 2027' } : pItem));
                                  }}
                                  className="w-full py-2.5 bg-secondary text-white font-bold text-xs uppercase tracking-wider rounded-lg hover:opacity-95 shadow-md flex items-center justify-center gap-1.5 cursor-pointer"
                                >
                                  <RefreshCw size={14} className="animate-spin-slow" />
                                  <span>Renew Now</span>
                                </button>
                              )}
                              <div className="flex gap-2">
                                <button 
                                  onClick={() => triggerToast(`Policy ${p.policyNo} PDF copy generated for download.`)}
                                  className="flex-1 py-2 bg-white/10 hover:bg-white/20 text-xs font-semibold rounded-lg flex items-center justify-center gap-1.5 border border-white/10 transition-colors"
                                >
                                  <FileText size={14} />
                                  <span>PDF Copy</span>
                                </button>
                                <button 
                                  onClick={() => triggerToast(`Share link generated for ${p.policyNo}!`)}
                                  className="flex-1 py-2 bg-white/10 hover:bg-white/20 text-xs font-semibold rounded-lg flex items-center justify-center gap-1.5 border border-white/10 transition-colors"
                                >
                                  <span>Share Link</span>
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}

                  {/* Empty dashed placeholder */}
                  <div 
                    onClick={() => setView('explore')}
                    className="border-2 border-dashed border-outline-variant/65 rounded-2xl p-6 flex flex-col items-center justify-center text-center opacity-65 hover:opacity-100 transition-opacity cursor-pointer group"
                  >
                    <div className="w-14 h-14 rounded-full bg-surface-container flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
                      <PlusCircle size={24} className="text-primary" />
                    </div>
                    <h4 className="font-sora font-semibold text-sm text-primary">Add New Policy</h4>
                    <p className="text-xs text-on-surface-variant max-w-[200px] mt-1">Link an existing policy or buy a new protection plan.</p>
                  </div>
                </>
              )}

              {/* Expired and family tabs show beautiful empty placeholders */}
              {(activeWalletTab === 'expired' || activeWalletTab === 'family') && (
                <div className="col-span-full border border-outline-variant/35 rounded-2xl p-8 bg-surface-container-lowest text-center space-y-4">
                  <div className="w-16 h-16 bg-surface-container-low text-on-surface-variant rounded-full flex items-center justify-center mx-auto">
                    <ShieldAlert size={28} />
                  </div>
                  <div>
                    <h4 className="font-sora font-bold text-sm text-primary">No policies to display</h4>
                    <p className="text-xs text-on-surface-variant mt-1">There are currently no {activeWalletTab} policies linked. Click below to linked or purchase.</p>
                  </div>
                  <button 
                    onClick={() => setView('explore')}
                    className="px-6 py-2.5 bg-primary text-white font-semibold text-xs uppercase tracking-wider rounded-xl cursor-pointer"
                  >
                    Explore Policy Directory
                  </button>
                </div>
              )}
            </div>

            {/* Wallet insights numeric grid */}
            <div className="space-y-4">
              <h3 className="font-sora font-bold text-sm text-primary uppercase tracking-widest">Wallet Insights</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="glass-card p-4 rounded-xl text-center space-y-1">
                  <ShieldCheck size={20} className="text-primary mx-auto" />
                  <span className="text-[9px] font-bold text-on-surface-variant uppercase tracking-wider block">Sum Insured</span>
                  <p className="font-sora font-bold text-lg text-primary">{user.totalSumInsured}</p>
                </div>

                <div className="glass-card p-4 rounded-xl text-center space-y-1">
                  <Clock size={20} className="text-primary mx-auto" />
                  <span className="text-[9px] font-bold text-on-surface-variant uppercase tracking-wider block">Premiums Due</span>
                  <p className="font-sora font-bold text-lg text-primary">₹{user.premiumsDue.toLocaleString()}</p>
                </div>

                <div className="glass-card p-4 rounded-xl text-center space-y-1">
                  <Award size={20} className="text-primary mx-auto" />
                  <span className="text-[9px] font-bold text-on-surface-variant uppercase tracking-wider block">Loyalty Points</span>
                  <p className="font-sora font-bold text-lg text-primary">{user.loyaltyPoints.toLocaleString()}</p>
                </div>

                <div className="glass-card p-4 rounded-xl text-center space-y-1">
                  <FileText size={20} className="text-primary mx-auto" />
                  <span className="text-[9px] font-bold text-on-surface-variant uppercase tracking-wider block">Active Claims</span>
                  <p className="font-sora font-bold text-lg text-primary">01</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 9. Claims Center Screen */}
        {view === 'claims' && (
          <div className="flex-1 max-w-5xl mx-auto w-full px-6 pt-24 pb-32 space-y-6">
            {/* Header info */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              {/* Unexpected event card banner */}
              <div className="md:col-span-8 bg-primary-container text-white p-6 rounded-2xl shadow-lg relative overflow-hidden flex flex-col justify-between min-h-[180px] group border border-white/5">
                <div className="absolute -right-6 -top-6 w-32 h-32 bg-white/10 rounded-full blur-2xl group-hover:scale-125 transition-transform duration-1000"></div>
                <div className="space-y-2 z-10">
                  <h2 className="font-sora font-bold text-2xl">Unexpected event?</h2>
                  <p className="text-white/80 text-xs leading-relaxed max-w-sm">Our streamlined claim process ensures you get the support you need, when you need it most. File in under 3 minutes.</p>
                </div>
                <button
                  type="button"
                  onClick={() => setClaimModalOpen(true)}
                  className="mt-4 px-6 py-3 bg-secondary text-white font-sora font-semibold text-xs uppercase tracking-widest rounded-xl hover:opacity-95 active:scale-95 transition-all shadow-md flex items-center gap-1.5 w-fit z-10 cursor-pointer"
                >
                  <PlusCircle size={14} />
                  <span>File New Claim</span>
                </button>
              </div>

              {/* Stats side-grid */}
              <div className="md:col-span-4 grid grid-cols-2 gap-3">
                <div className="bg-surface-container-lowest p-4 rounded-2xl border border-outline-variant/35 shadow-xs flex flex-col justify-center items-center text-center">
                  <CheckCircle size={22} className="text-primary mb-1" />
                  <span className="text-[9px] font-bold text-on-surface-variant block uppercase">Settled</span>
                  <span className="font-sora font-bold text-xl text-primary mt-1">12</span>
                </div>
                <div className="bg-surface-container-lowest p-4 rounded-2xl border border-outline-variant/35 shadow-xs flex flex-col justify-center items-center text-center">
                  <Clock size={22} className="text-secondary mb-1" />
                  <span className="text-[9px] font-bold text-on-surface-variant block uppercase">Active</span>
                  <span className="font-sora font-bold text-xl text-primary mt-1">01</span>
                </div>
                <div className="col-span-2 bg-surface-container-low p-4 rounded-2xl border border-outline-variant/30 flex items-center gap-3">
                  <div className="p-2.5 bg-primary text-white rounded-lg shrink-0">
                    <Phone size={16} />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-primary">24/7 Priority Support</p>
                    <p className="text-[10px] text-on-surface-variant">Instant claims assistance desk available</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Active claims section stepper timeline */}
            {claims.filter(c => c.status === 'IN PROGRESS').map(claimItem => (
              <div key={claimItem.id} className="space-y-4">
                <div className="flex justify-between items-end">
                  <h3 className="font-sora font-bold text-sm text-primary uppercase tracking-widest">Active Claim Progress</h3>
                  <button 
                    onClick={() => triggerToast(`Navigating to claim tracker details for ${claimItem.id}`)}
                    className="text-xs font-bold text-primary underline decoration-secondary"
                  >
                    View Details
                  </button>
                </div>

                <div className="bg-surface-container-lowest border border-outline-variant/35 rounded-2xl p-5 shadow-xs">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                    <div className="flex items-start gap-3.5">
                      <div className="w-12 h-12 bg-surface-container rounded-xl flex items-center justify-center shrink-0">
                        <Activity size={24} className="text-primary" />
                      </div>
                      <div>
                        <span className="text-[9px] font-bold text-on-surface-variant uppercase tracking-wider block">{claimItem.type}</span>
                        <h4 className="font-sora font-semibold text-sm text-primary leading-tight mt-0.5">{claimItem.hospitalName}</h4>
                        <p className="text-[10px] text-on-surface-variant font-mono mt-0.5">ID: {claimItem.id}</p>
                      </div>
                    </div>

                    <div className="bg-secondary-container/20 text-secondary border border-secondary-container/30 px-3 py-1.5 rounded-full flex items-center gap-1.5 self-start md:self-auto">
                      <span className="w-1.5 h-1.5 rounded-full bg-secondary animate-pulse"></span>
                      <span className="text-[10px] font-bold uppercase tracking-wider">{claimItem.status}</span>
                    </div>
                  </div>

                  {/* Stepper Steps UI */}
                  <div className="relative py-2 mb-4">
                    {/* Progress tracking line */}
                    <div className="absolute top-[18px] left-3 w-full h-[2px] bg-surface-container-high rounded-full -translate-y-1/2">
                      <div className="h-full bg-primary rounded-full" style={{ width: claimItem.currentStep === 0 ? '0%' : claimItem.currentStep === 1 ? '33%' : claimItem.currentStep === 2 ? '66%' : '100%' }}></div>
                    </div>

                    <div className="relative flex justify-between">
                      {[
                        { label: 'Filed', stepIdx: 0 },
                        { label: 'Verification', stepIdx: 1 },
                        { label: 'Approval', stepIdx: 2 },
                        { label: 'Settlement', stepIdx: 3 }
                      ].map((st, i) => {
                        const isDone = claimItem.currentStep > st.stepIdx;
                        const isCurrent = claimItem.currentStep === st.stepIdx;
                        return (
                          <div key={i} className="flex flex-col items-center gap-1.5 bg-surface-container-lowest px-1">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center z-10 transition-all font-bold text-xs ${
                              isDone 
                                ? 'bg-primary text-white shadow-xs' 
                                : isCurrent 
                                ? 'border-2 border-primary bg-surface-container-lowest text-primary ring-4 ring-background' 
                                : 'border-2 border-outline-variant bg-surface-container-lowest text-on-surface-variant'
                            }`}>
                              {isDone ? '✓' : st.stepIdx + 1}
                            </div>
                            <span className={`text-[9px] font-bold uppercase tracking-wider ${isCurrent || isDone ? 'text-primary' : 'text-on-surface-variant'}`}>{st.label}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Update Box details */}
                  <div className="bg-surface-container-low rounded-xl p-4 border-l-4 border-primary flex items-start gap-3">
                    <AlertCircle size={18} className="text-primary shrink-0 mt-0.5" />
                    <div className="space-y-1">
                      <p className="text-xs font-bold text-primary">Current Status</p>
                      <p className="text-xs text-on-surface font-semibold">{claimItem.currentStatusText}</p>
                      <p className="text-[10px] text-on-surface-variant italic pt-0.5">Last updated: {claimItem.lastUpdated}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {/* Claims History List */}
            <div className="space-y-4">
              <h3 className="font-sora font-bold text-sm text-primary uppercase tracking-widest">Claim History</h3>
              <div className="bg-surface-container-lowest border border-outline-variant/35 rounded-2xl overflow-hidden shadow-xs divide-y divide-outline-variant/20">
                {claims
                  .filter(c => c.status !== 'IN PROGRESS')
                  .map(c => {
                    const isSettled = c.status === 'SETTLED';
                    return (
                      <div key={c.id} className="p-4 flex items-center justify-between hover:bg-surface-container-low/10 transition-colors cursor-pointer">
                        <div className="flex items-center gap-3.5">
                          <div className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-primary shrink-0">
                            {c.type.includes('MOTOR') ? <Car size={18} /> : <Heart size={18} />}
                          </div>
                          <div>
                            <h4 className="font-sora font-bold text-xs text-primary leading-tight">{c.title}</h4>
                            <p className="text-[10px] text-on-surface-variant mt-0.5">{c.id} • {c.date}</p>
                          </div>
                        </div>

                        <div className="flex items-center gap-3">
                          <div className="text-right hidden sm:block">
                            <p className="text-xs font-bold text-primary">₹{c.amount.toLocaleString()}</p>
                            <p className="text-[9px] text-on-surface-variant">{isSettled ? 'Disbursed' : 'Rejected'}</p>
                          </div>
                          {isSettled ? (
                            <span className="bg-green-50 text-green-700 border border-green-200 px-2.5 py-1 rounded-full text-[9px] font-bold uppercase tracking-wider">Settled</span>
                          ) : (
                            <span className="bg-error-container/20 text-error border border-error-container/40 px-2.5 py-1 rounded-full text-[9px] font-bold uppercase tracking-wider">Rejected</span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                <button 
                  onClick={() => triggerToast('All historical claims loaded successfully.')}
                  className="w-full py-3.5 bg-surface-container-low text-primary font-bold text-xs uppercase tracking-wider hover:bg-surface-container-high transition-colors"
                >
                  Load All History
                </button>
              </div>
            </div>

            {/* AI Assistant Claim support trigger robot FAB */}
            <div className="fixed bottom-24 right-6 z-40">
              <button
                onClick={() => {
                  setAiModalInitialQuery("I would like assistance on my health claim Apollo Hospitals - Inpatient CLM-9921");
                  setAiModalOpen(true);
                }}
                className="bg-primary text-white w-14 h-14 rounded-full shadow-2xl flex items-center justify-center hover:scale-105 active:scale-95 transition-all group cursor-pointer"
              >
                <Bot size={24} className="group-hover:rotate-12 transition-transform" />
              </button>
            </div>
          </div>
        )}
      </main>

      {/* Global Bottom Navigation Bar for login users */}
      {['dashboard', 'explore', 'compare', 'details', 'wallet', 'claims'].includes(view) && (
        <nav className="fixed bottom-0 w-full z-40 bg-surface-container-lowest border-t border-outline-variant rounded-t-2xl shadow-[0px_-4px_25px_rgba(0,51,102,0.05)] h-16 flex justify-around items-center px-4 pb-safe">
          <button 
            onClick={() => setView('dashboard')}
            className={`flex flex-col items-center justify-center w-14 h-12 transition-all cursor-pointer ${
              view === 'dashboard' ? 'text-secondary font-bold scale-102' : 'text-on-surface-variant hover:text-primary'
            }`}
          >
            <Compass size={18} />
            <span className="text-[9px] font-bold uppercase tracking-wider mt-1">Home</span>
          </button>

          <button 
            onClick={() => setView('explore')}
            className={`flex flex-col items-center justify-center w-14 h-12 transition-all cursor-pointer ${
              view === 'explore' || view === 'compare' || view === 'details' ? 'text-secondary font-bold scale-102' : 'text-on-surface-variant hover:text-primary'
            }`}
          >
            <Sparkles size={18} />
            <span className="text-[9px] font-bold uppercase tracking-wider mt-1">Explore</span>
          </button>

          <button 
            onClick={() => setView('claims')}
            className={`flex flex-col items-center justify-center w-14 h-12 transition-all cursor-pointer ${
              view === 'claims' ? 'text-secondary font-bold scale-102' : 'text-on-surface-variant hover:text-primary'
            }`}
          >
            <FileSpreadsheet size={18} />
            <span className="text-[9px] font-bold uppercase tracking-wider mt-1">Claims</span>
          </button>

          <button 
            onClick={() => setView('wallet')}
            className={`flex flex-col items-center justify-center w-14 h-12 transition-all cursor-pointer ${
              view === 'wallet' ? 'text-secondary font-bold scale-102' : 'text-on-surface-variant hover:text-primary'
            }`}
          >
            <Wallet size={18} />
            <span className="text-[9px] font-bold uppercase tracking-wider mt-1">Wallet</span>
          </button>
        </nav>
      )}

      {/* AIAssistantModal */}
      <AIAssistantModal 
        isOpen={aiModalOpen} 
        onClose={() => {
          setAiModalOpen(false);
          setAiModalInitialQuery(undefined);
        }} 
        initialQuery={aiModalInitialQuery}
      />

      {/* FileClaimModal */}
      <FileClaimModal 
        isOpen={claimModalOpen} 
        onClose={() => setClaimModalOpen(false)} 
        activePolicies={policies.filter(p => p.status === 'active' || p.status === 'expiring')}
        onClaimSubmitted={handleClaimSubmitted}
      />

      {/* PersonalizePlanModal */}
      {policyToPersonalize && (
        <PersonalizePlanModal 
          isOpen={personalizeModalOpen} 
          onClose={() => {
            setPersonalizeModalOpen(false);
            setPolicyToPersonalize(null);
          }} 
          policy={policyToPersonalize}
          onPurchaseComplete={handlePurchaseComplete}
        />
      )}
    </div>
  );
}
