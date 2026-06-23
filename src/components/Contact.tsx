import { Phone, Mail, MapPin, Car } from 'lucide-react';
import Logo from './Logo';

export default function Contact() {
  return (
    <footer id="contact" className="bg-zinc-950 border-t border-zinc-800 pt-20 pb-10">
       <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
             
             <div className="lg:col-span-2">
                <Logo size="lg" className="mb-6" />
                <p className="text-zinc-400 max-w-sm mb-6">
                  Premium driver and car rental services in Kolkata. Your journey, our responsibility. Safe, reliable, and professional.
                </p>
                <div className="flex gap-4">
                   <div className="w-10 h-10 rounded-full bg-zinc-900 flex items-center justify-center border border-zinc-800">
                     <span className="text-zinc-500 font-bold text-xs">FB</span>
                   </div>
                   <div className="w-10 h-10 rounded-full bg-zinc-900 flex items-center justify-center border border-zinc-800">
                     <span className="text-zinc-500 font-bold text-xs">IG</span>
                   </div>
                   <div className="w-10 h-10 rounded-full bg-zinc-900 flex items-center justify-center border border-zinc-800">
                     <span className="text-zinc-500 font-bold text-xs">IN</span>
                   </div>
                </div>
             </div>

             <div>
                <h4 className="text-white font-bold mb-6">Quick Links</h4>
                <ul className="space-y-3">
                   <li><a href="#home" className="text-zinc-400 hover:text-amber-500 text-sm">Home</a></li>
                   <li><a href="#about" className="text-zinc-400 hover:text-amber-500 text-sm">About Us</a></li>
                   <li><a href="#pricing" className="text-zinc-400 hover:text-amber-500 text-sm">Rate Chart</a></li>
                   <li><a href="#office-map" className="text-zinc-400 hover:text-amber-500 text-sm">Our Hub Map</a></li>
                   <li><a href="#book" className="text-zinc-400 hover:text-amber-500 text-sm">Book Now</a></li>
                </ul>
             </div>

             <div>
                <h4 className="text-white font-bold mb-6">Contact Us</h4>
                <ul className="space-y-5">
                   <li className="flex gap-3 items-start">
                      <MapPin size={18} className="text-amber-500 mt-1 flex-shrink-0" />
                      <span className="text-zinc-400 text-sm">RAJARHAT, NEW TOWN,<br/>AKANKHA MORE KOLKATA-700135</span>
                   </li>
                   <li className="flex gap-3 items-center">
                      <Mail size={18} className="text-amber-500 flex-shrink-0" />
                      <a href="mailto:contact@sohacardrivers.com" className="text-zinc-400 text-sm hover:text-white">contact@sohacardrivers.com</a>
                   </li>
                   <li className="flex gap-3 items-center">
                      <Phone size={18} className="text-amber-500 flex-shrink-0" />
                      <a href="tel:+916289005906" className="text-white font-bold hover:text-amber-500">+91 6289005906</a>
                   </li>
                </ul>
             </div>

          </div>

          <div className="border-t border-zinc-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
             <p className="text-zinc-500 text-sm">© {(new Date().getFullYear())} Soha Car & Driver Service. All rights reserved.</p>
             <div className="flex gap-4">
                <a href="#" className="text-zinc-500 hover:text-white text-sm">Privacy Policy</a>
                <a href="#" className="text-zinc-500 hover:text-white text-sm">Terms of Service</a>
             </div>
          </div>
       </div>
    </footer>
  );
}
