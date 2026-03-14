import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Award, Users, Target, Heart, Lightbulb, TrendingUp, CheckCircle, MapPin, ArrowRight } from 'lucide-react';

export default function AboutUs() {
  const navigate = useNavigate();
  const achievements = [
    "100+ MW of solar projects completed",
    "Projects across Tamil Nadu and Andhra Pradesh",
    "EPC, rooftop, and ground-mounted installations",
    "Long-term maintenance services"
  ];

  const coreValues = [
    {
      icon: CheckCircle,
      title: "Quality",
      desc: "Delivering durable systems built with trusted components",
      image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&q=80&w=800"
    },
    {
      icon: Users,
      title: "Customer Focus",
      desc: "Tailoring solutions to meet unique energy requirements",
      image: "https://images.unsplash.com/photo-1556745753-b2904692b3cd?auto=format&fit=crop&q=80&w=800"
    },
    {
      icon: Heart,
      title: "Sustainability",
      desc: "Supporting India's transition to greener, cleaner energy",
      image: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&q=80&w=800"
    },
    {
      icon: Target,
      title: "Integrity",
      desc: "Ensuring transparent processes and dependable service",
      image: "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&q=80&w=800"
    },
    {
      icon: Lightbulb,
      title: "Innovation",
      desc: "Adopting smarter technologies for better performance",
      image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&q=80&w=800"
    },
    {
      icon: TrendingUp,
      title: "Excellence",
      desc: "Continuous innovation and improvement in solar execution",
      image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=800"
    }
  ];

  const stats = [
    { value: "100+", label: "MW Installed", desc: "Solar capacity deployed" },
    { value: "5+", label: "Years Experience", desc: "In solar industry" },
    { value: "13+", label: "Projects Completed", desc: "Across regions" },
    { value: "5+", label: "Regions Served", desc: "Tamil Nadu & Andhra Pradesh" }
  ];

  return (
    <main className="flex-grow">
      {/* Hero Section */}
      <section className="relative pt-40 pb-32 overflow-hidden bg-grey-900">
        <div className="absolute inset-0 z-0">
          <img 
            src="/solar-project-main.jpg" 
            alt="About Us Banner"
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
              Building a Brighter, <br />
              <span className="text-blue-400">Cleaner Tomorrow</span>
            </h1>
            <p className="text-xl text-grey-300 max-w-3xl mx-auto">
              One-stop solar solution provider, powering sustainable energy with trust and expertise.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 mb-6">
                <div className="w-2 h-2 rounded-full bg-primary" />
                <span className="text-xs font-black text-primary uppercase tracking-widest">Our Legacy</span>
              </div>
              <h2 className="text-3xl md:text-5xl font-black text-grey-900 mb-8 leading-tight">
                Empowering India's <br />
                <span className="text-primary italic">Solar Revolution</span>
              </h2>
              <p className="text-lg text-grey-600 mb-8 leading-relaxed">
                RJ Sunsol Green Energy is a trusted solar services company delivering reliable, efficient, and sustainable energy solutions across India. We specialize in EPC works, installation and commissioning, project management, and long-term maintenance services.
              </p>
              <div className="grid grid-cols-2 gap-8 mt-12">
                {stats.map((stat, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                  >
                    <div className="text-4xl font-black text-primary mb-2 tracking-tighter">{stat.value}</div>
                    <div className="text-sm font-bold text-grey-900">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9, x: 30 }}
              whileInView={{ opacity: 1, scale: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="relative"
            >
              <div className="relative z-10 rounded-[2.5rem] overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.15)] border-8 border-white">
                <img 
                  src="/on-site-construction.png" 
                  alt="Solar engineers at work" 
                  className="w-full aspect-[4/5] object-cover"
                />
              </div>
              <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-primary/10 rounded-full blur-3xl -z-10" />
              <div className="absolute -top-10 -right-10 w-64 h-64 bg-blue-400/10 rounded-full blur-3xl -z-10" />
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-grey-50 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1466611653911-95282fc3656b?auto=format&fit=crop&q=80&w=2000" 
            alt="Sustainability"
            className="w-full h-full object-cover opacity-5"
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-black text-grey-900 mb-6">
              What <span className="text-primary italic">Drives Us</span>
            </h2>
            <div className="w-20 h-1.5 bg-primary mx-auto rounded-full mb-8" />
          </motion.div>
 
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="bg-white rounded-3xl p-10 shadow-xl border border-grey-100"
            >
              <p className="text-lg text-grey-600 leading-relaxed mb-8 font-medium">
                At RJ Sunsol Green Energy, we understand the evolving dynamics of the energy sector and the growing need to transition from conventional thermal power to sustainable renewable energy, particularly solar.
              </p>
              <p className="text-lg text-grey-600 leading-relaxed font-medium">
                As both solar energy solution providers and active contributors to clean energy adoption, we are driven by the opportunity to help organizations transform their energy infrastructure. 
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="rounded-3xl overflow-hidden shadow-2xl h-[400px]"
            >
              <img 
                src="https://images.unsplash.com/photo-1497440001374-f26997328c1b?auto=format&fit=crop&q=80&w=1200" 
                alt="Modern solar facility" 
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="bg-primary/5 rounded-2xl p-8"
            >
              <div className="w-16 h-16 bg-primary rounded-xl flex items-center justify-center mb-6">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-grey-900 mb-4">Our Vision</h3>
              <p className="text-grey-600 leading-relaxed">
                To expand our presence across India and emerge as one of the country's leading solar service providers. We aim to build a strong footprint in South India and set new standards in clean energy delivery and customer satisfaction.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="bg-secondary/10 rounded-2xl p-8"
            >
              <div className="w-16 h-16 bg-secondary rounded-xl flex items-center justify-center mb-6">
                <Lightbulb className="w-8 h-8 text-grey-900" />
              </div>
              <h3 className="text-2xl font-bold text-grey-900 mb-4">Our Mission</h3>
              <p className="text-grey-600 leading-relaxed">
                To empower industries, businesses, and homes with dependable solar solutions that reduce energy costs, improve efficiency, and support a sustainable future. We are committed to innovation, timely execution, and delivering systems that offer lasting value.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Values */}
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
              Core Values
            </h2>
            <p className="text-lg text-grey-600 max-w-3xl mx-auto">
              The principles that guide everything we do
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {coreValues.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-[2rem] shadow-sm border border-grey-100 hover:shadow-2xl transition-all duration-500 group overflow-hidden"
              >
                {/* Image Section */}
                <div className="h-48 overflow-hidden relative">
                  <img 
                    src={value.image} 
                    alt={value.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute bottom-4 left-6">
                    <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-lg group-hover:bg-primary transition-colors duration-500">
                      <value.icon className="w-6 h-6 text-primary group-hover:text-white transition-colors" />
                    </div>
                  </div>
                </div>

                <div className="p-8">
                  <h3 className="text-xl font-black text-grey-900 mb-4 group-hover:text-primary transition-colors duration-500">{value.title}</h3>
                  <p className="text-grey-500 font-medium leading-relaxed text-sm">{value.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="rounded-[3rem] overflow-hidden shadow-2xl border-4 border-grey-50"
            >
              <img 
                src="/solar-project-main.jpg" 
                alt="Solar implementation" 
                className="w-full aspect-square object-cover"
              />
            </motion.div>

            <div>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="mb-12"
              >
                <h2 className="text-3xl md:text-5xl font-black text-grey-900 mb-6 font-display">
                  Our <span className="text-primary italic">Achievements</span>
                </h2>
                <p className="text-lg text-grey-600 font-medium tracking-tight">
                  Milestones that define our journey and commitment to green energy leadership.
                </p>
              </motion.div>
 
              <div className="space-y-4">
                {achievements.map((achievement, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="flex items-center gap-5 bg-grey-50 p-6 rounded-2xl hover:bg-primary/5 transition-colors duration-300 border border-grey-100 group"
                  >
                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 group-hover:bg-primary transition-colors duration-300">
                      <CheckCircle className="w-5 h-5 text-primary group-hover:text-white" />
                    </div>
                    <p className="text-grey-800 font-bold text-[15px]">{achievement}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service Regions */}
      <section className="py-12 bg-primary/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-grey-900 mb-6">
              Service Regions
            </h2>
            <p className="text-lg text-grey-600 mb-12">
              We currently operate across Tamil Nadu and Andhra Pradesh, with active plans to expand throughout South India and beyond.
            </p>

            <div className="flex justify-center">
              <div className="bg-white p-8 rounded-2xl shadow-lg max-w-md">
                <MapPin className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-bold text-grey-900 mb-2">Current Coverage</h3>
                <p className="text-grey-600 mb-4">Tamil Nadu & Andhra Pradesh</p>
                <div className="text-sm text-primary font-semibold">Expanding Nationwide</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full blur-[100px] -mr-48 -mt-48" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-white rounded-full blur-[100px] -ml-48 -mb-48" />
        </div>
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-5xl font-black text-white mb-8 leading-tight">
              Ready to Power Your Future <br />
              With <span className="italic underline underline-offset-8 decoration-white/30">RJ Sunsol?</span>
            </h2>
            <p className="text-xl text-white/80 mb-12 font-medium">
              Join hundreds of businesses across India transitioning to clean, reliable energy.
            </p>
            <button 
              onClick={() => navigate('/contact')}
              className="group inline-flex items-center gap-4 px-10 py-5 bg-white text-primary rounded-full font-black text-lg hover:bg-grey-100 transition-all shadow-[0_20px_50px_rgba(0,0,0,0.2)]"
            >
              Start Your Solar Journey
              <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
            </button>
          </motion.div>
        </div>
      </section>
    </main>
  );
}