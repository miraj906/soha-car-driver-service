import { interCityLocations } from '../data';
import { Map, MapPin } from 'lucide-react';
import { motion } from 'motion/react';

export default function InterCity() {
  return (
    <section className="py-24 bg-zinc-900">
       <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row gap-12 items-start">
             
             <div className="md:w-1/3 sticky top-32">
                <div className="w-16 h-16 bg-amber-500 rounded-2xl flex items-center justify-center mb-6">
                  <Map size={32} className="text-zinc-950" />
                </div>
                <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Inter City Coverage</h2>
                <p className="text-zinc-400 text-lg">
                  We provide extensive coverage across Kolkata and surrounding areas. Our drivers are familiar with all major routes and localities.
                </p>
             </div>

             <div className="md:w-2/3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {interCityLocations.map((location, index) => (
                    <motion.div 
                       initial={{ opacity: 0, scale: 0.95 }}
                       whileInView={{ opacity: 1, scale: 1 }}
                       viewport={{ once: true, margin: "-50px" }}
                       transition={{ duration: 0.3, delay: (index % 10) * 0.05 }}
                       key={index} 
                       className="flex items-center gap-3 p-4 bg-zinc-950 border border-zinc-800 rounded-xl hover:border-zinc-700 transition-colors"
                    >
                      <MapPin size={18} className="text-zinc-600 flex-shrink-0" />
                      <span className="text-zinc-300 text-sm font-medium">{location}</span>
                    </motion.div>
                  ))}
                </div>
             </div>
             
          </div>
       </div>
    </section>
  );
}
