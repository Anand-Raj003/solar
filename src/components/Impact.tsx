import React from 'react';
import { motion } from 'motion/react';
import { Heart, Globe, Leaf, Users, ShieldCheck } from 'lucide-react';

const commitments = [
  {
    title: 'Sustainable Practices',
    desc: 'Integrating eco-friendly methods in our supply chain to minimize our global environmental footprint.',
    icon: Leaf,
    color: "text-blue-500",
    bg: "bg-blue-50"
  },
  {
    title: 'Community Empowerment',
    desc: 'Creating local employment opportunities and driving regional economic growth through clean technology.',
    icon: Users,
    color: "text-amber-500",
    bg: "bg-amber-50"
  },
  {
    title: 'Clean Energy Access',
    desc: 'Expanding affordable solar power to underserved regions through innovative off-grid and grid-tied solutions.',
    icon: Globe,
    color: "text-blue-500",
    bg: "bg-blue-50"
  }
];

export default function Impact() {
  return (
    <section id="impact" className="section-padding bg-white overflow-hidden noise-overlay">
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="container-wide relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-8 mb-10">
          <div className="lg:w-1/2">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-3 text-primary font-black uppercase tracking-[0.3em] text-[10px] mb-6"
            >
              <div className="w-10 h-[1px] bg-primary/30" />
              Our Mission
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-8 font-black leading-[1.1]"
            >
              Engineering <br />
              <span className="text-primary italic">Legacy for the Planet</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-grey-500 max-w-xl text-sm leading-relaxed"
            >
              At RJ Sunsol, sustainability isn't just a goal; it's our core architecture. We're committed to engineering zero-carbon transformations for a brighter future.
            </motion.p>
          </div>
          
          <div className="lg:w-1/2 grid grid-cols-2 gap-4">
            {[
              '/on-site-construction.png',
              'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&q=80&w=800',
              'https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?auto=format&fit=crop&q=80&w=800',
              'https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&q=80&w=800'
            ].map((src, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.8 }}
                className={`overflow-hidden rounded-[40px] shadow-2xl ${i % 2 !== 0 ? 'mt-8' : ''}`}
              >
                <img src={src} className="w-full h-full object-cover aspect-square hover:scale-105 transition-transform duration-[1.5s] grayscale-[20%] hover:grayscale-0" alt="Impact" />
              </motion.div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {commitments.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-grey-50/50 backdrop-blur-sm p-10 lg:p-12 rounded-[40px] hover:bg-white hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.08)] transition-all duration-500 border border-transparent hover:border-grey-100 group"
            >
              <div className={`${item.bg} w-16 h-16 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-lg shadow-grey-200/50`}>
                <item.icon className={`w-8 h-8 ${item.color}`} />
              </div>
              <h4 className="text-xl font-black text-grey-900 mb-4 group-hover:text-primary transition-colors">{item.title}</h4>
              <p className="text-grey-500 font-medium leading-relaxed text-[13px] group-hover:text-grey-700 transition-colors">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
