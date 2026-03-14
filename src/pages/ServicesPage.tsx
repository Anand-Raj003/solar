import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  Settings,
  Wrench,
  ClipboardList,
  Shield,
  Home,
  Factory,
  Building2,
  Stethoscope,
  Sprout,
  ArrowRight,
  CheckCircle,
  Users,
  Award,
  Zap
} from 'lucide-react';

export default function ServicesPage() {
  const [activeTab, setActiveTab] = useState('epc');
  const navigate = useNavigate();

  const services = [
    {
      id: 'epc',
      title: 'EPC Services',
      icon: Factory,
      image: 'https://images.unsplash.com/photo-1509391366360-1e97f52cefd4?auto=format&fit=crop&q=80&w=1200',
      shortDesc: 'Complete solar infrastructure delivery from concept to commissioning',
      longDesc: 'Our EPC services provide complete, integrated support for commercial, industrial, and institutional solar projects. We manage every phase from engineering and procurement to construction and final handover.',
      features: [
        'Engineering & System Design',
        'Procurement of Quality Components',
        'Construction & Installation',
        'Commissioning & Handover'
      ]
    },
    {
      id: 'installation',
      title: 'Installation & Commissioning',
      icon: Wrench,
      image: '/solar-project-main.jpg',
      shortDesc: 'Precision installation with performance-focused system activation',
      longDesc: 'Our installation & commissioning services ensure the solar project is installed with precision and brought online smoothly. From mounting to testing, we ensure optimization from day one.',
      features: [
        'Site Preparation & Structure Setup',
        'Solar Module Installation',
        'Electrical Integration',
        'Testing & Commissioning'
      ]
    },
    {
      id: 'management',
      title: 'Project Management',
      icon: ClipboardList,
      image: 'https://images.unsplash.com/photo-1454165833767-027ff33027ef?auto=format&fit=crop&q=80&w=1200',
      shortDesc: 'Structured oversight ensuring seamless coordination and execution',
      longDesc: 'Our professional project management consulting ensures that solar projects are accurately planned, coordinated, and finished on time and within budget.',
      features: [
        'Project Planning & Strategy',
        'Vendor Coordination',
        'Quality Assurance',
        'Timeline Management'
      ]
    },
    {
      id: 'maintenance',
      title: 'Service & Maintenance',
      icon: Shield,
      image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=1200',
      shortDesc: 'Proactive lifecycle support for reliable and consistent operation',
      longDesc: 'Our maintenance solutions are structured for consistent system performance and long-term reliability through preventive maintenance and monitoring.',
      features: [
        'Routine System Check-Ups',
        'Preventive Maintenance',
        'Troubleshooting & Repairs',
        'Performance Monitoring'
      ]
    },
    {
      id: 'residential',
      title: 'Residential Rooftop Solar',
      icon: Home,
      image: 'https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&q=80&w=1200',
      shortDesc: 'Smart rooftop solar solutions designed for efficiency and savings',
      longDesc: 'Our rooftop solar systems help households reduce electricity costs, gain energy independence, and enjoy sustainable power every day tailored to your needs.',
      features: [
        'Customised System Design',
        'Professional Installation',
        'Net Metering Assistance',
        'After-Sales Support'
      ]
    }
  ];

  const industries = [
    {
      icon: Factory,
      title: 'Manufacturing & Industrial',
      image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800',
      desc: 'Optimize energy costs and enhance operational efficiency with large-scale solar infrastructure.'
    },
    {
      icon: Building2,
      title: 'Commercial Buildings',
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800',
      desc: 'Reliable solar solutions for office complexes, retail spaces, and hospitality environments.'
    },
    {
      icon: Users,
      title: 'Educational Institutions',
      image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&q=80&w=800',
      desc: 'Sustainable energy systems designed for schools, colleges, and university campuses.'
    },
    {
      icon: Stethoscope,
      title: 'Healthcare Facilities',
      image: 'https://images.unsplash.com/photo-1519494026892-00bb525b03f0?auto=format&fit=crop&q=80&w=800',
      desc: 'Stable and dependable power solutions for hospitals, clinics, and medical centers.'
    },
    {
      icon: Home,
      title: 'Residential Communities',
      image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=800',
      desc: 'Customized rooftop and community solar systems for homes and housing developments.'
    },
    {
      icon: Sprout,
      title: 'Agriculture & Farming',
      image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=800',
      desc: 'Efficient solar solutions supporting irrigation, farming operations, and rural energy needs.'
    }
  ];

  const activeService = services.find(service => service.id === activeTab);

  return (
    <main className="flex-grow">
      {/* Hero Section */}
      <section className="relative pt-40 pb-32 overflow-hidden bg-grey-900">
        <div className="absolute inset-0 z-0">
          <img 
            src="/solar-project-main.jpg" 
            alt="Services Banner"
            className="w-full h-full object-cover opacity-50 mix-blend-overlay"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-grey-900 via-grey-900/40 to-transparent" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight mb-6">
              Complete Solar Power Solutions | <br />
              <span className="text-blue-400">Engineering to Maintenance</span>
            </h1>
            <p className="text-xl text-grey-300 max-w-4xl mx-auto">
              Our expertise includes large-scale EPC projects, accurate installation and commissioning, professional project management, and dependable maintenance services that keep solar plants running at their best.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Tabs */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-8"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-grey-900 mb-6">
              Our Service Offerings
            </h2>
            <p className="text-lg text-grey-600 max-w-3xl mx-auto">
              Driven by technical excellence and a commitment to quality, we ensure seamless execution, strong service support, and sustainable energy outcomes across all projects.
            </p>
          </motion.div>

          {/* Tab Navigation */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {services.map((service) => (
              <button
                key={service.id}
                onClick={() => setActiveTab(service.id)}
                className={`px-6 py-3 rounded-full font-semibold transition-all ${
                  activeTab === service.id
                    ? 'bg-primary text-white shadow-lg'
                    : 'bg-grey-100 text-grey-700 hover:bg-grey-200'
                }`}
              >
                {service.title}
              </button>
            ))}
          </div>

          {/* Active Service Content */}
          {activeService && (
            <motion.div
              key={activeService.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="bg-white rounded-[2.5rem] shadow-[0_40px_100px_-20px_rgba(0,0,0,0.1)] overflow-hidden border border-grey-100"
            >
              <div className="grid lg:grid-cols-2 gap-0 items-stretch">
                <div className="p-8 md:p-16">
                  <div className="w-20 h-20 bg-primary/10 rounded-2xl flex items-center justify-center mb-8">
                    <activeService.icon className="w-10 h-10 text-primary" />
                  </div>
                  <h3 className="text-3xl md:text-5xl font-black text-grey-900 mb-6 tracking-tight leading-none">{activeService.title}</h3>
                  <p className="text-lg text-grey-500 mb-10 leading-relaxed font-medium">{activeService.longDesc}</p>

                  <div className="grid sm:grid-cols-2 gap-x-8 gap-y-4 mb-10">
                    {activeService.features.map((feature, index) => (
                      <div key={index} className="flex gap-3">
                        <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                        <span className="text-grey-800 font-bold text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-10 border-t border-grey-100 grid grid-cols-2 gap-8">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center">
                        <Shield className="w-6 h-6 text-blue-500" />
                      </div>
                      <div>
                        <div className="text-[10px] uppercase font-black tracking-widest text-grey-400">Guaranteed</div>
                        <div className="text-sm font-bold text-grey-900">Quality EPC</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                        <Zap className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <div className="text-[10px] uppercase font-black tracking-widest text-grey-400">Optimized</div>
                        <div className="text-sm font-bold text-grey-900">Performance</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="relative h-full min-h-[400px]">
                  <img 
                    src={activeService.image} 
                    alt={activeService.title}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-white via-white/20 to-transparent lg:block hidden" />
                  <div className="absolute inset-0 bg-gradient-to-t from-white via-white/20 to-transparent lg:hidden block" />
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </section>

      {/* Industries We Serve */}
      <section className="py-12 bg-grey-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-8"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-grey-900 mb-6">
              Industries We Serve
            </h2>
            <p className="text-lg text-grey-600 max-w-3xl mx-auto">
              Solar solutions tailored for diverse sectors
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {industries.map((industry, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-3xl shadow-sm border border-grey-100 hover:shadow-2xl transition-all duration-500 group overflow-hidden"
              >
                <div className="h-48 relative overflow-hidden">
                  <img 
                    src={industry.image} 
                    alt={industry.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-grey-900/60 text-white flex items-end p-6">
                    <div className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-xl flex items-center justify-center border border-white/30">
                      <industry.icon className="w-5 h-5 text-white" />
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-black text-grey-900 mb-3 group-hover:text-primary transition-colors duration-300 tracking-tight">{industry.title}</h3>
                  <p className="text-grey-500 text-sm font-medium leading-relaxed">{industry.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 bg-primary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Ready to Go Solar?
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Let's discuss your solar energy requirements and create a customized solution for your business.
            </p>
            <button 
              onClick={() => navigate('/contact')}
              className="inline-flex items-center gap-3 px-8 py-4 bg-white text-primary rounded-full font-bold text-lg hover:bg-grey-100 transition-all shadow-xl"
            >
              Get Your Free Quote
              <ArrowRight className="w-5 h-5" />
            </button>
          </motion.div>
        </div>
      </section>
    </main>
  );
}