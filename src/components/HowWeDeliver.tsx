import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Search, PenTool, ShoppingBag, Wrench, CheckCircle, Settings, ClipboardList } from 'lucide-react';

const steps = [
  {
    icon: Search,
    title: "Assessment",
    desc: "Comprehensive site evaluations and energy auditing to identify the exact potential and ROI for your solar transition.",
    color: "from-blue-500 to-cyan-400"
  },
  {
    icon: PenTool,
    title: "Eco-Design",
    desc: "Bespoke technical engineering ensuring maximum energy yield and seamless integration with your existing infrastructure.",
    color: "from-blue-500 to-cyan-400"
  },
  {
    icon: ShoppingBag,
    title: "Procurement",
    desc: "Fast-track sourcing of industry-leading modules and inverters via our robust global supply network.",
    color: "from-amber-500 to-orange-400"
  },
  {
    icon: Wrench,
    title: "Execution",
    desc: "Precision installation by specialist teams adhering to international safety and quality standards.",
    color: "from-rose-500 to-red-400"
  },
  {
    icon: CheckCircle,
    title: "Deployment",
    desc: "Formal testing and grid integration with real-time performance monitoring dashboard setup.",
    color: "from-indigo-500 to-violet-400"
  },
  {
    icon: Settings,
    title: "Hyper-Care",
    desc: "24/7 priority maintenance and proactive optimization to ensure your system never goes dark.",
    color: "from-grey-700 to-grey-900"
  }
];

export default function HowWeDeliver() {
  return (
    <section className="section-padding bg-grey-50/30 relative overflow-hidden noise-overlay">
      {/* Mesh Gradient Background */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/20 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-secondary/10 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2" />
      </div>

      <div className="container-wide relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-8 gap-8">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 text-primary font-black uppercase tracking-[0.3em] text-[10px] mb-4"
            >
              <div className="w-8 h-[1px] bg-primary" />
              Our Methodology
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="mb-6 font-black"
            >
              A Proven <span className="text-secondary italic">Step-By-Step</span> Result Delivery
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-grey-500 max-w-sm border-l-2 border-primary/20 pl-6 text-sm"
          >
            We eliminate complexity from the solar transition using a disciplined framework focused on speed and reliability.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="relative group h-full"
            >
              <div className="bg-white rounded-[32px] p-8 h-full border border-grey-100 shadow-xl shadow-grey-200/30 group-hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.1)] group-hover:-translate-y-3 transition-all duration-700 overflow-hidden relative">
                <div className="absolute inset-0 bg-gradient-to-br from-white via-white to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                
                {/* Background Number */}
                <div className="absolute top-6 right-6 text-7xl font-black text-grey-50 leading-none pointer-events-none group-hover:text-primary/10 transition-colors duration-700">
                  0{index + 1}
                </div>

                <div className="relative z-10">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${step.color} flex items-center justify-center mb-8 shadow-lg group-hover:scale-110 transition-transform duration-500`}>
                    <step.icon className="w-6 h-6 text-white" />
                  </div>

                  <h3 className="text-xl font-black text-grey-900 mb-4 group-hover:text-primary transition-colors duration-500">{step.title}</h3>
                  <p className="text-grey-500 leading-relaxed font-medium text-sm group-hover:text-grey-700 transition-colors duration-500">
                    {step.desc}
                  </p>
                </div>

                {/* Decorative bar */}
                <div className="absolute bottom-0 left-0 w-0 h-1.5 bg-gradient-to-r from-primary to-secondary group-hover:w-full transition-all duration-700" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}