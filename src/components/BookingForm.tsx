import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, User, CheckCircle2, CarFront, X, Star, Calendar, Clock, Crown, Sparkles, ChevronDown, Award } from 'lucide-react';
import Logo from './Logo';
import { useService } from '../context/ServiceContext';
import { drivers } from '../data';

interface BookingDetails {
  bookingId: string;
  name: string;
  phone: string;
  pickup: string;
  date: string;
  time: string;
  serviceType: string;
  minCost: string;
  minHours: string;
}

interface ServiceRate {
  min: number;
  hours: number;
  extraHr: string;
  after8?: string;
  after10?: string;
  food?: string;
  night?: string;
}

const serviceRates: Record<string, ServiceRate> = {
  'Local (Hatchback)': { min: 500, hours: 5, extraHr: 'Rs 70/-', after8: 'Double (Rs 1000)', after10: 'Rs 150/hr' },
  'Local (Sedan)': { min: 500, hours: 5, extraHr: 'Rs 70/-', after8: 'Double (Rs 1000)', after10: 'Rs 150/hr' },
  'Local (SUV)': { min: 550, hours: 5, extraHr: 'Rs 80/-', after8: 'Double (Rs 1100)', after10: 'Rs 150/hr' },
  'Automatic Gear': { min: 550, hours: 5, extraHr: 'Rs 80/-', after8: 'Double (Rs 1100)', after10: 'Rs 150/hr' },
  'Outstation': { min: 900, hours: 7, extraHr: 'Rs 100/-', food: 'Rs 100/-', night: 'Rs 200/-' },
};

