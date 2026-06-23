import { localPricing, outOfCityPricing } from '../data';
import { motion } from 'motion/react';
import { Info } from 'lucide-react';

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 bg-zinc-950 relative">
       {/* Ambient background */}
       <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-zinc-800 to-transparent"></div>
       
       <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Driver Rate Chart</h2>
            <p className="text-zinc-400 text-lg max-w-2xl mx-auto">
              Transparent and competitive pricing for all types of vehicles. New rates effective from 01/06/2026.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
             {localPricing.map((pricing, index) => (
               <motion.div 
                 initial={{ opacity: 0, y: 20 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ once: true }}
                 transition={{ duration: 0.5, delay: index * 0.1 }}
                 key={index}
                 className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 flex flex-col hover:border-amber-500/50 transition-colors"
               >
                  <h3 className="text-xl font-bold text-white mb-6 border-b border-zinc-800 pb-4">{pricing.title}</h3>
                  <ul className="space-y-4 mb-8 flex-grow">
                     <li className="flex justify-between items-center bg-zinc-950/50 p-3 rounded-lg">
                       <span className="text-zinc-400 text-sm">Minimum {pricing.minHours}</span>
                       <span className="text-amber-500 font-bold">{pricing.minCharge}</span>
                     </li>
                     <li className="flex justify-between items-center p-2">
                       <span className="text-zinc-400 text-sm">Extra Per Hour</span>
                       <span className="text-white font-medium">{pricing.extraHour}</span>
                     </li>
                     <li className="flex justify-between items-center p-2">
                       <span className="text-zinc-400 text-sm">After 8Hrs</span>
                       <span className="text-white font-medium text-right text-sm">Double Charge<br/>{pricing.after8Hrs.replace(/Will Be Double Charges? /, '')}</span>
                     </li>
                     <li className="flex justify-between items-center p-2">
                       <span className="text-zinc-400 text-sm">After 10PM / Hr</span>
                       <span className="text-white font-medium text-sm text-right">{pricing.after10PM}</span>
                     </li>
                  </ul>
                  <div className="mt-auto text-xs text-zinc-500 flex items-center justify-center gap-1 bg-zinc-950 py-2 rounded-lg">
                    <Info size={14} /> {pricing.note}
                  </div>
               </motion.div>
             ))}
          </div>

          {/* Out of City Highlight */}
          <motion.div 
             initial={{ opacity: 0, scale: 0.95 }}
             whileInView={{ opacity: 1, scale: 1 }}
             viewport={{ once: true }}
             className="bg-gradient-to-br from-amber-500/10 to-transparent border border-amber-500/20 rounded-3xl p-8 md:p-12"
          >
             <div className="grid md:grid-cols-2 gap-12 items-center">
                 <div>
                    <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">{outOfCityPricing.title}</h3>
                    <p className="text-zinc-400 mb-6">Planning a long trip? Our out-of-city driver rates are structured to give you peace of mind throughout your journey.</p>
                    
                    <div className="bg-zinc-950 border border-zinc-800 p-4 rounded-xl flex items-start gap-4">
                      <div className="bg-amber-500/20 text-amber-500 p-2 rounded-lg mt-1"><Info size={20} /></div>
                      <div>
                        <p className="text-sm font-bold text-white mb-1">Important Note</p>
                        <p className="text-xs text-zinc-400 leading-relaxed">
                          This rate is only applicable within 3km from Akankha More. After 3km, an additional transport fare of Rs-50/- is required.
                        </p>
                      </div>
                    </div>
                 </div>
                 
                 <div className="grid grid-cols-2 gap-4">
                    <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-2xl text-center">
                       <div className="text-zinc-400 text-sm mb-2">Minimum {outOfCityPricing.minHours}</div>
                       <div className="text-3xl font-bold text-amber-500">{outOfCityPricing.minCharge}</div>
                    </div>
                    <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-2xl text-center">
                       <div className="text-zinc-400 text-sm mb-2">Extra Per Hour</div>
                       <div className="text-3xl font-bold text-white">{outOfCityPricing.extraHour}</div>
                    </div>
                    <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-2xl text-center">
                       <div className="text-zinc-400 text-sm mb-2">Food Charges</div>
                       <div className="text-2xl font-bold text-white">{outOfCityPricing.foodCharge}</div>
                    </div>
                    <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-2xl text-center">
                       <div className="text-zinc-400 text-sm mb-2">Night Charge</div>
                       <div className="text-2xl font-bold text-white">{outOfCityPricing.nightCharge}</div>
                    </div>
                 </div>
             </div>
          </motion.div>
       </div>
    </section>
  );
}
