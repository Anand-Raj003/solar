import React from 'react';
import { motion } from 'motion/react';
import { Wrench, CheckCircle, Phone, Shield, Clock, Users, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const supportServices = [
  {
    icon: CheckCircle,
    title: "Performance Check-Ups",
    desc: "Routine system inspections to keep your solar output at its maximum potential."
  },
  {
    icon: Clock,
    title: "Quick Response",
    desc: "Fast resolution to any service request, ensuring your systems are always up."
  },
  {
    icon: Wrench,
    title: "Preventive Care",
    desc: "Scheduled maintenance to extend system life and maintain peak efficiency."
  },
  {
    icon: Shield,
    title: "On-Site Support",
    desc: "Expert technicians available for hands-on service within 24-48 hours."
  },
  {
    icon: Phone,
    title: "Priority Hotline",
    desc: "Easy access to dedicated support team for technical queries and guidance."
  },
  {
    icon: Users,
    title: "Proactive Monitoring",
    desc: "Continuous system monitoring to identify and fix issues before they occur."
  }
];

export default function AfterSalesSupport() {
  const navigate = useNavigate();

  return (
    <section className="section-padding bg-grey-50/30 relative overflow-hidden noise-overlay">
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[100px] translate-x-1/3 -translate-y-1/3 pointer-events-none" />
      
      <div className="container-wide relative z-10">
        <div className="flex flex-col lg:flex-row gap-6 items-end justify-between mb-8">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-3 text-primary font-black uppercase tracking-[0.3em] text-[10px] mb-6"
            >
              <div className="w-10 h-[1px] bg-primary/30" />
              Support Ecosystem
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-black leading-[1.1]"
            >
              Our Commitment <br />
              <span className="text-primary italic">Doesn't End at Installation</span>
            </motion.h2>
          </div>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-grey-500 max-w-sm text-sm border-l-2 border-primary/20 pl-8 leading-relaxed"
          >
            We provide a lifecycle-focused support structure that ensures your energy asset performs for 25+ years.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-10">
          {supportServices.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-8 rounded-[32px] border border-grey-100 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.05)] hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.1)] transition-all duration-700 group"
            >
              <div className="w-12 h-12 bg-grey-50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary group-hover:scale-110 transition-all duration-500">
                <service.icon className="w-6 h-6 text-primary group-hover:text-white transition-colors duration-500" />
              </div>
              <h3 className="text-lg font-black text-grey-900 mb-4 group-hover:text-primary transition-colors duration-500">{service.title}</h3>
              <p className="text-grey-500 font-medium leading-relaxed text-[13px] group-hover:text-grey-700 transition-colors duration-500">{service.desc}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-[#0f172a] p-10 md:p-14 rounded-[40px] relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-10 shadow-2xl"
        >
          <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-primary/10 rounded-full blur-[80px] -mr-40 -mt-40 pointer-events-none" />
          
          <div className="relative z-10 max-w-xl text-center md:text-left">
            <h3 className="text-3xl md:text-4xl font-black text-white mb-6 leading-tight">
              Experiencing an Issue? <br />
              <span className="text-primary">We're Here to Help.</span>
            </h3>
            <p className="text-grey-400 font-medium text-sm leading-relaxed mb-0">
              Our technical team is available 24/7 to ensure your solar output remains optimized and safe. Reliable support is just a click away.
            </p>
          </div>
          
          <div className="relative z-10 flex flex-col sm:flex-row gap-4">
            <button 
              onClick={() => window.open('tel:+910000000000')}
              className="flex items-center justify-center gap-3 px-8 py-4 bg-primary text-white rounded-full font-black text-xs uppercase tracking-widest hover:bg-white hover:text-primary transition-all shadow-xl shadow-primary/20 active:scale-95"
            >
              <Phone className="w-4 h-4" />
              Call Support
            </button>
            <button 
              onClick={() => navigate('/contact')}
              className="flex items-center justify-center gap-3 px-8 py-4 bg-white/5 text-white border border-white/10 rounded-full font-black text-xs uppercase tracking-widest hover:bg-white/10 transition-all backdrop-blur-md active:scale-95"
            >
              Raise Ticket
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}