import React, { useState } from 'react';
import { Phone, Mail, MapPin, MessageCircle, CheckCircle, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function ContactUs() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <main className="flex-grow pb-20 overflow-hidden">
      {/* Hero Section */}
      <section className="relative pt-40 pb-32 overflow-hidden bg-grey-900 mb-12">
        <div className="absolute inset-0 z-0">
          <img 
            src="/solar-project-main.jpg" 
            alt="Contact Us Banner"
            className="w-full h-full object-cover opacity-50 mix-blend-overlay"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-grey-900 via-grey-900/40 to-transparent" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-black text-white leading-tight mb-4 tracking-tight"
          >
            Get Your Solar <span className="text-primary italic">Quote</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-grey-300 font-medium"
          >
            Contact us today to start your journey towards sustainable energy solutions.
          </motion.p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form Container */}
          <div className="relative">
            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <motion.div
                  key="form"
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="bg-white rounded-[2.5rem] shadow-[0_40px_100px_-20px_rgba(0,0,0,0.1)] p-10 md:p-14 border border-grey-100"
                >
                  <h2 className="text-3xl font-black text-grey-900 mb-8 tracking-tight">Request a Quote</h2>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="businessName" className="block text-xs font-black uppercase tracking-widest text-grey-400 mb-3">Business Name</label>
                        <input
                          id="businessName"
                          type="text"
                          className="w-full px-6 py-4 rounded-2xl border border-grey-100 bg-grey-50 focus:bg-white focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all duration-300 font-bold text-grey-900 placeholder:text-grey-300"
                          placeholder="Your Company"
                          required
                        />
                      </div>
                      <div>
                        <label htmlFor="contactNumber" className="block text-xs font-black uppercase tracking-widest text-grey-400 mb-3">Contact Number</label>
                        <input
                          id="contactNumber"
                          type="tel"
                          className="w-full px-6 py-4 rounded-2xl border border-grey-100 bg-grey-50 focus:bg-white focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all duration-300 font-bold text-grey-900 placeholder:text-grey-300"
                          placeholder="+91"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="businessEmail" className="block text-xs font-black uppercase tracking-widest text-grey-400 mb-3">Business Email</label>
                      <input
                        id="businessEmail"
                        type="email"
                        className="w-full px-6 py-4 rounded-2xl border border-grey-100 bg-grey-50 focus:bg-white focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all duration-300 font-bold text-grey-900 placeholder:text-grey-300"
                        placeholder="email@company.com"
                        required
                      />
                    </div>

                    <div>
                      <label htmlFor="businessAddress" className="block text-xs font-black uppercase tracking-widest text-grey-400 mb-3">Project Location</label>
                      <input
                        id="businessAddress"
                        type="text"
                        className="w-full px-6 py-4 rounded-2xl border border-grey-100 bg-grey-50 focus:bg-white focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all duration-300 font-bold text-grey-900 placeholder:text-grey-300"
                        placeholder="City, State"
                        required
                      />
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-xs font-black uppercase tracking-widest text-grey-400 mb-3">Message <span className="text-grey-300">(Optional)</span></label>
                      <textarea
                        id="message"
                        rows={4}
                        className="w-full px-6 py-4 rounded-2xl border border-grey-100 bg-grey-50 focus:bg-white focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all duration-300 font-bold text-grey-900 placeholder:text-grey-300"
                        placeholder="Special requirements or questions..."
                      ></textarea>
                    </div>

                    <button
                      type="submit"
                      className="group w-full bg-primary text-white py-5 rounded-2xl font-black text-lg hover:bg-primary-dark transition-all shadow-xl shadow-primary/20 flex items-center justify-center gap-3"
                    >
                      Process Quote Request
                      <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </form>
                </motion.div>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-white rounded-[2.5rem] shadow-2xl p-16 text-center border border-grey-100"
                >
                  <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-8">
                    <CheckCircle className="w-12 h-12 text-primary" />
                  </div>
                  <h2 className="text-4xl font-black text-grey-900 mb-4 capitalize">Request Received!</h2>
                  <p className="text-lg text-grey-500 font-medium mb-10 leading-relaxed">
                    Thank you for reaching out to RJ Sunsol. Our regional technical head will contact you within 24 hours to discuss your project.
                  </p>
                  <button 
                    onClick={() => setIsSubmitted(false)}
                    className="text-primary font-black uppercase tracking-widest text-sm hover:underline"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Contact Information */}
          <div className="lg:py-10 space-y-12">
            <div>
              <h3 className="text-xs font-black uppercase tracking-[0.3em] text-primary mb-10">Direct Channels</h3>
              <div className="space-y-8">
                <motion.div 
                  whileHover={{ x: 10 }}
                  className="flex items-center gap-6 group"
                >
                  <div className="w-16 h-16 bg-white shadow-lg rounded-2xl flex items-center justify-center group-hover:bg-primary transition-all duration-300">
                    <MessageCircle className="w-7 h-7 text-primary group-hover:text-white" />
                  </div>
                  <div>
                    <h4 className="font-extrabold text-grey-900 text-lg">WhatsApp Business</h4>
                    <p className="text-grey-500 font-medium">+91 123456789</p>
                  </div>
                </motion.div>

                <motion.div 
                  whileHover={{ x: 10 }}
                  className="flex items-center gap-6 group"
                >
                  <div className="w-16 h-16 bg-white shadow-lg rounded-2xl flex items-center justify-center group-hover:bg-primary transition-all duration-300">
                    <Mail className="w-7 h-7 text-primary group-hover:text-white" />
                  </div>
                  <div>
                    <h4 className="font-extrabold text-grey-900 text-lg">Official Support</h4>
                    <p className="text-grey-500 font-medium">service@rjsunsol.in</p>
                  </div>
                </motion.div>

                <motion.div 
                  whileHover={{ x: 10 }}
                  className="flex items-center gap-6 group"
                >
                  <div className="w-16 h-16 bg-white shadow-lg rounded-2xl flex items-center justify-center group-hover:bg-primary transition-all duration-300">
                    <MapPin className="w-7 h-7 text-primary group-hover:text-white" />
                  </div>
                  <div>
                    <h4 className="font-extrabold text-grey-900 text-lg">Service Hub</h4>
                    <p className="text-grey-500 font-medium">Tamil Nadu & Andhra Pradesh</p>
                  </div>
                </motion.div>
              </div>
            </div>

            <div className="p-10 bg-grey-900 rounded-[2rem] text-white relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700" />
              <h3 className="text-2xl font-black mb-6 relative z-10">Industrial Excellence</h3>
              <div className="space-y-4 relative z-10">
                {[
                  "100+ MW Implementation Experience",
                  "Verified EPC Track Record",
                  "24/7 Remote Monitoring Support"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 text-grey-400 font-bold text-sm">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
