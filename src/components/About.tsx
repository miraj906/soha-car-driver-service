import { CheckCircle2, Star, Shield, CarFront, Briefcase, Glasses } from 'lucide-react';
import { motion } from 'motion/react';

export default function About() {
  const services = [
    { icon: CarFront, title: "Local Sightseeing", desc: "Explore the city comfortably with our experienced local drivers." },
    { icon: CheckCircle2, title: "Airport Transfers", desc: "Punctual pick-ups and drops to airports and railway stations." },
    { icon: Briefcase, title: "Corporate Rentals", desc: "Professional chauffeurs for all your business and corporate needs." },
    { icon: Glasses, title: "Wedding Rentals", desc: "Premium driving services for your special day." }
  ];

  return (
    <section id="about" className="py-24 bg-zinc-950">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
              Reputable Car & Driver Rentals in Kolkata.
            </h2>
            <p className="text-zinc-400 text-lg mb-6 leading-relaxed">
              SOHA CAR & DRIVER SERVICE is a well-known and reputable option for car and driver rentals in the city. We maintain a fleet of cars, including sedans, SUVs, and luxury vehicles, to suit different needs and budgets.
            </p>
            
            <div className="grid sm:grid-cols-2 gap-8 mt-10">
               <div>
                  <h3 className="text-white font-semibold flex items-center gap-2 mb-4 text-xl">
                    <Star className="text-amber-500 fill-amber-500" size={24} /> Why Choose Us?
                  </h3>
                  <ul className="space-y-3 text-zinc-400">
                    <li className="flex gap-2">
                       <span className="text-amber-500">•</span> Reliable and experienced drivers
                    </li>
                    <li className="flex gap-2">
                       <span className="text-amber-500">•</span> Well-maintained cars
                    </li>
                    <li className="flex gap-2">
                       <span className="text-amber-500">•</span> Competitive pricing
                    </li>
                    <li className="flex gap-2">
                       <span className="text-amber-500">•</span> Exceptional customer service
                    </li>
                  </ul>
               </div>
               
               <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-2xl">
                 <Shield className="text-amber-500 mb-4" size={32} />
                 <p className="text-zinc-300 italic text-sm">
                   "Many customers have praised their services, citing ease of booking, punctuality, and courteous drivers. If you're looking for a trustworthy service in Kolkata, we are definitively worth considering."
                 </p>
               </div>
            </div>
          </motion.div>

          <div className="grid gap-4">
             {services.map((service, index) => (
                <motion.div 
                   initial={{ opacity: 0, y: 20 }}
                   whileInView={{ opacity: 1, y: 0 }}
                   viewport={{ once: true }}
                   transition={{ duration: 0.5, delay: index * 0.1 }}
                   key={index}
                   className="flex items-start gap-4 p-6 bg-zinc-900/50 border border-zinc-800/50 rounded-2xl hover:bg-zinc-800 transition-colors"
                >
                   <div className="bg-zinc-800 p-4 rounded-xl">
                      <service.icon className="text-amber-500" size={24} />
                   </div>
                   <div>
                      <h4 className="text-white font-bold text-lg mb-1">{service.title}</h4>
                      <p className="text-zinc-400">{service.desc}</p>
                   </div>
                </motion.div>
             ))}
          </div>

        </div>
      </div>
    </section>
  );
}
