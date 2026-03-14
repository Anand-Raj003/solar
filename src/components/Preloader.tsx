import React, { useEffect } from 'react';
import { motion } from 'motion/react';

interface PreloaderProps {
  onComplete: () => void;
  key?: React.Key;
}

export default function Preloader({ onComplete }: PreloaderProps) {
  useEffect(() => {
    // Hold the loading screen so total duration is 2 seconds
    const timer = setTimeout(() => {
      onComplete();
    }, 1200);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, visibility: 'hidden' }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
      className="fixed inset-0 z-[100] bg-white flex flex-col items-center justify-center overflow-hidden"
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 1.5, opacity: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative flex flex-col items-center justify-center"
      >
        <div className="w-32 h-32 md:w-48 md:h-48 bg-white rounded-3xl flex items-center justify-center p-4 shadow-2xl shadow-primary/20 relative z-10">
          <motion.img
            src="/logo.png"
            alt="RJ Sunsol Loader"
            initial={{ scale: 1 }}
            animate={{ scale: 1.15 }}
            transition={{
              duration: 1,
              repeat: Infinity,
              repeatType: "reverse",
              ease: "easeInOut"
            }}
            className="w-full h-full object-contain filter drop-shadow-2xl"
          />
        </div>
        
        {/* Expanding Glow Effect behind logo */}
        <motion.div
          animate={{
            scale: [1, 2, 1],
            opacity: [0.5, 0.1, 0.5],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 md:w-64 md:h-64 bg-primary/30 blur-3xl rounded-full z-0 pointer-events-none"
        />

        {/* Loading text below logo */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-8 flex items-center gap-2"
        >
          <span className="text-grey-900 font-bold tracking-widest uppercase text-sm">Loading</span>
          <div className="flex gap-1">
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15 }}
                className="w-1.5 h-1.5 bg-primary rounded-full"
              />
            ))}
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
