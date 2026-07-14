export type ViewState =
  | 'splash'
  | 'onboarding'
  | 'login'
  | 'dashboard'
  | 'explore'
  | 'compare'
  | 'details'
  | 'wallet'
  | 'claims';

export interface Policy {
  id: string;
  name: string;
  type: string;
  category: 'health' | 'motor' | 'life' | 'travel' | 'home';
  keyBenefit: string;
  monthlyPremium: number;
  annualPremium: number;
  description: string;
  status: 'active' | 'expiring' | 'expired' | 'none';
  validUntil?: string;
  daysLeft?: number;
  policyNo?: string;
  hospitals: string;
  roomRent: string;
  image: string;
  rating?: number;
  reviewsCount?: number;
  isPopular?: boolean;
  isBestValue?: boolean;
}

export interface Claim {
  id: string;
  type: string;
  title: string;
  hospitalName: string;
  policyId: string;
  amount: number;
  status: 'SETTLED' | 'IN PROGRESS' | 'REJECTED';
  date: string;
  currentStep: number; // 0: Filed, 1: Verification, 2: Approval, 3: Settlement
  currentStatusText: string;
  lastUpdated: string;
}

export interface UserProfile {
  name: string;
  phone: string;
  avatar: string;
  insuranceScore: number;
  betterThanPercentage: number;
  claimCredits: number;
  loyaltyPoints: number;
  totalSumInsured: string;
  premiumsDue: number;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model' | 'system';
  content: string;
  timestamp: string;
}
