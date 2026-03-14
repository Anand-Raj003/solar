import React from 'react';
import { motion } from 'motion/react';

const partners = [
  "Adani Solar", "Tata Power", "Waaree", "Vikram Solar", "Loom Solar", "Havells"
];

export default function TrustStrip() {
  return (
    <div className="py-8 bg-grey-50/50 backdrop-blur-sm border-y border-grey-100/50 overflow-hidden relative noise-overlay">
      <div className="container-wide mb-8 text-center relative z-20">
        <p className="text-[9px] font-black text-grey-400 uppercase tracking-[0.4em]">Strategic Channel Partners & Tier-1 Suppliers</p>
      </div>
      
      <div className="flex w-[200%] md:w-full">
        <motion.div 
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="flex items-center gap-8 md:gap-6 px-8 min-w-full"
        >
          {partners.concat(partners).map((partner, index) => (
            <div key={index} className="flex items-center gap-3 group cursor-pointer grayscale hover:grayscale-0 transition-all duration-700">
              <div className="w-9 h-9 bg-white rounded-xl flex items-center justify-center font-black text-grey-300 group-hover:text-primary group-hover:shadow-lg group-hover:shadow-primary/10 transition-all border border-grey-100 italic text-sm">
                {partner[0]}
              </div>
              <span className="text-xl font-black text-grey-200 group-hover:text-grey-900 transition-all tracking-tighter">
                {partner.toUpperCase()}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
      
      <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-white to-transparent z-10" />
      <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-white to-transparent z-10" />
    </div>
  );
}
