import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  ChevronLeft,
  ChevronRight,
  Filter,
  Grid,
  List,
  MapPin,
  Calendar,
  Zap,
  Sun,
  Building,
  Home,
  Factory,
  ArrowRight
} from 'lucide-react';

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedImage, setSelectedImage] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const navigate = useNavigate();

  const categories = [
    { id: 'all', label: 'All Projects', count: 24, icon: Grid },
    { id: 'residential', label: 'Residential', count: 8, icon: Home },
    { id: 'commercial', label: 'Commercial', count: 10, icon: Building },
    { id: 'industrial', label: 'Industrial', count: 6, icon: Factory }
  ];

  const galleryImages = [
    {
      id: 1,
      title: '5kW Residential Solar Installation - Chennai',
      category: 'residential',
      location: 'Chennai, Tamil Nadu',
      capacity: '5 kW',
      completionDate: '2024-11',
      description: 'Complete rooftop solar installation for a family home with battery backup system.',
      image: 'https://images.unsplash.com/photo-1592833159057-6db19c403332?auto=format&fit=crop&q=80&w=600',
      tags: ['Rooftop', 'Battery Backup', 'Residential']
    },
    {
      id: 2,
      title: 'Mega Utility Solar Park - Industrial Project',
      category: 'industrial',
      location: 'Tamil Nadu, India',
      capacity: '25 MW+',
      completionDate: '2025-02',
      description: 'Large-scale solar farm providing clean energy to industrial complex. Captured on-site during commissioning.',
      image: '/solar-project-main.jpg',
      tags: ['Solar Park', 'Industrial', 'Grid-tied']
    },
    {
      id: 3,
      title: '10kW Commercial Building - Bangalore',
      category: 'commercial',
      location: 'Bangalore, Karnataka',
      capacity: '10 kW',
      completionDate: '2024-09',
      description: 'Commercial rooftop installation reducing electricity costs by 70%.',
      image: 'https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&q=80&w=600',
      tags: ['Commercial', 'Rooftop', 'Cost Savings']
    },
    {
      id: 4,
      title: '3kW Residential System - Hyderabad',
      category: 'residential',
      location: 'Hyderabad, Telangana',
      capacity: '3 kW',
      completionDate: '2024-08',
      description: 'Compact residential solar setup with smart monitoring capabilities.',
      image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=600',
      tags: ['Residential', 'Smart Monitoring', 'Compact']
    },
    {
      id: 5,
      title: '50kW Commercial Complex - Mumbai',
      category: 'commercial',
      location: 'Mumbai, Maharashtra',
      capacity: '50 kW',
      completionDate: '2024-07',
      description: 'Multi-building commercial complex with centralized solar power system.',
      image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=600',
      tags: ['Commercial', 'Multi-building', 'Centralized']
    },
    {
      id: 6,
      title: '100MW Solar Park - Rajasthan',
      category: 'industrial',
      location: 'Jodhpur, Rajasthan',
      capacity: '100 MW',
      completionDate: '2024-06',
      description: 'Utility-scale solar park contributing to state\'s renewable energy goals.',
      image: '/on-site-construction.png',
      tags: ['Solar Park', 'Utility-scale', 'Renewable Energy']
    },
    {
      id: 7,
      title: '8kW Residential Villa - Pune',
      category: 'residential',
      location: 'Pune, Maharashtra',
      capacity: '8 kW',
      completionDate: '2024-05',
      description: 'Luxury villa with integrated solar panels and energy storage.',
      image: 'https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?auto=format&fit=crop&q=80&w=600',
      tags: ['Residential', 'Luxury', 'Energy Storage']
    },
    {
      id: 8,
      title: '15kW Shopping Mall - Delhi',
      category: 'commercial',
      location: 'Delhi, NCR',
      capacity: '15 kW',
      completionDate: '2024-04',
      description: 'Shopping mall solar installation with LED lighting integration.',
      image: 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&q=80&w=600',
      tags: ['Commercial', 'Shopping Mall', 'LED Integration']
    },
    {
      id: 9,
      title: '2kW Residential Apartment - Kolkata',
      category: 'residential',
      location: 'Kolkata, West Bengal',
      capacity: '2 kW',
      completionDate: '2024-03',
      description: 'Apartment balcony solar installation maximizing limited space.',
      image: 'https://images.unsplash.com/photo-1581093458791-9f3c3900df4b?auto=format&fit=crop&q=80&w=600',
      tags: ['Residential', 'Apartment', 'Balcony']
    },
    {
      id: 10,
      title: '75kW Industrial Warehouse - Gujarat',
      category: 'industrial',
      location: 'Ahmedabad, Gujarat',
      capacity: '75 kW',
      completionDate: '2024-02',
      description: 'Industrial warehouse with solar carport and rooftop panels.',
      image: 'https://images.unsplash.com/photo-1559302504-cbd1cfd58ac5?auto=format&fit=crop&q=80&w=600',
      tags: ['Industrial', 'Warehouse', 'Solar Carport']
    },
    {
      id: 11,
      title: '12kW Office Building - Chennai',
      category: 'commercial',
      location: 'Chennai, Tamil Nadu',
      capacity: '12 kW',
      completionDate: '2024-01',
      description: 'Modern office building achieving net-zero energy status.',
      image: 'https://images.unsplash.com/photo-1521618755572-156ae0cdd74d?auto=format&fit=crop&q=80&w=600',
      tags: ['Commercial', 'Office', 'Net-zero']
    },
    {
      id: 12,
      title: '6kW Residential Home - Coimbatore',
      category: 'residential',
      location: 'Coimbatore, Tamil Nadu',
      capacity: '6 kW',
      completionDate: '2023-12',
      description: 'Family home with solar water heating and power generation.',
      image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=600',
      tags: ['Residential', 'Solar Water Heating', 'Power Generation']
    }
  ];

  const filteredImages = selectedCategory === 'all'
    ? galleryImages
    : galleryImages.filter(img => img.category === selectedCategory);

  const openLightbox = (image, index) => {
    setSelectedImage(image);
    setCurrentImageIndex(index);
  };

  const closeLightbox = () => {
    setSelectedImage(null);
  };

  const navigateImage = (direction) => {
    const currentImages = filteredImages;
    const newIndex = (currentImageIndex + direction + currentImages.length) % currentImages.length;
    setCurrentImageIndex(newIndex);
    setSelectedImage(currentImages[newIndex]);
  };

  const stats = [
    { label: 'Total Projects', value: '150+', icon: Building },
    { label: 'MW Installed', value: '500+', icon: Zap },
    { label: 'Happy Customers', value: '2000+', icon: Sun },
    { label: 'States Covered', value: '15+', icon: MapPin }
  ];

  return (
    <main className="flex-grow">
      {/* Hero Section */}
      <section className="relative pt-40 pb-32 overflow-hidden bg-grey-900">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&q=80&w=2000" 
            alt="Gallery Banner"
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
              Our Solar <br />
              <span className="text-blue-400">Project Gallery</span>
            </h1>
            <p className="text-xl text-grey-300 max-w-4xl mx-auto">
              Explore our portfolio of successful solar installations across residential, commercial, and industrial sectors.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-8 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="w-8 h-8 text-primary" />
                </div>
                <div className="text-3xl font-bold text-grey-900 mb-2">{stat.value}</div>
                <div className="text-grey-600">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-8 bg-grey-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`flex items-center gap-2 px-6 py-3 rounded-full font-semibold transition-all ${
                  selectedCategory === category.id
                    ? 'bg-primary text-white shadow-lg'
                    : 'bg-white text-grey-700 hover:bg-grey-100'
                }`}
              >
                <category.icon className="w-5 h-5" />
                {category.label} ({category.count})
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-8 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            <AnimatePresence>
              {filteredImages.map((image, index) => (
                <motion.div
                  key={image.id}
                  layout
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.3 }}
                  className="group cursor-pointer"
                  onClick={() => openLightbox(image, index)}
                >
                  <div className="relative overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300">
                    <div className="aspect-square bg-grey-200 relative overflow-hidden group">
                      <img src={image.image} alt={image.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 pointer-events-none" />
                    </div>

                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                      <h3 className="text-white font-bold text-sm mb-1">{image.title}</h3>
                      <div className="flex items-center gap-2 text-white/80 text-xs">
                        <MapPin className="w-3 h-3" />
                        {image.location}
                      </div>
                      <div className="flex items-center gap-2 text-white/80 text-xs mt-1">
                        <Zap className="w-3 h-3" />
                        {image.capacity}
                      </div>
                    </div>

                    <div className="absolute top-2 right-2">
                      <span className="px-2 py-1 bg-primary text-white text-xs font-semibold rounded-full capitalize">
                        {image.category}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
            onClick={closeLightbox}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="relative max-w-4xl max-h-full bg-white rounded-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={closeLightbox}
                className="absolute top-4 right-4 z-10 w-10 h-10 bg-black/50 text-white rounded-full flex items-center justify-center hover:bg-black/70 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>

              {/* Navigation Buttons */}
              <button
                onClick={() => navigateImage(-1)}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/50 text-white rounded-full flex items-center justify-center hover:bg-black/70 transition-colors"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              <button
                onClick={() => navigateImage(1)}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/50 text-white rounded-full flex items-center justify-center hover:bg-black/70 transition-colors"
              >
                <ChevronRight className="w-6 h-6" />
              </button>

              <div className="grid md:grid-cols-2">
                <div className="aspect-square bg-grey-200 relative overflow-hidden">
                  <img src={selectedImage.image} alt={selectedImage.title} className="w-full h-full object-cover" />
                </div>

                {/* Details */}
                <div className="p-8">
                  <div className="mb-4">
                    <span className="px-3 py-1 bg-primary text-white text-sm font-semibold rounded-full capitalize mb-4 inline-block">
                      {selectedImage.category}
                    </span>
                    <h2 className="text-2xl font-bold text-grey-900 mb-2">{selectedImage.title}</h2>
                    <p className="text-grey-600 mb-4">{selectedImage.description}</p>
                  </div>

                  <div className="space-y-3 mb-6">
                    <div className="flex items-center gap-3">
                      <MapPin className="w-5 h-5 text-primary" />
                      <span className="text-grey-700">{selectedImage.location}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Zap className="w-5 h-5 text-primary" />
                      <span className="text-grey-700">Capacity: {selectedImage.capacity}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Calendar className="w-5 h-5 text-primary" />
                      <span className="text-grey-700">Completed: {new Date(selectedImage.completionDate + '-01').toLocaleDateString('en-US', { year: 'numeric', month: 'long' })}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {selectedImage.tags.map((tag, idx) => (
                      <span key={idx} className="px-3 py-1 bg-grey-100 text-grey-700 text-sm rounded-full">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* CTA Section */}
      <section className="py-24 bg-white border-t border-grey-100">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-5xl font-black text-grey-900 mb-8 tracking-tight">
              Inspired by Our <span className="text-primary italic">Portfolio?</span>
            </h2>
            <p className="text-xl text-grey-500 mb-12 font-medium">
              Every project is unique. Let's design a custom solar solution that perfectly fits your energy needs.
            </p>
            <button 
              onClick={() => navigate('/contact')}
              className="group inline-flex items-center gap-4 px-10 py-5 bg-primary text-white rounded-full font-black text-lg hover:bg-primary-dark transition-all shadow-2xl shadow-primary/30"
            >
              Get a Customized Plan
              <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
            </button>
          </motion.div>
        </div>
      </section>
    </main>
  );
}