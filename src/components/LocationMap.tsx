import { useState } from 'react';
import { MapPin, Navigation, Copy, Check, ExternalLink, ShieldCheck, Clock, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function LocationMap() {
  const [copied, setCopied] = useState(false);
  const lat = 22.6245228;
  const lng = 88.4694525;
  const address = "RAJARHAT, NEW TOWN, AKANKHA MORE, KOLKATA - 700135";

  const handleCopy = () => {
    navigator.clipboard.writeText(`${lat}, ${lng}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const landmarks = [
    { name: "Akankha More Crossing", desc: "Located right at the key traffic junction for quick driver dispatch.", distance: "100 m" },
    { name: "Eco Park Gate 1", desc: "Our primary pick-up point and staging area for Newtown excursions.", distance: "2.4 km" },
    { name: "Kolkata Airport (CCU)", desc: "Direct high-speed highway connection for rapid transfers.", distance: "8.5 km" },
    { name: "Howrah Railway Station", desc: "Connected via Belgharia Expressway or VIP Road.", distance: "16 km" }
  ];

  return (
    <section id="office-map" className="py-24 bg-[#09090b] border-t border-zinc-900 relative overflow-hidden">
      {/* Visual background accents */}
      <div className="absolute top-0 left-1/4 w-[1px] h-full bg-gradient-to-b from-amber-500/5 via-transparent to-transparent pointer-events-none"></div>
      <div className="absolute top-0 right-1/4 w-[1px] h-full bg-gradient-to-b from-transparent via-zinc-800/20 to-transparent pointer-events-none"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-amber-500/[0.02] rounded-full blur-[140px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Module Header */}
        <div className="text-center md:text-left max-w-2xl mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-500/10 border border-amber-500/20 rounded-full text-xs font-semibold text-amber-500 uppercase tracking-widest leading-none">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
            Our Corporate Headquarters
          </div>
          <h2 className="text-3xl md:text-5xl font-light text-white tracking-tight">
            My Google Map Location
          </h2>
          <p className="text-zinc-400 text-sm font-light mt-2">
            Visit SOHA Dispatch Hub to book vehicles, interview certified drivers, or finalize customized inter-city tour packages. Real-time GPS coordinate verified.
          </p>
        </div>

        {/* Core Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Information Column (5 Columns) */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8 bg-zinc-900/20 border border-zinc-900 rounded-3xl p-8 backdrop-blur-sm">
            <div>
              <div className="space-y-6">
                <div>
                  <span className="text-[10px] tracking-[0.25em] uppercase text-zinc-500 font-semibold block">
                    Verified Coordinates
                  </span>
                  
                  {/* Styled Dynamic Coordinate Bar */}
                  <div className="mt-4 p-4 rounded-2xl bg-zinc-950 border border-zinc-900 flex items-center justify-between gap-4">
                    <div className="space-y-1">
                      <div className="flex gap-2 text-xs font-mono text-zinc-400">
                        <span className="text-zinc-600 font-medium">LAT:</span>
                        <span className="text-white font-medium">{lat}</span>
                      </div>
                      <div className="flex gap-2 text-xs font-mono text-zinc-400">
                        <span className="text-zinc-600 font-medium">LNG:</span>
                        <span className="text-white font-medium">{lng}</span>
                      </div>
                    </div>

                    <button
                      onClick={handleCopy}
                      className="p-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white hover:bg-zinc-800 transition-all duration-200 active:scale-95 flex items-center gap-2 relative cursor-pointer"
                      title="Copy Coordinates"
                    >
                      <AnimatePresence mode="wait">
                        {copied ? (
                          <motion.div
                            key="check"
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.8, opacity: 0 }}
                            className="flex items-center gap-1.5 text-xs text-amber-500"
                          >
                            <Check size={14} />
                            <span>Copied</span>
                          </motion.div>
                        ) : (
                          <motion.div
                            key="copy"
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.8, opacity: 0 }}
                            className="flex items-center gap-1.5 text-xs text-zinc-400"
                          >
                            <Copy size={14} />
                            <span>Copy GPS</span>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </button>
                  </div>
                </div>

                {/* Physical Address Block */}
                <div>
                  <span className="text-[10px] tracking-[0.25em] uppercase text-zinc-500 font-semibold block">
                    Physical Address
                  </span>
                  <div className="flex gap-3 mt-4 items-start">
                    <div className="p-3 bg-amber-500/10 border border-amber-500/20 text-amber-500 rounded-xl">
                      <MapPin size={20} />
                    </div>
                    <div>
                      <p className="text-white text-base font-medium">{address}</p>
                      <span className="text-zinc-500 text-xs mt-1 block">New Town Regional Hub, West Bengal India</span>
                    </div>
                  </div>
                </div>

                {/* Hub Transit Stats */}
                <div className="border-t border-zinc-900 pt-6">
                  <span className="text-[10px] tracking-[0.25em] uppercase text-zinc-500 font-semibold block mb-4">
                    Nearby Dispatch Points
                  </span>
                  <div className="space-y-4">
                    {landmarks.map((landmark, idx) => (
                      <div key={idx} className="flex justify-between items-start text-xs border-b border-zinc-900/50 pb-3 last:border-0 last:pb-0">
                        <div className="space-y-0.5">
                          <p className="text-zinc-300 font-medium">{landmark.name}</p>
                          <span className="text-zinc-500 font-light text-[11px] block">{landmark.desc}</span>
                        </div>
                        <span className="font-mono text-amber-500 shrink-0 font-medium">{landmark.distance}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Live Navigation Launch Action */}
            <div className="pt-6 border-t border-zinc-900 flex flex-col sm:flex-row gap-4">
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${lat},${lng}`}
                target="_blank"
                rel="noreferrer"
                className="flex-1 py-3 px-4 bg-white hover:bg-zinc-200 text-zinc-950 font-semibold rounded-xl text-center text-xs uppercase tracking-widest transition-all duration-200 flex items-center justify-center gap-2"
              >
                <Navigation size={14} className="fill-zinc-950" />
                Navigate on Google Maps
                <ExternalLink size={12} />
              </a>
              <a
                href="#book"
                className="py-3 px-5 bg-zinc-900 hover:bg-zinc-800 text-white font-medium rounded-xl text-center text-xs uppercase tracking-widest border border-zinc-800 transition-all duration-200"
              >
                Book Ride Station
              </a>
            </div>

          </div>

          {/* Map Frame Screen Container (7 Columns) */}
          <div className="lg:col-span-7 bg-zinc-900/20 border border-zinc-900 rounded-3xl overflow-hidden flex flex-col justify-between max-h-[600px] min-h-[420px] shadow-[0_0_50px_rgba(245,158,11,0.06)]">
            
            {/* Map Action Info Bar */}
            <div className="p-5 border-b border-zinc-900/50 flex justify-between items-center bg-zinc-950/40">
              <div className="flex items-center gap-3">
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-xs uppercase tracking-widest text-zinc-400 font-semibold">
                  Google Map Satellite Frame
                </span>
              </div>
              <div className="flex items-center gap-1.5 text-zinc-500 text-[10px] uppercase font-mono bg-zinc-950 border border-zinc-800/80 rounded-lg px-2.5 py-1">
                <ShieldCheck size={12} className="text-amber-500" />
                <span>SSL Secured</span>
              </div>
            </div>

            {/* INTERACTIVE IFRAME GOOGLE MAP EMBED (as requested) */}
            <div className="flex-1 relative w-full h-full bg-zinc-950">
              <iframe
                id="soha-interactive-map"
                title="SOHA Office Google Map"
                src={`https://maps.google.com/maps?q=${lat},${lng}&z=15&output=embed`}
                className="w-full h-full min-h-[300px] absolute inset-0 border-0 invert opacity-85 hover:opacity-100 transition-opacity duration-300"
                allowFullScreen={true}
                referrerPolicy="no-referrer"
                loading="lazy"
              />
            </div>

            {/* Quick Helper Interactive Legend Footer */}
            <div className="p-4 px-6 border-t border-zinc-900/50 flex flex-col sm:flex-row justify-between items-center bg-zinc-950/40 gap-3 text-xs text-zinc-500">
              <p className="flex items-center gap-2">
                <Clock size={12} className="text-amber-500" />
                <span>Operating hours: <strong>24 / 7 Dispatch Hotline</strong></span>
              </p>
              <a href="tel:+916289005906" className="text-white hover:text-amber-500 font-semibold flex items-center gap-1">
                <Phone size={12} className="text-amber-500" />
                +91 6289005906
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
