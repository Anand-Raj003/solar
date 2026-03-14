import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Calendar,
  User,
  Clock,
  ArrowRight,
  Search,
  Tag,
  TrendingUp,
  Zap,
  Shield,
  Leaf,
  Sun
} from 'lucide-react';

export default function BlogsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    { id: 'all', label: 'All Posts', count: 12 },
    { id: 'technology', label: 'Technology', count: 4 },
    { id: 'business', label: 'Business', count: 3 },
    { id: 'sustainability', label: 'Sustainability', count: 3 },
    { id: 'case-studies', label: 'Case Studies', count: 2 }
  ];

  const blogPosts = [
    {
      id: 1,
      title: 'The Future of Solar Energy: Trends Shaping 2026',
      excerpt: 'Explore the latest technological advancements and market trends that are revolutionizing the solar industry and what they mean for businesses and homeowners.',
      author: 'Dr. Rajesh Kumar',
      date: '2024-12-15',
      readTime: '8 min read',
      category: 'technology',
      tags: ['Solar Technology', 'Industry Trends', 'Innovation'],
      featured: true,
      image: 'https://images.unsplash.com/photo-1509391366360-1e97f52cefd4?auto=format&fit=crop&q=80&w=600'
    },
    {
      id: 2,
      title: 'ROI Analysis: Solar Investment Payback Period',
      excerpt: 'A comprehensive analysis of solar energy return on investment, including real case studies from Tamil Nadu and Andhra Pradesh projects.',
      author: 'Priya Sharma',
      date: '2024-12-10',
      readTime: '6 min read',
      category: 'business',
      tags: ['ROI', 'Financial Analysis', 'Case Study'],
      featured: false,
      image: 'https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?auto=format&fit=crop&q=80&w=600'
    },
    {
      id: 3,
      title: 'Solar Energy and Carbon Neutrality Goals',
      excerpt: 'How businesses can achieve their ESG targets through strategic solar investments and the environmental impact of going solar.',
      author: 'Dr. Arjun Patel',
      date: '2024-12-05',
      readTime: '7 min read',
      category: 'sustainability',
      tags: ['ESG', 'Carbon Neutrality', 'Sustainability'],
      featured: true,
      image: 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&q=80&w=600'
    },
    {
      id: 4,
      title: 'Advanced Solar Panel Technologies Explained',
      excerpt: 'Understanding PERC, bifacial, and thin-film technologies and which solution is best for your specific energy requirements.',
      author: 'Dr. Rajesh Kumar',
      date: '2024-11-28',
      readTime: '10 min read',
      category: 'technology',
      tags: ['Solar Panels', 'Technology', 'Efficiency'],
      featured: false,
      image: 'https://images.unsplash.com/photo-1581093458791-9f3c3900df4b?auto=format&fit=crop&q=80&w=600'
    },
    {
      id: 5,
      title: 'Industrial Solar Success Story: 25MW Chennai Project',
      excerpt: 'How a manufacturing facility achieved 100% energy independence and significant cost savings through our turnkey solar solution.',
      author: 'Suresh Nair',
      date: '2024-11-20',
      readTime: '5 min read',
      category: 'case-studies',
      tags: ['Case Study', 'Industrial', 'Success Story'],
      featured: false,
      image: 'https://images.unsplash.com/photo-1592833159057-6db19c403332?auto=format&fit=crop&q=80&w=600'
    },
    {
      id: 6,
      title: 'Solar Maintenance: Ensuring Long-term Performance',
      excerpt: 'Best practices for solar system maintenance and how proactive care can maximize your investment returns over the system lifecycle.',
      author: 'Priya Sharma',
      date: '2024-11-15',
      readTime: '6 min read',
      category: 'business',
      tags: ['Maintenance', 'Performance', 'Investment'],
      featured: false,
      image: 'https://images.unsplash.com/photo-1613665813446-82a78c468a1d?auto=format&fit=crop&q=80&w=600'
    },
    {
      id: 7,
      title: 'The Role of Solar in India\'s Energy Transition',
      excerpt: 'Analyzing India\'s renewable energy targets and how solar power is positioned to play a crucial role in achieving net-zero goals.',
      author: 'Dr. Arjun Patel',
      date: '2024-11-10',
      readTime: '9 min read',
      category: 'sustainability',
      tags: ['Energy Policy', 'India', 'Net Zero'],
      featured: true,
      image: 'https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&q=80&w=600'
    },
    {
      id: 8,
      title: 'Smart Solar: IoT Integration and Monitoring',
      excerpt: 'How IoT technology is transforming solar energy management with real-time monitoring, predictive maintenance, and optimization.',
      author: 'Dr. Rajesh Kumar',
      date: '2024-11-05',
      readTime: '8 min read',
      category: 'technology',
      tags: ['IoT', 'Smart Technology', 'Monitoring'],
      featured: false,
      image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=600'
    }
  ];

  const filteredPosts = blogPosts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesCategory = activeCategory === 'all' || post.category === activeCategory;

    return matchesSearch && matchesCategory;
  });

  const featuredPosts = blogPosts.filter(post => post.featured);
  const recentPosts = blogPosts.slice(0, 3);

  return (
    <main className="flex-grow">
      {/* Hero Section */}
      <section className="relative pt-40 pb-32 overflow-hidden bg-grey-900">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1581093458791-9f3c3900df4b?auto=format&fit=crop&q=80&w=2000" 
            alt="Blogs Banner"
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
              Solar Energy <br />
              <span className="text-blue-400">Insights & Knowledge</span>
            </h1>
            <p className="text-xl text-grey-300 max-w-4xl mx-auto">
              Stay informed with the latest trends, technologies, and insights from the solar energy industry.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Featured Posts */}
      <section className="py-8 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-12"
          >
            <h2 className="text-3xl font-bold text-grey-900 mb-4">Featured Articles</h2>
            <p className="text-grey-600">Our most popular and trending solar energy insights</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredPosts.map((post, index) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-2xl shadow-lg border border-grey-200 overflow-hidden hover:shadow-xl transition-all group"
              >
                <div className="h-48 bg-grey-200 relative overflow-hidden group">
                  <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                  <div className="absolute top-4 left-4 z-10">
                    <span className="px-3 py-1 bg-primary text-white text-xs font-semibold rounded-full">
                      Featured
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-4 text-sm text-grey-600 mb-3">
                    <div className="flex items-center gap-1">
                      <User className="w-4 h-4" />
                      {post.author}
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {new Date(post.date).toLocaleDateString()}
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {post.readTime}
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-grey-900 mb-3 group-hover:text-primary transition-colors">
                    {post.title}
                  </h3>

                  <p className="text-grey-600 text-sm mb-4 leading-relaxed">{post.excerpt}</p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {post.tags.slice(0, 2).map((tag, idx) => (
                      <span key={idx} className="px-2 py-1 bg-grey-100 text-grey-700 text-xs rounded-full">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <button className="inline-flex items-center gap-2 text-primary font-semibold hover:text-primary-dark transition-colors group">
                    Read More
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Search and Filter */}
      <section className="py-8 bg-grey-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-6 mb-8">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-grey-400" />
              <input
                type="text"
                placeholder="Search articles..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-xl border border-grey-200 bg-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
              />
            </div>

            {/* Categories */}
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                    activeCategory === category.id
                      ? 'bg-primary text-white'
                      : 'bg-white text-grey-700 hover:bg-grey-100'
                  }`}
                >
                  {category.label} ({category.count})
                </button>
              ))}
            </div>
          </div>

          {/* Blog Posts Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post, index) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-2xl shadow-lg border border-grey-200 overflow-hidden hover:shadow-xl transition-all group"
              >
                <div className="h-48 bg-grey-200 relative overflow-hidden group">
                  <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-4 text-sm text-grey-600 mb-3">
                    <div className="flex items-center gap-1">
                      <User className="w-4 h-4" />
                      {post.author}
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {new Date(post.date).toLocaleDateString()}
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {post.readTime}
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-grey-900 mb-3 group-hover:text-primary transition-colors">
                    {post.title}
                  </h3>

                  <p className="text-grey-600 text-sm mb-4 leading-relaxed">{post.excerpt}</p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {post.tags.slice(0, 2).map((tag, idx) => (
                      <span key={idx} className="px-2 py-1 bg-grey-100 text-grey-700 text-xs rounded-full">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <button className="inline-flex items-center gap-2 text-primary font-semibold hover:text-primary-dark transition-colors group">
                    Read More
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </motion.article>
            ))}
          </div>

          {filteredPosts.length === 0 && (
            <div className="text-center py-12">
              <p className="text-grey-600 text-lg">No articles found matching your search criteria.</p>
            </div>
          )}
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-12 bg-primary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Stay Updated with Solar Insights
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Get the latest solar energy news, technology updates, and industry insights delivered to your inbox.
            </p>

            <div className="max-w-md mx-auto flex gap-4">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-full border-0 focus:outline-none focus:ring-2 focus:ring-white"
              />
              <button className="px-8 py-3 bg-white text-primary rounded-full font-bold hover:bg-grey-100 transition-all">
                Subscribe
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}