export default function BookingForm() {
  const { activeSubscription, selectedDriver, selectDriver, redeemCredit } = useService();
  const [isOpen, setIsOpen] = useState(false);
  const [bookingDetails, setBookingDetails] = useState<BookingDetails | null>(null);
  const [selectedService, setSelectedService] = useState<string>("");
  const [redeemRideCredit, setRedeemRideCredit] = useState(false);
  const [isDriverDropdownOpen, setIsDriverDropdownOpen] = useState(false);

  useEffect(() => {
    const handleHashChange = () => {
      if (window.location.hash === '#book') {
        setIsOpen(true);
      } else {
        setIsOpen(false);
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    handleHashChange();
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Reset redeem checkbox on service or tier change
  useEffect(() => {
    setRedeemRideCredit(false);
  }, [selectedService, activeSubscription]);

  const closeModal = () => {
    window.history.pushState('', document.title, window.location.pathname + window.location.search);
    setIsOpen(false);
    setTimeout(() => {
      setBookingDetails(null);
      setSelectedService("");
      setRedeemRideCredit(false);
      setIsDriverDropdownOpen(false);
    }, 300);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries()) as Record<string, string>;
    
    let formattedDate = data.date;
    if (data.date) {
       const [year, month, day] = data.date.split('-');
       formattedDate = `${day}-${month}-${year}`;
    }

    const timeStr = `${data.hour}:${data.minute} ${data.ampm}`;
    const rate = serviceRates[data.serviceType];
    const basePrice = rate.min;
    
    // Calculate Final Cost incorporating Subscriptions
    let finalEst = basePrice;
    let promoLabel = "";
    
    if (activeSubscription) {
       if (redeemRideCredit && activeSubscription.creditsLeft > 0) {
          finalEst = 0;
          promoLabel = `\n🔥 *PROMO APPLIED:* 1 Included Ride Credit Redeemed (Free Trip!)`;
          redeemCredit();
       } else {
          const discountPct = activeSubscription.tier === 'Silver' ? 10 : activeSubscription.tier === 'Gold' ? 15 : 20;
          const discountAmt = Math.round(basePrice * (discountPct / 100));
          finalEst = basePrice - discountAmt;
          promoLabel = `\n🔥 *PROMO APPLIED:* ${activeSubscription.tier} Club Member ${discountPct}% Off (-₹${discountAmt})`;
       }
    }

    const bookingId = `SCDS-${Math.floor(100000 + Math.random() * 900000)}`;

    const details = {
       bookingId,
       name: data.fullName,
       phone: data.phone,
       pickup: data.pickup,
       date: formattedDate,
       time: timeStr,
       serviceType: data.serviceType,
       minCost: `Rs-${finalEst}/-`,
       minHours: `${rate.hours} Hours`
    };

    setBookingDetails(details);

    // Build Premium WhatsApp Template Link
    let message = `👑 *S O H A* 👑\n*Car & Driver Service*\n━━━━━━━━━━━━━━━━━━━━\n✨ *NEW BOOKING REQUEST* ✨\n━━━━━━━━━━━━━━━━━━━━\n\n🏷️ *Booking ID:* ${bookingId}\n\n👤 *CLIENT DETAILS*\n▪️ *Name:* ${details.name}\n▪️ *Phone:* ${details.phone}\n\n📍 *JOURNEY OVERVIEW*\n▪️ *Pickup Location:* ${details.pickup}\n▪️ *Date:* ${details.date}\n▪️ *Time:* ${details.time}\n▪️ *Vehicle / Service:* ${details.serviceType}`;
    
    if (selectedDriver) {
       message += `\n\n👮 *ASSIGNED CHAUFFEUR*\n▪️ *Selected Driver:* ${selectedDriver.name} (${selectedDriver.experience} Exp)\n▪️ *Driver ID:* SCDS-${selectedDriver.id.toUpperCase()}\n▪️ *Driver Rating:* ${selectedDriver.rating}★`;
    } else {
       message += `\n\n👮 *ASSIGNED CHAUFFEUR*\n▪️ *Preference:* System Auto-Dispatch (Best Available)`;
    }

    message += `\n\n💳 *FARE BREAKDOWN*\n▪️ *Base Rate:* ₹${basePrice} (up to ${details.minHours})\n▪️ *Estimated Fare:* ₹${finalEst}${promoLabel}\n▪️ *Extra Hour:* ${rate.extraHr}`;
    
    if (rate.after8) message += `\n▪️ *After 8 Hrs:* ${rate.after8}`;
    if (rate.after10 && (!activeSubscription || activeSubscription.tier === 'Silver')) {
       // Gold or elite get night charges waived according to some perks
       message += `\n▪️ *After 10 PM:* ${rate.after10}`;
    } else if (rate.after10 && activeSubscription && activeSubscription.tier !== 'Silver') {
       message += `\n▪️ *After 10 PM:* ₹0 (Waived for ${activeSubscription.tier} members!)`;
    }
    if (rate.food) message += `\n▪️ *Food Allowance:* ${rate.food}`;
    if (rate.night) message += `\n▪️ *Night Allowance:* ${rate.night}`;

    message += `\n\n━━━━━━━━━━━━━━━━━━━━\n_We look forward to serving you with excellence._ 🌟`;
    
    const whatsappUrl = `https://wa.me/916289005906?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-zinc-950/80 backdrop-blur-md overflow-y-auto">
          {/* Backdrop click to close */}
          <div className="absolute inset-0 cursor-pointer" onClick={closeModal}></div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-lg bg-zinc-950 border border-zinc-800 rounded-3xl shadow-2xl overflow-hidden my-auto z-10"
          >
            {/* Close Button */}
            <button 
              onClick={closeModal}
              className="absolute top-4 right-4 p-2 text-zinc-400 hover:text-white bg-zinc-900 rounded-full border border-zinc-800 transition-colors z-20"
            >
              <X size={20} />
            </button>

            <AnimatePresence mode="wait">
               {bookingDetails ? (
                  <motion.div 
                    key="receipt"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="relative overflow-hidden bg-zinc-950 rounded-2xl border border-zinc-800"
                  >
                     <div className="p-8 sm:p-10 flex flex-col items-center justify-center text-center relative border-b border-zinc-900">
                        {/* Custom Animated Logo */}
                        <Logo size="xl" className="flex-col relative z-10 !gap-6" />
                     </div>

                     <div className="p-8 sm:p-10 relative">
                        {/* Minimalist Watermark */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.015] pointer-events-none">
                           <span className="text-9xl font-black text-white" style={{ fontFamily: 'Inter, sans-serif' }}>S</span>
                        </div>

                        <div className="text-center mb-8">
                           <div className="inline-flex items-center gap-2 text-zinc-400 px-4 py-1.5 z-10 rounded-full text-[10px] uppercase tracking-widest font-medium mb-3 border border-zinc-800">
                              <CheckCircle2 size={12} className="text-amber-500" /> WhatsApp Request Sent
                           </div>
                           <p className="text-zinc-500 text-xs">Awaiting booking verification from admin.</p>
                        </div>

                        {/* Ultra-Clean Receipt Details */}
                        <div className="space-y-6 relative z-10">
                           <div className="flex justify-between items-center pb-6 border-b border-zinc-900">
                              <span className="text-zinc-500 text-[10px] uppercase tracking-widest">Booking Ref</span>
                              <span className="text-white font-mono text-xs tracking-widest">{bookingDetails.bookingId}</span>
                           </div>
                           
                           <div className="grid grid-cols-2 gap-y-6 gap-x-4">
                              <div className="col-span-2">
                                 <span className="text-zinc-500 text-[10px] uppercase tracking-widest block mb-2">Primary Passenger</span>
                                 <span className="text-white text-sm tracking-wide block">{bookingDetails.name}</span>
                                 <span className="text-zinc-500 text-xs mt-1 block">{bookingDetails.phone}</span>
                              </div>
                              
                              <div>
                                 <span className="text-zinc-500 text-[10px] uppercase tracking-widest block mb-2">Schedule</span>
                                 <span className="text-white text-sm tracking-wide block">{bookingDetails.date}</span>
                                 <span className="text-zinc-500 text-xs mt-1 block">{bookingDetails.time}</span>
                              </div>
                              <div>
                                 <span className="text-zinc-500 text-[10px] uppercase tracking-widest block mb-2">Vehicle Class</span>
                                 <span className="text-white text-sm tracking-wide block">{bookingDetails.serviceType}</span>
                              </div>

                              <div className="col-span-2">
                                 <span className="text-zinc-500 text-[10px] uppercase tracking-widest block mb-2">Pickup Location</span>
                                 <span className="text-white text-sm tracking-wide block leading-relaxed">{bookingDetails.pickup}</span>
                              </div>

                              {selectedDriver && (
                                 <div className="col-span-2 border-t border-zinc-900 pt-4 flex items-center gap-2.5">
                                    <img src={selectedDriver.image} alt={selectedDriver.name} className="w-8 h-8 rounded-lg object-cover" />
                                    <div>
                                       <span className="text-zinc-500 text-[10px] uppercase tracking-widest block">Chauffeur</span>
                                       <span className="text-white text-xs font-semibold">{selectedDriver.name} ({selectedDriver.experience})</span>
                                    </div>
                                 </div>
                              )}
                           </div>
                        </div>

                        <div className="mt-8 pt-6 border-t border-zinc-900 relative z-10">
                           <div className="flex justify-between items-end">
                              <div>
                                 <span className="text-zinc-500 text-[10px] uppercase tracking-widest block mb-1">Estimated Fare</span>
                                 <span className="text-[10px] text-zinc-400">Min. {bookingDetails.minHours}</span>
                              </div>
                              <span className="text-2xl font-light tabular-nums text-white tracking-widest">
                                 {bookingDetails.minCost.replace('Rs-', '₹').replace('/-', '')}
                              </span>
                           </div>
                        </div>

                        <button 
                           onClick={closeModal} 
                           className="w-full bg-white hover:bg-zinc-200 text-zinc-950 font-medium py-3.5 rounded-xl mt-8 transition-colors text-xs tracking-widest uppercase z-10 relative"
                        >
                           Close Receipt
                        </button>
                     </div>
                  </motion.div>
               ) : (
                  <motion.div 
                     key="form"
                     initial={{ opacity: 0, scale: 0.95 }}
                     animate={{ opacity: 1, scale: 1 }}
                     exit={{ opacity: 0, scale: 0.95 }}
                     className="p-6 sm:p-8"
                  >
                     <h3 className="text-2xl font-bold text-white mb-2">Book Your Driver</h3>
                     <p className="text-zinc-400 text-sm mb-6 font-light">Fill in your requirements below.</p>
                     
                     <form onSubmit={handleSubmit} className="space-y-5">
                        <div className="grid grid-cols-2 gap-6">
                           <div>
                              <input required type="text" name="fullName" className="w-full bg-transparent border-b border-zinc-800 rounded-none py-2 px-0 text-white text-sm focus:outline-none focus:border-white transition-colors placeholder:text-zinc-600" placeholder="Full Name" />
                           </div>
                           <div>
                              <input required type="tel" name="phone" className="w-full bg-transparent border-b border-zinc-800 rounded-none py-2 px-0 text-white text-sm focus:outline-none focus:border-white transition-colors placeholder:text-zinc-600" placeholder="Phone Number" />
                           </div>
                        </div>
                        
                        <div>
                           <input required type="text" name="pickup" className="w-full bg-transparent border-b border-zinc-800 rounded-none py-2 px-0 text-white text-sm focus:outline-none focus:border-white transition-colors placeholder:text-zinc-600" placeholder="Pickup Location (e.g. Akankha More, Kolkata)" />
                        </div>

                        <div className="grid grid-cols-2 gap-6">
                           <div>
                              <label className="block text-[10px] uppercase tracking-widest text-zinc-500 mb-1">Date</label>
                              <input required type="date" name="date" className="w-full bg-transparent border-b border-zinc-800 rounded-none py-2 px-0 text-white text-sm focus:outline-none focus:border-white transition-colors" />
                           </div>
                           <div>
                              <label className="block text-[10px] uppercase tracking-widest text-zinc-500 mb-1">Time</label>
                              <div className="flex gap-2">
                                <select required name="hour" className="w-full bg-transparent border-b border-zinc-800 rounded-none py-2 px-0 text-white text-sm focus:outline-none focus:border-white transition-colors appearance-none text-center">
                                  {Array.from({ length: 12 }, (_, i) => {
                                    const h = (i + 1).toString().padStart(2, '0');
                                    return <option key={h} value={h} className="bg-zinc-950 text-white">{h}</option>;
                                  })}
                                </select>
                                <span className="flex items-center text-zinc-500">:</span>
                                <select required name="minute" className="w-full bg-transparent border-b border-zinc-800 rounded-none py-2 px-0 text-white text-sm focus:outline-none focus:border-white transition-colors appearance-none text-center">
                                  {['00', '15', '30', '45'].map(m => <option key={m} value={m} className="bg-zinc-950 text-white">{m}</option>)}
                                </select>
                                <select required name="ampm" className="w-full bg-transparent border-b border-zinc-800 rounded-none py-2 px-0 text-amber-500 text-sm focus:outline-none focus:border-white transition-colors appearance-none text-center font-medium">
                                  <option value="AM" className="bg-zinc-950 text-white">AM</option>
                                  <option value="PM" className="bg-zinc-950 text-white">PM</option>
                                </select>
                              </div>
                           </div>
                        </div>

                        <div>
                           <label className="block text-[10px] uppercase tracking-widest text-zinc-500 mb-1">Vehicle Service</label>
                           <div className="relative">
                             <select 
                               required 
                               name="serviceType" 
                               value={selectedService}
                               onChange={(e) => setSelectedService(e.target.value)}
                               className="w-full bg-transparent border-b border-zinc-800 rounded-none py-2 px-0 text-white text-sm focus:outline-none focus:border-white transition-colors appearance-none"
                             >
                                <option value="" disabled className="bg-zinc-950 text-zinc-500">Select Class</option>
                                <option value="Local (Hatchback)" className="bg-zinc-950 text-white">Local (Hatchback)</option>
                                <option value="Local (Sedan)" className="bg-zinc-950 text-white">Local (Sedan)</option>
                                <option value="Local (SUV)" className="bg-zinc-950 text-white">Local (SUV)</option>
                                <option value="Automatic Gear" className="bg-zinc-950 text-white">Automatic Gear</option>
                                <option value="Outstation" className="bg-zinc-950 text-white">Outstation</option>
                             </select>
                           </div>
                        </div>

                        {/* Preferred Driver Section (Dynamic Selection Panel) */}
                        <div className="space-y-2">
                           <label className="block text-[10px] uppercase tracking-widest text-zinc-500">Chauffeur Assignment</label>
                           
                           {selectedDriver ? (
                              <div className="border border-zinc-800 rounded-xl p-3 bg-zinc-900/30 flex items-center gap-3 relative">
                                 <img src={selectedDriver.image} alt={selectedDriver.name} className="w-10 h-10 rounded-xl object-cover shrink-0" />
                                 <div className="flex-grow min-w-0">
                                    <div className="flex items-center gap-2">
                                       <span className="text-white text-xs font-bold truncate">{selectedDriver.name}</span>
                                       <span className="px-1.5 py-0.5 rounded text-[8px] bg-amber-500/10 text-amber-500 uppercase tracking-wider font-semibold shrink-0">{selectedDriver.experience} Exp</span>
                                    </div>
                                    <p className="text-[10px] text-zinc-400 truncate mt-0.5">{selectedDriver.specializations.slice(0, 2).join(', ')}</p>
                                 </div>
                                 <button 
                                   type="button"
                                   onClick={() => setIsDriverDropdownOpen(!isDriverDropdownOpen)}
                                   className="px-2.5 py-1.5 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 rounded-lg text-[9px] text-zinc-400 hover:text-white uppercase tracking-wider font-bold shrink-0"
                                 >
                                    Change
                                 </button>
                              </div>
                           ) : (
                              <div className="border border-zinc-800 border-dashed rounded-xl p-3 bg-zinc-950 flex items-center justify-between">
                                 <div>
                                    <span className="text-zinc-300 text-xs font-semibold">System Auto-Dispatch</span>
                                    <span className="text-zinc-500 text-[9px] block mt-0.5">Locks closest available 5★ driver</span>
                                 </div>
                                 <button
                                   type="button"
                                   onClick={() => setIsDriverDropdownOpen(!isDriverDropdownOpen)}
                                   className="px-2.5 py-1.5 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 rounded-lg text-[9px] text-zinc-300 uppercase tracking-widest font-bold"
                                 >
                                    Select Driver
                                 </button>
                              </div>
                           )}

                           {/* Driver Filter List Inside Select Dropdown */}
                           <AnimatePresence>
                              {isDriverDropdownOpen && (
                                 <motion.div 
                                   initial={{ opacity: 0, height: 0 }}
                                   animate={{ opacity: 1, height: 'auto' }}
                                   exit={{ opacity: 0, height: 0 }}
                                   className="border border-zinc-810 bg-zinc-950 rounded-xl overflow-hidden p-2.5 space-y-2 max-h-[180px] overflow-y-auto"
                                 >
                                    <div className="flex justify-between items-center pb-1.5 border-b border-zinc-900 mb-1">
                                       <span className="text-[9px] text-zinc-500 uppercase tracking-widest font-semibold">Operational Team</span>
                                       {selectedDriver && (
                                          <button 
                                            type="button"
                                            onClick={() => { selectDriver(null); setIsDriverDropdownOpen(false); }}
                                            className="text-[9px] text-red-400 hover:text-red-300 uppercase font-black"
                                          >
                                             Auto-Dispatch
                                          </button>
                                       )}
                                    </div>
                                    {drivers.map((drv) => (
                                       <div 
                                         key={drv.id}
                                         onClick={() => { selectDriver(drv); setIsDriverDropdownOpen(false); }}
                                         className={`flex items-center gap-2.5 p-1.5 rounded-lg cursor-pointer transition-colors ${selectedDriver?.id === drv.id ? 'bg-amber-500/10 border border-amber-500/20' : 'bg-zinc-900/30 hover:bg-zinc-900/80 border border-transparent'}`}
                                       >
                                          <img src={drv.image} alt={drv.name} className="w-8 h-8 rounded-lg object-cover shrink-0" />
                                          <div className="flex-grow min-w-0">
                                             <div className="flex justify-between items-center">
                                                <span className="text-white text-xs font-bold truncate">{drv.name}</span>
                                                <span className="text-[9px] text-zinc-500 shrink-0">{drv.experience}</span>
                                             </div>
                                             <div className="flex items-center gap-2 mt-0.5">
                                                <span className="text-[9px] text-amber-500 flex items-center gap-0.5 font-bold shrink-0"><Star size={8} className="fill-amber-500" /> {drv.rating.toFixed(1)}</span>
                                                <span className="text-[9px] text-zinc-500 truncate max-w-[120px]">{drv.specializations[0]}</span>
                                             </div>
                                          </div>
                                       </div>
                                    ))}
                                 </motion.div>
                              )}
                           </AnimatePresence>
                        </div>

                        {/* Active Subscription Privileges applied */}
                        {activeSubscription && (
                           <motion.div
                             initial={{ opacity: 0, y: 5 }}
                             animate={{ opacity: 1, y: 0 }}
                             className="p-3 bg-amber-500/5 border border-amber-500/20 rounded-xl space-y-2 mt-2"
                           >
                              <div className="flex justify-between items-center">
                                 <span className="text-xs text-white font-bold flex items-center gap-1.5">
                                    <Crown size={12} className="text-amber-500" /> {activeSubscription.tier} Privileges Applied
                                 </span>
                                 <span className="text-[8px] text-amber-400 px-2 py-0.5 bg-amber-500/10 rounded border border-amber-500/20 uppercase font-black tracking-widest">
                                    Active Member
                                 </span>
                              </div>
                              
                              {activeSubscription.creditsLeft > 0 && selectedService && (
                                 <label className="flex items-center gap-2.5 p-2 bg-zinc-900 border border-zinc-800 rounded-lg cursor-pointer hover:border-zinc-700 transition-colors">
                                    <input 
                                      type="checkbox" 
                                      checked={redeemRideCredit}
                                      onChange={(e) => setRedeemRideCredit(e.target.checked)}
                                      className="accent-amber-500 w-4 h-4"
                                    />
                                    <div className="flex-grow">
                                       <span className="text-xs text-white font-semibold">Redeem Complimentary Ride Credit</span>
                                       <span className="text-[9px] text-zinc-500 block mt-0.5">Make this rental base charge free! ({activeSubscription.creditsLeft} credit{activeSubscription.creditsLeft > 1 ? 's' : ''} remaining)</span>
                                    </div>
                                 </label>
                              )}
                           </motion.div>
                        )}

                        {selectedService && serviceRates[selectedService] && (
                           <motion.div 
                             initial={{ opacity: 0, height: 0 }} 
                             animate={{ opacity: 1, height: 'auto' }} 
                             className="border border-zinc-800/60 rounded-xl p-4 space-y-3 text-xs overflow-hidden mt-4"
                           >
                              <div className="flex justify-between items-center pb-2 border-b border-zinc-900/50">
                                 <span className="text-zinc-500 uppercase tracking-widest text-[9px] font-bold">Estimated Cost Breakdown</span>
                                 <span className="text-amber-500 font-medium">Kolkata Rate Card</span>
                              </div>
                              
                              <div className="flex justify-between items-center">
                                 <span className="text-zinc-400 font-light">Base Fare / {serviceRates[selectedService].hours}h</span>
                                 
                                 {activeSubscription ? (
                                    <div className="text-right">
                                       {redeemRideCredit && activeSubscription.creditsLeft > 0 ? (
                                          <div className="flex gap-2 items-center">
                                             <span className="text-zinc-500 line-through">₹{serviceRates[selectedService].min}</span>
                                             <span className="text-emerald-400 font-bold tracking-widest font-mono text-sm">₹0 (Free Credit)</span>
                                          </div>
                                       ) : (
                                          <div className="flex gap-2 items-center">
                                             <span className="text-zinc-500 line-through">₹{serviceRates[selectedService].min}</span>
                                             <span className="text-white font-bold tracking-widest font-mono text-sm">
                                                ₹{serviceRates[selectedService].min - Math.round(serviceRates[selectedService].min * ((activeSubscription.tier === 'Silver' ? 10 : activeSubscription.tier === 'Gold' ? 15 : 20) / 100))}/-
                                             </span>
                                          </div>
                                       )}
                                    </div>
                                 ) : (
                                    <span className="text-white font-bold tracking-widest font-mono text-sm">₹{serviceRates[selectedService].min}/-</span>
                                 )}
                              </div>

                              <div className="flex justify-between">
                                 <span className="text-zinc-400 font-light">Excess Time Charge</span>
                                 <span className="text-white tracking-widest font-mono">{serviceRates[selectedService].extraHr}</span>
                              </div>
                              
                              {serviceRates[selectedService].after8 && (
                                 <div className="flex justify-between">
                                    <span className="text-zinc-400 font-light">After 8 Hrs Surcharge</span>
                                    <span className="text-white tracking-widest font-mono">{serviceRates[selectedService].after8}</span>
                                 </div>
                              )}
                              
                              {serviceRates[selectedService].after10 && (
                                 <div className="flex justify-between">
                                    <span className="text-zinc-400 font-light">Night Shift Allowance</span>
                                    {activeSubscription && activeSubscription.tier !== 'Silver' ? (
                                       <span className="text-emerald-400 tracking-wider font-semibold text-[10px] uppercase">Waived via VIP perks</span>
                                    ) : (
                                       <span className="text-white tracking-widest font-mono">{serviceRates[selectedService].after10}</span>
                                    )}
                                 </div>
                              )}
                              
                              {serviceRates[selectedService].food && (
                                 <div className="flex justify-between">
                                    <span className="text-zinc-400 font-light">Food Allowance</span>
                                    <span className="text-white tracking-widest font-mono">{serviceRates[selectedService].food}</span>
                                 </div>
                              )}
                              
                              {serviceRates[selectedService].night && (
                                 <div className="flex justify-between">
                                    <span className="text-zinc-400 font-light">Outstation Night Support</span>
                                    <span className="text-white tracking-widest font-mono">{serviceRates[selectedService].night}</span>
                                 </div>
                              )}
                           </motion.div>
                        )}

                        <button 
                          type="submit" 
                          className="w-full bg-white hover:bg-zinc-200 text-zinc-950 font-bold py-4 rounded-xl mt-6 transition-all duration-300 text-xs tracking-widest uppercase flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(255,255,255,0.05)]"
                        >
                           Confirm & Secure Chauffeur via WhatsApp
                        </button>
                     </form>
                  </motion.div>
               )}
            </AnimatePresence>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
