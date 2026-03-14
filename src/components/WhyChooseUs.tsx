import React from 'react';
import { motion } from 'motion/react';
import { Shield, DollarSign, Factory, TrendingUp, Wrench, Award, CheckCircle2 } from 'lucide-react';

const reasons = [
  {
    icon: Shield,
    title: "End-to-End EPC Expertise",
    desc: "Single-point responsibility across engineering, procurement, installation, commissioning, and maintenance.",
    color: "text-blue-500",
    bg: "bg-blue-50"
  },
  {
    icon: DollarSign,
    title: "Lower Energy Costs",
    desc: "Solar solutions designed to reduce electricity expenses and protect against rising grid tariffs.",
    color: "text-amber-500",
    bg: "bg-amber-50"
  },
  {
    icon: Factory,
    title: "Seamless Integration",
    desc: "Deploy solar plants within active environments without operational disruption to your facility.",
    color: "text-blue-500",
    bg: "bg-blue-50"
  },
  {
    icon: TrendingUp,
    title: "Consistent Output",
    desc: "Structured project management ensures predictable energy generation and dependable performance.",
    color: "text-purple-500",
    bg: "bg-purple-50"
  },
  {
    icon: Wrench,
    title: "Lifecycle Maintenance",
    desc: "Professional operation and maintenance practices that prioritize uptime and asset longevity.",
    color: "text-rose-500",
    bg: "bg-rose-50"
  },
  {
    icon: Award,
    title: "100+ MW Delivered",
    desc: "Proven scale and regional expertise across Tamil Nadu for private enterprises and businesses.",
    color: "text-cyan-500",
    bg: "bg-cyan-50"
  }
];

export default function WhyChooseUs() {
  return (
    <section className="section-padding relative overflow-hidden bg-grey-900">
      {/* Background Image Setup */}
      <div className="absolute inset-0 z-0">
        <img 
          src="/solar-project-main.jpg" 
          alt="Why Trust RJ Sunsol"
          className="w-full h-full object-cover opacity-50 mix-blend-overlay"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-grey-900/90 via-grey-900/60 to-grey-900/90" />
      </div>

      <div className="container-wide relative z-10">
        <div className="flex flex-col lg:flex-row gap-6 items-start mb-12">
          <div className="lg:w-1/2">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-3 text-blue-400 font-black uppercase tracking-[0.3em] text-[10px] mb-6"
            >
              <div className="w-10 h-[1px] bg-blue-400/30" />
              The Edge
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-8 font-black leading-[1.1] text-white"
            >
              Why Businesses <br />
              <span className="text-blue-400 italic">Trust RJ Sunsol</span>
            </motion.h2>
          </div>
          <div className="lg:w-1/2 lg:pt-8">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-grey-300 max-w-xl text-sm leading-relaxed border-l-2 border-blue-400/30 pl-8"
            >
              We don't just install panels; we engineer long-term energy assets that deliver measurable financial and environmental returns.
            </motion.p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative bg-white p-8 rounded-[32px] shadow-[0_30px_60px_-15px_rgba(0,0,0,0.05)] border border-grey-100 hover:border-primary/20 transition-all duration-700 hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.1)] hover:-translate-y-2"
            >
              <div className={`${reason.bg} w-14 h-14 rounded-2xl flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 group-hover:rotate-6 transition-all duration-500`}>
                <reason.icon className={`w-7 h-7 ${reason.color}`} />
              </div>
              <h3 className="text-lg font-black text-grey-900 mb-4 group-hover:text-primary transition-colors duration-500">{reason.title}</h3>
              <p className="text-grey-500 font-medium leading-relaxed mb-8 text-[13px] group-hover:text-grey-700 transition-colors duration-500">
                {reason.desc}
              </p>
              <div className="flex items-center gap-3 text-grey-300 group-hover:text-primary transition-colors duration-500">
                <CheckCircle2 className="w-4 h-4" />
                <span className="text-[10px] font-black uppercase tracking-[0.2em]">Verified Advantage</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}