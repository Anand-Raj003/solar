import React from 'react';
import { motion } from 'motion/react';
import { Building2, Home, Zap, Heart, ShieldCheck, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const businessBenefits = [
  "Lower electricity costs and stabilize energy planning",
  "Reduce carbon footprints and meet ESG goals",
  "Faster ROI with expert project management",
  "Professional O&M for long-term reliability"
];

const homeBenefits = [
  "Slash electricity bills with solar power",
  "Energy independence and reliable backup",
  "Durable systems built for efficiency",
  "Contribute to a greener future"
];

export default function SolarBenefits() {
  const navigate = useNavigate();

  return (
    <section className="section-padding bg-white relative overflow-hidden noise-overlay">
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-primary/5 rounded-full -translate-y-1/2 -translate-x-1/2 blur-[100px] pointer-events-none" />
      
      <div className="container-wide relative z-10">
        <div className="text-center mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 text-primary font-black uppercase tracking-[0.3em] text-[10px] mb-6"
          >
            Solar Benefits
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mb-8 font-black"
          >
            Clean Energy That <span className="text-primary italic">Empowers Everyone</span>
          </motion.h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* For Businesses */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="group relative bg-[#0f172a] text-white p-10 lg:p-14 rounded-[40px] overflow-hidden shadow-2xl hover:shadow-[0_50px_100px_-20px_rgba(5,150,105,0.2)] transition-all duration-700"
          >
            <div className="absolute top-0 right-0 w-80 h-80 bg-primary/10 rounded-full blur-[100px] -mr-40 -mt-40 group-hover:bg-primary/20 transition-all duration-700" />
            
            <div className="relative z-10">
              <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center mb-8 shadow-2xl shadow-primary/40 group-hover:scale-110 transition-transform duration-500">
                <Building2 className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl lg:text-3xl font-black mb-4 group-hover:text-primary transition-colors">For Business & Industry</h3>
              <p className="text-grey-400 text-sm font-medium leading-relaxed mb-10 max-w-lg">
                Large-scale solar projects that reduce operational overhead, strengthen sustainability targets, and deliver measurable financial ROI.
              </p>

              <div className="grid sm:grid-cols-1 gap-5 mb-12">
                {businessBenefits.map((benefit, index) => (
                  <div key={index} className="flex items-center gap-4 group/item">
                    <div className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center group-hover/item:bg-primary/20 transition-colors">
                      <ShieldCheck className="w-4 h-4 text-primary" />
                    </div>
                    <span className="text-white/70 text-sm font-medium transition-colors group-hover/item:text-white">{benefit}</span>
                  </div>
                ))}
              </div>

              <button 
                onClick={() => navigate('/contact')}
                className="w-full sm:w-auto px-10 py-4 bg-primary text-white rounded-full font-black text-sm transition-all shadow-xl shadow-primary/20 hover:bg-white hover:text-primary active:scale-95"
              >
                Inquire Solutions
              </button>
            </div>
          </motion.div>

          {/* For Homes */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="group relative bg-grey-50 p-10 lg:p-14 rounded-[40px] border border-grey-100 overflow-hidden hover:bg-white hover:shadow-[0_50px_100px_-20px_rgba(0,0,0,0.1)] transition-all duration-700"
          >
            <div className="absolute top-0 right-0 w-80 h-80 bg-secondary/10 rounded-full blur-[100px] -mr-40 -mt-40" />
            
            <div className="relative z-10">
              <div className="w-16 h-16 bg-white border border-grey-100 rounded-2xl flex items-center justify-center mb-8 shadow-xl group-hover:scale-110 transition-transform duration-500">
                <Home className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-2xl lg:text-3xl font-black text-grey-900 mb-4 group-hover:text-primary transition-colors">For Homes & Residents</h3>
              <p className="text-grey-500 text-sm font-medium leading-relaxed mb-10 max-w-lg">
                Affordable rooftop solar that makes clean energy accessible, cutting monthly bills and ensuring reliable green power for your family.
              </p>

              <div className="grid sm:grid-cols-1 gap-5 mb-12">
                {homeBenefits.map((benefit, index) => (
                  <div key={index} className="flex items-center gap-4 group/item">
                    <div className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center group-hover/item:bg-primary transition-colors">
                      <Zap className="w-4 h-4 text-primary group-hover/item:text-white" />
                    </div>
                    <span className="text-grey-600 text-sm font-medium transition-colors group-hover/item:text-grey-900">{benefit}</span>
                  </div>
                ))}
              </div>

              <button 
                onClick={() => navigate('/contact')}
                className="w-full sm:w-auto px-10 py-4 bg-grey-900 text-white rounded-full font-black text-sm transition-all shadow-xl hover:bg-primary active:scale-95"
              >
                Get Residential Quote
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}