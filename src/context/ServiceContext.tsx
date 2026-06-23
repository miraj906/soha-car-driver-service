import React, { createContext, useContext, useState, useEffect } from 'react';
import { DriverProfile, SubscriptionInfo, SubscriptionTierType } from '../types';

interface ServiceContextType {
  activeSubscription: SubscriptionInfo | null;
  selectedDriver: DriverProfile | null;
  subscribe: (tier: SubscriptionTierType, cycle: 'monthly' | 'quarterly') => Promise<void>;
  cancelSubscription: () => void;
  selectDriver: (driver: DriverProfile | null) => void;
  redeemCredit: () => void;
  resetSelectedDriver: () => void;
}

const ServiceContext = createContext<ServiceContextType | undefined>(undefined);

export function ServiceProvider({ children }: { children: React.ReactNode }) {
  const [activeSubscription, setActiveSubscription] = useState<SubscriptionInfo | null>(null);
  const [selectedDriver, setSelectedDriver] = useState<DriverProfile | null>(null);

  useEffect(() => {
    const savedSub = localStorage.getItem('soha_driver_sub');
    if (savedSub) {
      try {
        setActiveSubscription(JSON.parse(savedSub));
      } catch (e) {
        console.error('Error loading subscription', e);
      }
    }
  }, []);

  const subscribe = async (tier: SubscriptionTierType, cycle: 'monthly' | 'quarterly') => {
    // Simulate real APIs with a 1.5s gateway handshake
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    let price = 599;
    let maxCredits = 1;
    if (tier === 'Gold') {
      price = 1499;
      maxCredits = 3;
    } else if (tier === 'Elite') {
      price = 3999;
      maxCredits = 10;
    }

    const startDate = new Date();
    const expiresDate = new Date();
    if (cycle === 'monthly') {
      expiresDate.setMonth(startDate.getMonth() + 1);
    } else {
      expiresDate.setMonth(startDate.getMonth() + 3);
    }

    const sub: SubscriptionInfo = {
      tier,
      price,
      billingCycle: cycle,
      startDate: startDate.toISOString(),
      expiresDate: expiresDate.toISOString(),
      creditsLeft: maxCredits,
      maxCredits,
      status: 'active',
    };

    setActiveSubscription(sub);
    localStorage.setItem('soha_driver_sub', JSON.stringify(sub));
  };

  const cancelSubscription = () => {
    if (activeSubscription) {
      const updated: SubscriptionInfo = {
        ...activeSubscription,
        status: 'cancelled',
      };
      setActiveSubscription(updated);
      localStorage.setItem('soha_driver_sub', JSON.stringify(updated));
    }
  };

  const selectDriver = (driver: DriverProfile | null) => {
    setSelectedDriver(driver);
  };

  const redeemCredit = () => {
    if (activeSubscription && activeSubscription.creditsLeft > 0) {
      const updated: SubscriptionInfo = {
        ...activeSubscription,
        creditsLeft: activeSubscription.creditsLeft - 1,
      };
      setActiveSubscription(updated);
      localStorage.setItem('soha_driver_sub', JSON.stringify(updated));
    }
  };

  const resetSelectedDriver = () => {
    setSelectedDriver(null);
  };

  return (
    <ServiceContext.Provider
      value={{
        activeSubscription,
        selectedDriver,
        subscribe,
        cancelSubscription,
        selectDriver,
        redeemCredit,
        resetSelectedDriver,
      }}
    >
      {children}
    </ServiceContext.Provider>
  );
}

export function useService() {
  const context = useContext(ServiceContext);
  if (!context) {
    throw new Error('useService must be used within a ServiceProvider');
  }
  return context;
}
