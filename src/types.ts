export type CarType = 'Hatchback' | 'Sedan' | 'SUV' | 'Automatic';
export type TripType = 'Local' | 'Outstation' | 'Airport/Railway' | 'Corporate' | 'Wedding';

export interface PricingDetail {
  title: string;
  minHours: string;
  minCharge: string;
  extraHour: string;
  after8Hrs: string;
  after10PM: string;
  note?: string;
}

export interface OutOfCityPricing {
  title: string;
  minHours: string;
  minCharge: string;
  extraHour: string;
  foodCharge: string;
  nightCharge: string;
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  comment: string;
  date: string;
}

export interface DriverProfile {
  id: string;
  name: string;
  experience: string;
  rating: number;
  tripsCompleted: number;
  image: string;
  specializations: string[];
  languages: string[];
  reviewsCount: number;
  status: 'available' | 'on_trip' | 'offline';
}

export type SubscriptionTierType = 'Silver' | 'Gold' | 'Elite';

export interface SubscriptionInfo {
  tier: SubscriptionTierType;
  price: number;
  billingCycle: 'monthly' | 'quarterly';
  startDate: string;
  expiresDate: string;
  creditsLeft: number;
  maxCredits: number;
  status: 'active' | 'paused' | 'cancelled';
}
