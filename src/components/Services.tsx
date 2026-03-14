import React from 'react';
import { motion } from 'motion/react';
import { Zap, Home, Shield, Droplets, Factory, ArrowUpRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { cn } from '../lib/utils';

const servicesData = [
  {
    title: 'EPC Services',
    desc: 'Complete solar infrastructure delivery from concept to commissioning with end-to-end engineering, procurement, and construction.',
    icon: Factory,
    color: 'bg-blue-500',
    image: 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&q=80&w=800'
  },
  {
    title: 'Installation & Commissioning',
    desc: 'Precision installation with performance-focused system activation ensuring seamless integration and optimal energy output.',
    icon: Shield,
    color: 'bg-indigo-500',
    image: 'https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&q=80&w=800'
  },
  {
    title: 'Project Management',
    desc: 'Structured oversight ensuring seamless coordination, quality monitoring, and controlled delivery across all project stages.',
    icon: Zap,
    color: 'bg-orange-500',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800'
  },
  {
    title: 'Operation & Maintenance',
    desc: 'Lifecycle-focused support ensuring consistent performance, preventive care, and long-term asset reliability.',
    icon: Droplets,
    color: 'bg-purple-500',
    image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=800'
  },
  {
    title: 'Residential Rooftop Solar',
    desc: 'Smart rooftop solar solutions designed for efficiency, savings, and dependable energy for homes and households.',
    icon: Home,
    color: 'bg-cyan-500',
    image: 'https://images.unsplash.com/photo-1613665813446-82a78c468a1d?auto=format&fit=crop&q=80&w=800'
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.25, 0.1, 0.25, 1.0]
    }
  }
};

export default function Services() {
  const navigate = useNavigate();

  return (
    <section id="services" className="section-padding bg-white relative">
      <div className="container-wide">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-6"
        >
          <div className="max-w-2xl">
            <h2 className="text-primary font-bold uppercase tracking-[0.3em] text-xs mb-4">Our Services</h2>
            <h3 className="leading-tight">
              Complete Solar Power Solutions | Engineering to Maintenance
            </h3>
            <p className="text-grey-500 mt-6">
              Our expertise includes large-scale EPC projects, accurate installation and commissioning, professional project management, and dependable maintenance services that keep solar plants running at their best.
            </p>
          </div>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {servicesData.map((service, index) => (
            <motion.div 
              key={service.title}
              variants={itemVariants}
              className={cn(
                "group relative overflow-hidden rounded-3xl bg-slate-50 border border-slate-100 transition-all hover:shadow-2xl hover:-translate-y-2",
                index === 0 ? "lg:col-span-2 lg:row-span-1" : ""
              )}
            >
              <div className="absolute inset-0 z-0">
                <img
                  src={service.image}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  className="w-full h-full object-cover opacity-10 group-hover:opacity-20 transition-opacity duration-500"
                  referrerPolicy="no-referrer"
                />
              </div>
              
              <div className="relative z-10 p-8 h-full flex flex-col">
                <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110", service.color)}>
                  <service.icon className="w-7 h-7 text-white" />
                </div>
                
                <h4 className="text-2xl font-bold text-slate-900 mb-4 group-hover:text-primary transition-colors">
                  {service.title}
                </h4>
                <p className="text-slate-600 mb-8 flex-grow leading-relaxed">
                  {service.desc}
                </p>
                
                <button 
                  onClick={() => navigate('/services')}
                  className="flex items-center gap-2 font-bold text-primary group/btn focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary rounded-md px-2 py-1 -ml-2"
                  aria-label={`Learn more about ${service.title}`}
                >
                  Learn More
                  <ArrowUpRight className="w-5 h-5 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
