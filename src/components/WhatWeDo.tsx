import React from 'react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle, ArrowRight, Cog, Truck, PieChart, ShieldCheck, Zap, Layers } from 'lucide-react';

const activities = [
  {
    title: "Engineering & System Design",
    desc: "Data-driven design strategies tailored to maximize system efficiency and long-term output. High-precision 3D modeling for optimal placement.",
    icon: Cog,
    color: "bg-blue-500"
  },
  {
    title: "Procurement & Supply Chain",
    desc: "Strategic sourcing of high-performance Tier-1 components from trusted, certified global manufacturers.",
    icon: Truck,
    color: "bg-blue-500"
  },
  {
    title: "Installation & Commissioning",
    desc: "Disciplined execution ensuring seamless system integration and performance readiness by certified engineers.",
    icon: Zap,
    color: "bg-amber-500"
  },
  {
    title: "Project Management",
    desc: "Structured oversight that aligns planning, coordination, and quality across all stages of the solar lifecycle.",
    icon: PieChart,
    color: "bg-purple-500"
  },
  {
    title: "Operation & Maintenance",
    desc: "Lifecycle-focused support ensuring consistent performance, real-time monitoring, and operational stability.",
    icon: ShieldCheck,
    color: "bg-rose-500"
  },
  {
    title: "Turnkey Solar Solutions",
    desc: "Complete solar infrastructure delivery under a single accountable partner. From concept to power generation.",
    icon: Layers,
    color: "bg-cyan-500"
  }
];

export default function WhatWeDo() {
  const navigate = useNavigate();
  return (
    <section className="section-padding bg-white relative overflow-hidden noise-overlay">
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2" />
      
      <div className="container-wide relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 mb-16">
          <div className="lg:w-1/2">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-6 font-black text-4xl md:text-5xl"
            >
              What Do We <br />
              <span className="text-primary italic">Carry Out?</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-grey-500 text-lg leading-relaxed border-l-4 border-primary/20 pl-6"
            >
              We offer full-scope solar energy solutions that enable businesses and industries to transition to clean, 
              sustainable power. Our integrated framework oversees every phase of your solar journey.
            </motion.p>
          </div>
          
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="lg:w-1/2 w-full"
          >
            <div className="relative rounded-[2rem] overflow-hidden shadow-2xl shadow-primary/10 group aspect-[16/9] lg:aspect-auto lg:h-[350px]">
              <div className="absolute inset-0 bg-primary/10 group-hover:bg-transparent transition-colors duration-500 z-10 pointer-events-none" />
              <img 
                src="/what-we-do-image.png" 
                alt="Solar Architecture and Engineering" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {activities.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group p-8 rounded-[32px] bg-grey-50 border border-grey-100 hover:bg-white hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.08)] transition-all duration-500"
            >
              <div className={`${item.color} w-14 h-14 rounded-2xl flex items-center justify-center mb-8 shadow-lg group-hover:rotate-12 transition-transform duration-500`}>
                <item.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-lg font-bold text-grey-900 mb-4 group-hover:text-primary transition-colors">{item.title}</h3>
              <p className="text-grey-500 leading-relaxed font-medium mb-6 text-sm">
                {item.desc}
              </p>
              <div className="flex items-center gap-2 text-primary font-bold text-xs opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:translate-x-2">
                Learn Details <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-center mt-8"
        >
          <button 
            onClick={() => navigate('/services')}
            className="inline-flex items-center gap-3 px-8 py-4 bg-grey-900 text-white rounded-full font-black text-sm hover:bg-primary transition-all shadow-xl hover:shadow-primary/30 active:scale-95"
          >
            View All Services
            <ArrowRight className="w-5 h-5" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}