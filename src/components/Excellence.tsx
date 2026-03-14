import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, Users, Lightbulb, TrendingUp } from 'lucide-react';

const pillars = [
  {
    title: 'Advanced Engineering',
    desc: 'Our expert engineers design systems optimized for maximum energy generation using advanced simulation tools and precision modeling.',
    icon: Lightbulb
  },
  {
    title: 'Global Supply Chain',
    desc: 'We partner with Tier-1 global suppliers to ensure only the highest quality, high-efficiency components are used in our projects.',
    icon: CheckCircle2
  },
  {
    title: 'Turnkey Execution',
    desc: 'Our skilled project management teams ensure seamless, timely delivery and adherence to the highest global safety and quality standards.',
    icon: Users
  },
  {
    title: 'Asset Management',
    desc: 'Continuous monitoring and data-driven insights to ensure your solar asset performs at its peak throughout its entire lifecycle.',
    icon: TrendingUp
  }
];

export default function Excellence() {
  return (
    <section id="excellence" className="section-padding bg-white relative overflow-hidden noise-overlay">
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-secondary/5 rounded-full translate-y-1/2 -translate-x-1/2 blur-[80px] pointer-events-none" />
      
      <div className="container-wide relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 text-primary font-black uppercase tracking-[0.3em] text-xs mb-6">
              Our Excellence
            </div>
            <h3 className="mb-8 font-black">
              Pioneering the Solar Revolution with <span className="text-primary italic">Global Standards</span>
            </h3>
            <p className="text-grey-500 mb-10">
              With over two decades of expertise, RJ Sunsol Green Energy is committed to delivering world-class solar energy solutions. 
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {pillars.map((pillar, index) => (
                <motion.div 
                  key={pillar.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 + 0.3 }}
                  className="group relative"
                >
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-primary/10 rounded-xl group-hover:bg-primary group-hover:text-white transition-all">
                      <pillar.icon className="w-6 h-6 text-primary group-hover:text-white" />
                    </div>
                    <div>
                      <h4 className="font-black text-grey-900 mb-1 tracking-tight">{pillar.title}</h4>
                      <p className="text-sm text-grey-500 font-medium leading-normal">{pillar.desc}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* New Image Side */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="relative"
          >
            <div className="relative aspect-[4/5] rounded-[40px] overflow-hidden shadow-3xl border-4 border-white/50 backdrop-blur-sm group">
              <img 
                src="/excellence-bg.png" 
                alt="Solar Farm"
                className="w-full h-full object-cover grayscale-[10%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-[2s]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-grey-900/60 via-transparent to-transparent" />
            </div>
            
            {/* Stats Overlay */}
            <motion.div 
              initial={{ x: 30, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="absolute -bottom-6 -right-6 bg-white/40 backdrop-blur-2xl p-8 rounded-[32px] shadow-[0_30px_60px_-15px_rgba(0,0,0,0.15)] border border-white/60 max-w-[280px]"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/30">
                  <CheckCircle2 className="text-white w-6 h-6" />
                </div>
                <div>
                  <div className="text-3xl font-black text-grey-900 tracking-tighter">99.8%</div>
                  <div className="text-[9px] text-grey-400 uppercase font-black tracking-widest leading-none">Plant Uptime</div>
                </div>
              </div>
              <p className="text-grey-600 font-medium leading-relaxed text-[12px]">
                Our rigorous quality standards ensure industry-leading performance and long-term asset reliability.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
