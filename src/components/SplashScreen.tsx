import { motion } from 'motion/react';
import { Car } from 'lucide-react';
import { useEffect } from 'react';
import Logo from './Logo';

export default function SplashScreen({ onComplete }: { onComplete: () => void }) {
  useEffect(() => {
    // Hide the splash screen after 2.5 seconds
    const timer = setTimeout(() => {
      onComplete();
    }, 2500);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div 
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
      className="fixed inset-0 z-[1000] bg-zinc-950 flex flex-col items-center justify-center overflow-hidden"
    >
      <motion.div 
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 flex flex-col items-center"
      >
        <Logo size="2xl" className="flex-col !gap-8" />

        {/* Needle precise loading line */}
        <motion.div 
          initial={{ opacity: 0, width: 0 }}
          animate={{ opacity: 1, width: 100 }}
          transition={{ delay: 0.8, duration: 1.5, ease: "easeInOut" }}
          className="mt-16 h-[1px] bg-amber-500/50"
        >
           <motion.div 
             animate={{ x: [0, 100, 0] }}
             transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
             className="w-1/3 h-full bg-white shadow-[0_0_8px_#fff]"
           />
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
