import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  MapPin,
  Calendar,
  Zap,
  Award,
  TrendingUp,
  Building2,
  Factory,
  Home,
  CheckCircle,
  ExternalLink
} from 'lucide-react';

export default function ProjectsPage() {
  const [activeFilter, setActiveFilter] = useState('all');

  const projects = [
    {
      id: 1,
      title: 'Industrial Solar Park - Chennai',
      category: 'industrial',
      location: 'Chennai, Tamil Nadu',
      capacity: '25 MW',
      type: 'Ground-mounted',
      status: 'Completed',
      year: '2024',
      description: 'Large-scale solar installation for manufacturing facility, providing 100% of energy requirements and significant cost savings.',
      highlights: [
        '25 MW capacity installation',
        'Ground-mounted system',
        '100% energy independence',
        '₹2.5 Cr annual savings'
      ],
      image: '/on-site-construction.png'
    },
    {
      id: 2,
      title: 'Commercial Building Rooftop - Hyderabad',
      category: 'commercial',
      location: 'Hyderabad, Andhra Pradesh',
      capacity: '500 kW',
      type: 'Rooftop',
      status: 'Completed',
      year: '2024',
      description: 'Rooftop solar system for corporate office building, reducing electricity costs by 60% and achieving carbon neutrality.',
      highlights: [
        '500 kW rooftop system',
        '60% cost reduction',
        'Carbon neutral certification',
        'Smart monitoring integration'
      ],
      image: 'https://images.unsplash.com/photo-1613665813446-82a78c468a1d?auto=format&fit=crop&q=80&w=600'
    },
    {
      id: 3,
      title: 'Residential Community - Bangalore',
      category: 'residential',
      location: 'Bangalore, Karnataka',
      capacity: '2 MW',
      type: 'Community Solar',
      status: 'In Progress',
      year: '2024',
      description: 'Community solar project serving 500+ households with shared solar infrastructure and individual net metering.',
      highlights: [
        '2 MW community system',
        '500+ households served',
        'Shared infrastructure model',
        'Individual net metering'
      ],
      image: 'https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&q=80&w=600'
    },
    {
      id: 4,
      title: 'Agricultural Solar Pump - Vijayawada',
      category: 'agricultural',
      location: 'Vijayawada, Andhra Pradesh',
      capacity: '100 kW',
      type: 'Solar Pumping',
      status: 'Completed',
      year: '2023',
      description: 'Solar-powered irrigation system for large agricultural farm, providing reliable water supply and zero operating costs.',
      highlights: [
        '100 kW solar pumping system',
        'Zero operating costs',
        'Reliable irrigation',
        'Water conservation focus'
      ],
      image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=600'
    },
    {
      id: 5,
      title: 'Educational Campus - Coimbatore',
      category: 'educational',
      location: 'Coimbatore, Tamil Nadu',
      capacity: '300 kW',
      type: 'Rooftop',
      status: 'Completed',
      year: '2023',
      description: 'Solar installation for university campus, powering academic buildings and reducing institutional carbon footprint.',
      highlights: [
        '300 kW campus installation',
        'Educational institution',
        'Sustainability education',
        'Energy monitoring dashboard'
      ],
      image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=600'
    },
    {
      id: 6,
      title: 'Healthcare Facility - Tiruchirappalli',
      category: 'healthcare',
      location: 'Tiruchirappalli, Tamil Nadu',
      capacity: '150 kW',
      type: 'Rooftop',
      status: 'In Progress',
      year: '2024',
      description: 'Critical power backup and energy efficiency solution for hospital, ensuring uninterrupted power for medical equipment.',
      highlights: [
        '150 kW healthcare installation',
        'Critical power backup',
        'Medical equipment support',
        'Emergency power reliability'
      ],
      image: 'https://images.unsplash.com/photo-1509391366360-1e97f52cefd4?auto=format&fit=crop&q=80&w=600'
    }
  ];

  const filters = [
    { id: 'all', label: 'All Projects', count: projects.length },
    { id: 'industrial', label: 'Industrial', count: projects.filter(p => p.category === 'industrial').length },
    { id: 'commercial', label: 'Commercial', count: projects.filter(p => p.category === 'commercial').length },
    { id: 'residential', label: 'Residential', count: projects.filter(p => p.category === 'residential').length },
    { id: 'agricultural', label: 'Agricultural', count: projects.filter(p => p.category === 'agricultural').length },
    { id: 'educational', label: 'Educational', count: projects.filter(p => p.category === 'educational').length },
    { id: 'healthcare', label: 'Healthcare', count: projects.filter(p => p.category === 'healthcare').length }
  ];

  const filteredProjects = activeFilter === 'all'
    ? projects
    : projects.filter(project => project.category === activeFilter);

  const stats = [
    { value: '113+', label: 'MW Commissioned', icon: Zap },
    { value: '30+', label: 'MW in Process', icon: TrendingUp },
    { value: '13+', label: 'Projects Completed', icon: CheckCircle },
    { value: '5+', label: 'Regions Served', icon: MapPin }
  ];

  return (
    <main className="flex-grow">
      {/* Hero Section */}
      <section className="relative pt-40 pb-32 overflow-hidden bg-grey-900">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?auto=format&fit=crop&q=80&w=2000" 
            alt="Projects Banner"
            className="w-full h-full object-cover opacity-40 mix-blend-overlay"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-grey-900 via-grey-900/60 to-transparent" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight mb-6">
              POWERING INDIA'S <br />
              <span className="text-blue-400">FUTURE</span>
            </h1>
            <p className="text-xl text-grey-300 max-w-4xl mx-auto mb-8">
              We design, build, and commission utility-scale and captive solar power plants for demanding industrial clients, ensuring reliable and scalable energy solutions.
            </p>
            <p className="text-lg text-grey-400">
              Highlight: 100+ MW completed for industrial, commercial, institutional, and residential clients.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-8 bg-white border-b border-grey-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="w-8 h-8 text-primary" />
                </div>
                <div className="text-3xl font-bold text-grey-900 mb-2">{stat.value}</div>
                <div className="text-sm text-grey-600">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Approach */}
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
              Our Project Delivery Approach
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              {
                step: '1',
                title: 'Site Assessment',
                desc: 'We evaluate roof/land space, load patterns, and environmental conditions to determine the best-fit solution.'
              },
              {
                step: '2',
                title: 'Custom Engineering',
                desc: 'Our designs optimize energy output, safety, and long-term performance based on site conditions.'
              },
              {
                step: '3',
                title: 'Quality Execution',
                desc: 'Experienced teams deliver installations while adhering to strict safety and compliance standards.'
              },
              {
                step: '4',
                title: 'Performance Validation',
                desc: 'Every project undergoes detailed testing and commissioning to ensure immediate and efficient operations.'
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-white">{item.step}</span>
                </div>
                <h3 className="text-xl font-bold text-grey-900 mb-3">{item.title}</h3>
                <p className="text-grey-600 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Filter & Grid */}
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
              Our Projects
            </h2>
            <p className="text-lg text-grey-600 max-w-3xl mx-auto">
              RJ Sunsol's team has executed over 100 MW of solar projects, delivering high-quality systems for industrial, institutional, commercial, and residential applications.
            </p>
          </motion.div>

          {/* Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {filters.map((filter) => (
              <button
                key={filter.id}
                onClick={() => setActiveFilter(filter.id)}
                className={`px-6 py-3 rounded-full font-semibold transition-all ${
                  activeFilter === filter.id
                    ? 'bg-primary text-white shadow-lg'
                    : 'bg-grey-100 text-grey-700 hover:bg-grey-200'
                }`}
              >
                {filter.label} ({filter.count})
              </button>
            ))}
          </div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-2xl shadow-lg border border-grey-200 overflow-hidden hover:shadow-xl transition-all group"
              >
                {/* Project Image */}
                <div className="relative h-48 bg-grey-200 overflow-hidden group">
                  <img src={project.image} alt={project.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute top-4 right-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      project.status === 'Completed'
                        ? 'bg-blue-100 text-blue-800'
                        : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {project.status}
                    </span>
                  </div>
                </div>

                {/* Project Content */}
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-grey-900 mb-2">{project.title}</h3>
                      <div className="flex items-center gap-4 text-sm text-grey-600">
                        <div className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          {project.location}
                        </div>
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {project.year}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 mb-4">
                    <div className="flex items-center gap-2">
                      <Zap className="w-4 h-4 text-primary" />
                      <span className="text-sm font-semibold text-grey-900">{project.capacity}</span>
                    </div>
                    <div className="text-sm text-grey-600">{project.type}</div>
                  </div>

                  <p className="text-grey-600 text-sm mb-4 leading-relaxed">{project.description}</p>

                  <div className="space-y-2 mb-6">
                    {project.highlights.map((highlight, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                        <span className="text-sm text-grey-700">{highlight}</span>
                      </div>
                    ))}
                  </div>

                  <button className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-lg hover:bg-primary hover:text-white transition-all group">
                    View Details
                    <ExternalLink className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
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
              Ready for Your Solar Project?
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Let's discuss your energy requirements and create a customized solar solution.
            </p>
            <button className="inline-flex items-center gap-3 px-8 py-4 bg-white text-primary rounded-full font-bold text-lg hover:bg-grey-100 transition-all shadow-xl">
              Get Your Project Quote
              <ExternalLink className="w-5 h-5" />
            </button>
          </motion.div>
        </div>
      </section>
    </main>
  );
}