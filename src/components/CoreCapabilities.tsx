import React from 'react';
import { motion } from 'motion/react';
import { Settings, ShoppingCart, Wrench, ClipboardList, Shield, Zap } from 'lucide-react';

export default function CoreCapabilities() {
  const capabilities = [
    {
      icon: Settings,
      title: "Engineering & System Design",
      desc: "Data-driven design strategies tailored to maximize system efficiency and long-term output."
    },
    {
      icon: ShoppingCart,
      title: "Procurement & Supply Chain",
      desc: "Strategic sourcing of high-performance components from trusted, certified manufacturers."
    },
    {
      icon: Wrench,
      title: "Installation & Commissioning",
      desc: "Disciplined execution ensuring seamless system integration and performance readiness."
    },
    {
      icon: ClipboardList,
      title: "Project Management",
      desc: "Structured oversight that aligns planning, coordination, and quality across all stages."
    },
    {
      icon: Shield,
      title: "Operation & Maintenance (O&M)",
      desc: "Lifecycle-focused support ensuring consistent performance and operational stability."
    },
    {
      icon: Zap,
      title: "Turnkey Solar Solutions",
      desc: "Complete solar infrastructure delivery under a single accountable partner."
    }
  ];

  return (
    <section className="py-12 bg-grey-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-8"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-grey-900 leading-tight mb-6">
            Our Core Capabilities
          </h2>
          <p className="text-lg text-grey-600 max-w-3xl mx-auto">
            Built for business performance, reliability, and long-term value.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {capabilities.map((capability, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white p-8 rounded-xl shadow-sm border border-grey-200 hover:shadow-lg transition-all group"
            >
              <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                <capability.icon className="w-8 h-8 text-primary group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl font-bold text-grey-900 mb-4">{capability.title}</h3>
              <p className="text-grey-600 leading-relaxed">{capability.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}