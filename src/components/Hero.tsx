import { motion } from 'motion/react';
import { ChevronRight, MapPin, ShieldCheck, Clock, Car } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-[90vh] flex items-center justify-center pt-24 overflow-hidden">
      {/* Background Image & Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&q=80&w=2000" 
          alt="Luxury driver service" 
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/80 via-zinc-950/70 to-zinc-950 z-10" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-20 w-full grid lg:grid-cols-2 gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl"
        >
          <div className="inline-block px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-500 text-sm font-semibold tracking-wide uppercase mb-6">
            Thank you for visiting, may I help you?
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight leading-[1.1] mb-6">
            Elite Drivers for <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-600">Every Journey</span>
          </h1>
          
          <p className="text-lg md:text-xl text-zinc-300 mb-10 max-w-xl leading-relaxed">
            Professional car and driver rentals in Kolkata. Real-time booking, GPS tracking, and secure rides for local, outstation, corporate, and wedding needs.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a 
              href="#book"
              className="flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-400 text-zinc-950 px-8 py-4 rounded-xl font-bold text-lg transition-transform hover:scale-[1.02] active:scale-95 shadow-[0_0_20px_rgba(245,158,11,0.3)]"
            >
              Book a Driver <ChevronRight size={20} />
            </a>
            <a 
              href="#pricing"
              className="flex items-center justify-center gap-2 bg-zinc-800/50 hover:bg-zinc-800 backdrop-blur-sm border border-zinc-700 text-white px-8 py-4 rounded-xl font-medium text-lg transition-colors"
            >
              View Rates
            </a>
          </div>

          <div className="mt-12 grid grid-cols-3 gap-6 border-t border-zinc-800 pt-8">
            <div className="flex flex-col gap-2">
              <ShieldCheck className="text-amber-500" size={28} />
              <span className="text-zinc-400 text-sm font-medium">Verified Drivers</span>
            </div>
            <div className="flex flex-col gap-2">
              <MapPin className="text-amber-500" size={28} />
              <span className="text-zinc-400 text-sm font-medium">GPS Tracking</span>
            </div>
            <div className="flex flex-col gap-2">
              <Clock className="text-amber-500" size={28} />
              <span className="text-zinc-400 text-sm font-medium">24/7 Service</span>
            </div>
          </div>
        </motion.div>

        <motion.div
           initial={{ opacity: 0, scale: 0.95 }}
           animate={{ opacity: 1, scale: 1 }}
           transition={{ duration: 0.8, delay: 0.2 }}
           className="hidden lg:block relative"
        >
          {/* Decorative geometric elements for a premium feel */}
          <div className="absolute inset-0 bg-amber-500 rounded-3xl blur-[100px] opacity-20 transform rotate-12"></div>
          <div className="relative rounded-3xl border border-zinc-800 bg-zinc-950/50 overflow-hidden backdrop-blur-xl shadow-2xl p-2">
             <img 
               src="https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&q=80&w=1200" 
               alt="Luxury Car Interior" 
               className="w-full rounded-2xl grayscale hover:grayscale-0 transition-all duration-700 opacity-90 object-cover aspect-[4/5]"
             />
             
             {/* Floating badge */}
             <div className="absolute bottom-10 left-[-20px] bg-zinc-900 border border-zinc-800 py-4 px-6 rounded-2xl shadow-xl flex items-center gap-4">
                <div className="bg-green-500/20 p-3 rounded-full">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                </div>
                <div>
                  <p className="text-white font-bold">Driver Available</p>
                  <p className="text-zinc-400 text-sm">3 mins away in New Town</p>
                </div>
             </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
