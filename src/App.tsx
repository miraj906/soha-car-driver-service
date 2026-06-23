/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { AnimatePresence } from 'motion/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Pricing from './components/Pricing';
import InterCity from './components/InterCity';
import BookingForm from './components/BookingForm';
import LocationMap from './components/LocationMap';
import Contact from './components/Contact';
import SOSButton from './components/SOSButton';
import SplashScreen from './components/SplashScreen';
import { ServiceProvider } from './context/ServiceContext';

export default function App() {
  const [showSplash, setShowSplash] = useState(true);

  return (
    <ServiceProvider>
      <AnimatePresence>
        {showSplash && <SplashScreen onComplete={() => setShowSplash(false)} />}
      </AnimatePresence>
      
      <div className={`min-h-screen bg-zinc-950 font-sans selection:bg-amber-500/30 ${showSplash ? 'h-screen overflow-hidden' : ''}`}>
        <Navbar />
        <Hero />
        <About />
        <Pricing />
        <InterCity />
        <BookingForm />
        <LocationMap />
        <Contact />
        <SOSButton />
      </div>
    </ServiceProvider>
  );
}
