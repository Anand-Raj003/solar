import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Sun, Zap, Globe, Shield, CheckCircle } from 'lucide-react';

import { useNavigate } from 'react-router-dom';

const stats = [
  { label: 'Installed Capacity', value: '22.3 GW', icon: Sun },
  { label: 'Solar Projects', value: '5.4 GW', icon: Zap },
  { label: 'Global Presence', value: '24+', icon: Globe },
  { label: 'Years Experience', value: '35+', icon: Shield },
];

export default function Hero() {
  const navigate = useNavigate();

  return (
    <section id="hero" className="relative min-h-[90vh] flex flex-col justify-center bg-white overflow-hidden pt-32 pb-20 noise-overlay aurora-bg">
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 bg-white/40 pointer-events-none" />
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/5 to-transparent pointer-events-none" />
      <div className="absolute -top-24 -right-24 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px] mix-blend-multiply" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-secondary/5 rounded-full blur-[100px] mix-blend-multiply" />
      
      <div className="container-wide w-full relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          {/* Content Side */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            >
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary/10 border border-primary/20 mb-10 shadow-sm"
              >
                <div className="w-2.5 h-2.5 rounded-full bg-primary animate-pulse" />
                <span className="text-sm font-black text-primary uppercase tracking-[0.2em] font-display">Solar Leadership Since 1990</span>
              </motion.div>

              <h1 className="leading-[0.9] mb-12">
                Accelerating <br />
                <span className="text-primary italic font-medium relative inline-block">
                  Global
                 
                </span>
                <br />
                Net <span className="text-outline">Zero</span>
              </h1>
              
              <p className="text-grey-500 mb-12 max-w-xl">
                Cleaner, brighter future with world-class Renewable Energy solutions. 
              </p>

              <div className="flex flex-wrap gap-6 items-center">
                <motion.button
                  whileHover={{ scale: 1.05, x: 5 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => navigate('/services')}
                  className="group flex items-center gap-4 bg-primary text-white px-10 py-5 rounded-full font-black text-lg shadow-2xl shadow-primary/40 hover:bg-primary-dark transition-all"
                >
                  Explore More
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </motion.button>
                
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => navigate('/contact')}
                  className="flex items-center gap-3 bg-white text-grey-900 px-8 py-5 rounded-full font-black text-lg border border-grey-200 hover:border-primary transition-all shadow-xl shadow-grey-100"
                >
                  Get a Quote
                </motion.button>
              </div>
            </motion.div>
          </div>

          {/* Visual Side */}
          <div className="relative flex justify-center items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-[650px] aspect-square"
            >
              {/* Complex Animated Background */}
              <div className="absolute inset-0 rounded-full border-2 border-dashed border-primary/20 animate-[spin_40s_linear_infinite]" />
              <div className="absolute inset-20 rounded-full border border-primary/10 animate-[spin_30s_linear_infinite_reverse]" />
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10 rounded-full blur-3xl opacity-50" />
              
              {/* The Globe Image */}
              <div className="relative z-10 w-full h-full p-2 flex items-center justify-center">
                <motion.div
                  className="relative w-[90%] aspect-square rounded-full overflow-hidden shadow-[0_45px_100px_rgba(0,0,0,0.3)] border-4 border-white isolate"
                  animate={{ 
                    y: [-15, 15, -15],
                    rotate: [-1, 1, -1]
                  }}
                  transition={{ 
                    duration: 12, 
                    repeat: Infinity, 
                    ease: "easeInOut" 
                  }}
                >
                  <img
                    src="/solar-project-main.jpg"
                    alt="RJ Sunsol Project"
                    className="w-full h-full object-cover scale-[1.03] hover:scale-110 transition-transform duration-1000"
                  />
                  {/* Subtle 3D spherical inner shadow */}
                  <div className="absolute inset-0 rounded-full shadow-[inset_-10px_-20px_50px_rgba(0,0,0,0.5),inset_10px_10px_30px_rgba(255,255,255,0.2)] pointer-events-none" />
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Unified Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-0 p-1.5 bg-white/40 backdrop-blur-2xl rounded-[40px] border border-white/60 shadow-[0_30px_80px_-15px_rgba(0,0,0,0.1)] overflow-hidden"
        >
          {stats.map((stat, idx) => (
            <div key={idx} className="group flex flex-col items-center py-8 px-6 hover:bg-white/60 transition-all duration-500 border-r last:border-0 border-grey-100/50">
              <div className="p-2.5 bg-primary/10 rounded-2xl mb-4 group-hover:bg-primary group-hover:text-white transition-all duration-500 shadow-sm group-hover:shadow-lg group-hover:shadow-primary/30 group-hover:-translate-y-1">
                <stat.icon className="w-6 h-6 text-primary group-hover:text-white transition-colors" />
              </div>
              <div className="text-3xl lg:text-4xl font-black text-grey-900 mb-1 tracking-tighter group-hover:text-primary transition-colors">{stat.value}</div>
              <p className="text-[9px] font-black text-grey-400 uppercase tracking-[0.2em]">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

