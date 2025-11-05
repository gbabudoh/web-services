'use client';

import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import {
  Briefcase,
  Filter,
  Search,
  ArrowRight,
  Calendar,
  ExternalLink,
  Zap,
  Star
} from 'lucide-react';
import Link from 'next/link';
import Navigation from '@/components/Navigation';
import LoadingSpinner from '@/components/LoadingSpinner';

interface Portfolio {
  _id: string;
  title: string;
  clientName: string;
  slug: string;
  description: string;
  category: string;
  technologies: string[];
  imageUrl?: string;
  featured: boolean;
  completedDate: string;
  achievements: string[];
}

export default function PortfolioPage() {
  const [portfolios, setPortfolios] = useState<Portfolio[]>([]);
  const [filteredPortfolios, setFilteredPortfolios] = useState<Portfolio[]>([]);
  const [loading, setLoading] = useState(true);
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchPortfolios();
  }, []);

  useEffect(() => {
    filterPortfolios();
  }, [categoryFilter, searchTerm, portfolios]);

  const fetchPortfolios = async () => {
    try {
      const res = await fetch('/api/portfolio');
      const data = await res.json();

      if (data.success) {
        setPortfolios(data.data);
        setFilteredPortfolios(data.data);
      }
    } catch (error) {
      console.error('Failed to fetch portfolios');
    } finally {
      setLoading(false);
    }
  };

  const filterPortfolios = () => {
    let filtered = portfolios;

    if (categoryFilter !== 'all') {
      filtered = filtered.filter((p) => p.category === categoryFilter);
    }

    if (searchTerm) {
      filtered = filtered.filter(
        (p) =>
          p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          p.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
          p.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredPortfolios(filtered);
  };

  const categories = [
    { value: 'all', label: 'All Projects' },
    { value: 'web-development', label: 'Web Development' },
    { value: 'crm', label: 'CRM Solutions' },
    { value: 'ecommerce', label: 'E-commerce' },
    { value: 'maintenance', label: 'Maintenance' },
    { value: 'other', label: 'Other' },
  ];

  const featuredProjects = portfolios.filter((p) => p.featured).slice(0, 3);

  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-slate-900 via-primary-900 to-accent-900 text-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 mb-6">
                <Briefcase className="w-4 h-4 mr-2" />
                Our Work
              </div>

              <h1 className="text-5xl lg:text-6xl font-bold mb-6">
                Portfolio & Case Studies
              </h1>

              <p className="text-xl text-slate-300 mb-8 leading-relaxed">
                Explore our successful projects and see how we've helped businesses 
                achieve their digital goals.
              </p>

              <div className="grid grid-cols-3 gap-6 max-w-2xl mx-auto pt-8 border-t border-white/20">
                <div>
                  <div className="text-3xl font-bold">{portfolios.length}+</div>
                  <div className="text-sm text-slate-300">Projects Completed</div>
                </div>
                <div>
                  <div className="text-3xl font-bold">98%</div>
                  <div className="text-sm text-slate-300">Client Satisfaction</div>
                </div>
                <div>
                  <div className="text-3xl font-bold">5★</div>
                  <div className="text-sm text-slate-300">Average Rating</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      {featuredProjects.length > 0 && (
        <section className="py-20 bg-white">
          <div className="container-custom">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-slate-900 mb-4">
                Featured Projects
              </h2>
              <p className="text-lg text-slate-600">
                Our most successful and impactful work
              </p>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
              {featuredProjects.map((project, index) => (
                <motion.div
                  key={project._id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Link
                    href={`/portfolio/${project.slug}`}
                    className="block group"
                  >
                    <div className="bg-gradient-to-br from-primary-50 to-accent-50 rounded-2xl overflow-hidden border-2 border-primary-200 hover:shadow-xl transition-all duration-300">
                      <div className="h-48 bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center relative">
                        <Star className="w-12 h-12 text-white fill-current" />
                        <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-white text-sm font-semibold">
                          Featured
                        </div>
                      </div>
                      <div className="p-6">
                        <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-primary-600 transition-colors">
                          {project.title}
                        </h3>
                        <p className="text-sm text-slate-600 mb-4">{project.clientName}</p>
                        <p className="text-slate-700 mb-4 line-clamp-2">
                          {project.description}
                        </p>
                        {project.achievements.length > 0 && (
                          <div className="text-sm font-semibold text-primary-600 mb-4">
                            {project.achievements[0]}
                          </div>
                        )}
                        <div className="flex items-center text-primary-600 font-medium">
                          View Case Study
                          <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Filters */}
      <section className="py-16 bg-slate-50">
        <div className="container-custom">
          <div className="bg-white rounded-xl border border-slate-200 p-6 mb-8">
            <div className="grid md:grid-cols-2 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search projects..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="input pl-10"
                />
              </div>
              <div className="relative">
                <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
                <select
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value)}
                  className="input pl-10"
                >
                  {categories.map((cat) => (
                    <option key={cat.value} value={cat.value}>
                      {cat.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Portfolio Grid */}
          {loading ? (
            <div className="flex justify-center py-20">
              <LoadingSpinner size="lg" />
            </div>
          ) : filteredPortfolios.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-slate-600 text-lg">No projects found</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredPortfolios.map((project, index) => (
                <motion.div
                  key={project._id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Link
                    href={`/portfolio/${project.slug}`}
                    className="block group"
                  >
                    <div className="bg-white rounded-2xl overflow-hidden border border-slate-200 hover:shadow-xl transition-all duration-300 h-full">
                      <div className="h-48 bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center">
                        <Briefcase className="w-12 h-12 text-slate-400" />
                      </div>
                      <div className="p-6">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs font-semibold text-primary-600 uppercase">
                            {project.category.replace('-', ' ')}
                          </span>
                          <div className="flex items-center text-xs text-slate-500">
                            <Calendar className="w-3 h-3 mr-1" />
                            {new Date(project.completedDate).getFullYear()}
                          </div>
                        </div>
                        <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-primary-600 transition-colors">
                          {project.title}
                        </h3>
                        <p className="text-sm text-slate-600 mb-4">{project.clientName}</p>
                        <p className="text-slate-700 mb-4 line-clamp-3">
                          {project.description}
                        </p>
                        {project.technologies.length > 0 && (
                          <div className="flex flex-wrap gap-2 mb-4">
                            {project.technologies.slice(0, 3).map((tech, i) => (
                              <span
                                key={i}
                                className="text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        )}
                        <div className="flex items-center text-primary-600 font-medium">
                          View Details
                          <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary-600 to-accent-600 text-white">
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-4">
              Ready to Start Your Project?
            </h2>
            <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
              Let's create something amazing together. Get in touch to discuss your project.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" className="btn-primary bg-white text-primary-600 hover:bg-slate-100">
                Get Started
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
              <Link href="/" className="btn-secondary">
                Back to Home
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12">
        <div className="container-custom">
          <div className="grid lg:grid-cols-4 gap-8 mb-8">
            <div className="lg:col-span-2">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-accent-500 rounded-xl flex items-center justify-center">
                  <Zap className="w-6 h-6 text-white" />
                </div>
                <span className="text-2xl font-bold text-white">SME Platform</span>
              </div>
              <p className="text-slate-400 max-w-md">
                Professional web development and digital solutions for businesses.
              </p>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4">Services</h4>
              <ul className="space-y-2">
                <li>
                  <Link href="/web-dev" className="hover:text-primary-400 transition-colors">
                    Web Development
                  </Link>
                </li>
                <li>
                  <Link href="/crm" className="hover:text-primary-400 transition-colors">
                    CRM Solutions
                  </Link>
                </li>
                <li>
                  <Link href="/ecommerce" className="hover:text-primary-400 transition-colors">
                    E-commerce
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4">Company</h4>
              <ul className="space-y-2">
                <li>
                  <Link href="/" className="hover:text-primary-400 transition-colors">
                    Home
                  </Link>
                </li>
                <li>
                  <Link href="/portfolio" className="hover:text-primary-400 transition-colors">
                    Portfolio
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-primary-400 transition-colors">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-slate-800 pt-8 text-center">
            <p>&copy; 2024 SME Platform. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
