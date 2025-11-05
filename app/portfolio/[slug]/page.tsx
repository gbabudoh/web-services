'use client';

import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import {
  ArrowLeft,
  Calendar,
  ExternalLink,
  CheckCircle,
  Tag,
  Zap
} from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Navigation from '@/components/Navigation';
import LoadingSpinner from '@/components/LoadingSpinner';

interface Portfolio {
  _id: string;
  title: string;
  clientName: string;
  slug: string;
  description: string;
  caseStudy: string;
  achievements: string[];
  category: string;
  technologies: string[];
  imageUrl?: string;
  projectUrl?: string;
  completedDate: string;
}

export default function PortfolioDetailPage({ params }: { params: { slug: string } }) {
  const router = useRouter();
  const [portfolio, setPortfolio] = useState<Portfolio | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPortfolio();
  }, []);

  const fetchPortfolio = async () => {
    try {
      const res = await fetch('/api/portfolio');
      const data = await res.json();

      if (data.success) {
        const found = data.data.find((p: Portfolio) => p.slug === params.slug);
        if (found) {
          setPortfolio(found);
        } else {
          router.push('/portfolio');
        }
      }
    } catch (error) {
      console.error('Failed to fetch portfolio');
      router.push('/portfolio');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (!portfolio) {
    return null;
  }

  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-12 bg-gradient-to-br from-slate-900 to-primary-900 text-white">
        <div className="container-custom">
          <Link
            href="/portfolio"
            className="inline-flex items-center text-white/80 hover:text-white mb-8 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Portfolio
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 mb-6">
              <Tag className="w-4 h-4 mr-2" />
              {portfolio.category.replace('-', ' ')}
            </div>

            <h1 className="text-5xl lg:text-6xl font-bold mb-6">
              {portfolio.title}
            </h1>

            <p className="text-xl text-slate-300 mb-8">
              {portfolio.description}
            </p>

            <div className="flex flex-wrap items-center gap-6 text-sm">
              <div className="flex items-center">
                <Calendar className="w-5 h-5 mr-2" />
                Completed: {new Date(portfolio.completedDate).toLocaleDateString('en-US', {
                  month: 'long',
                  year: 'numeric'
                })}
              </div>
              <div>
                Client: <span className="font-semibold">{portfolio.clientName}</span>
              </div>
              {portfolio.projectUrl && (
                <a
                  href={portfolio.projectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg transition-colors"
                >
                  <ExternalLink className="w-4 h-4 mr-2" />
                  Visit Website
                </a>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            {/* Achievements */}
            {portfolio.achievements.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-gradient-to-br from-primary-50 to-accent-50 rounded-2xl p-8 mb-12 border border-primary-200"
              >
                <h2 className="text-2xl font-bold text-slate-900 mb-6">
                  Key Achievements
                </h2>
                <div className="grid md:grid-cols-2 gap-4">
                  {portfolio.achievements.map((achievement, index) => (
                    <div key={index} className="flex items-start">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3 flex-shrink-0 mt-0.5" />
                      <span className="text-slate-700 font-medium">{achievement}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Case Study */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-12"
            >
              <h2 className="text-3xl font-bold text-slate-900 mb-6">
                Case Study
              </h2>
              <div className="prose prose-lg max-w-none">
                {portfolio.caseStudy.split('\n').map((paragraph, index) => (
                  <p key={index} className="text-slate-700 leading-relaxed mb-4">
                    {paragraph}
                  </p>
                ))}
              </div>
            </motion.div>

            {/* Technologies */}
            {portfolio.technologies.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-slate-50 rounded-2xl p-8 border border-slate-200"
              >
                <h2 className="text-2xl font-bold text-slate-900 mb-6">
                  Technologies Used
                </h2>
                <div className="flex flex-wrap gap-3">
                  {portfolio.technologies.map((tech, index) => (
                    <span
                      key={index}
                      className="px-4 py-2 bg-white border border-slate-200 rounded-lg text-slate-700 font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            )}
          </div>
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
              Want Similar Results?
            </h2>
            <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
              Let's discuss how we can help your business achieve its goals.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" className="btn-primary bg-white text-primary-600 hover:bg-slate-100">
                Start Your Project
              </Link>
              <Link href="/portfolio" className="btn-secondary">
                View More Projects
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
