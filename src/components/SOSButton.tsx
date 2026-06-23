import { useState } from 'react';
import { ShieldAlert, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function SOSButton() {
  const [isOpen, setIsOpen] = useState(false);
  const [alertSent, setAlertSent] = useState(false);

  const handleSos = () => {
    // In a real app, this would trigger an emergency backend action
    setAlertSent(true);
    setTimeout(() => {
      setAlertSent(false);
      setIsOpen(false);
    }, 4000);
  };

  return (
    <>
      <div className="fixed bottom-6 right-6 z-50">
        <button
          onClick={() => setIsOpen(true)}
          className="w-16 h-16 bg-red-600 hover:bg-red-700 text-white rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(220,38,38,0.5)] transition-all hover:scale-105 active:scale-95 group relative overflow-hidden"
        >
          {/* Ripple effect */}
          <span className="absolute inset-0 rounded-full border-2 border-red-500 animate-ping opacity-20"></span>
          <ShieldAlert size={28} className="relative z-10 group-hover:animate-pulse" />
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-zinc-950/80 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-zinc-900 border border-red-500/30 w-full max-w-sm rounded-3xl p-6 shadow-2xl relative overflow-hidden"
            >
              <button 
                onClick={() => setIsOpen(false)}
                className="absolute top-4 right-4 text-zinc-400 hover:text-white"
              >
                <X size={20} />
              </button>

              <div className="text-center">
                <div className="w-20 h-20 bg-red-500/10 rounded-full flex items-center justify-center mx-auto mb-4 border border-red-500/30">
                  <ShieldAlert size={40} className="text-red-500" />
                </div>
                
                {alertSent ? (
                   <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                      <h3 className="text-xl font-bold text-white mb-2">Emergency Alert Sent</h3>
                      <p className="text-zinc-400 text-sm">
                        Our emergency team and local authorities have been notified of your location. Please stay calm.
                      </p>
                   </motion.div>
                ) : (
                   <>
                      <h3 className="text-xl font-bold text-white mb-2">Emergency SOS</h3>
                      <p className="text-zinc-400 text-sm mb-6">
                        Only use this in case of a serious emergency. Activating will instantly send your GPS coordinates to our safety team and local authorities.
                      </p>
                      
                      <button
                        onClick={handleSos}
                        className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-4 rounded-xl transition-all active:scale-95 text-lg"
                      >
                        Slide / Tap to Alert
                      </button>
                   </>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
