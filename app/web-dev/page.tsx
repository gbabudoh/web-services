'use client';

import { motion } from 'framer-motion';
import { 
  Code2, 
  Smartphone, 
  Globe, 
  Zap, 
  ArrowRight,
  CheckCircle,
  Monitor,
  Database,
  Cloud,
  Layers,
  Palette,
  Search,
  BarChart3,
  Lock,
  Users,
  Star,
  Package,
  Settings,
  FileCode,
  Workflow
} from 'lucide-react';
import Link from 'next/link';
import Navigation from '@/components/Navigation';

export default function WebDevPage() {

  const techStack = [
    { name: 'Next.js', icon: <Code2 className="w-6 h-6" />, color: 'bg-slate-900' },
    { name: 'React', icon: <Code2 className="w-6 h-6" />, color: 'bg-blue-500' },
    { name: 'TypeScript', icon: <FileCode className="w-6 h-6" />, color: 'bg-blue-600' },
    { name: 'Tailwind CSS', icon: <Palette className="w-6 h-6" />, color: 'bg-cyan-500' },
    { name: 'Node.js', icon: <Database className="w-6 h-6" />, color: 'bg-green-600' },
    { name: 'MongoDB', icon: <Database className="w-6 h-6" />, color: 'bg-green-500' },
    { name: 'PostgreSQL', icon: <Database className="w-6 h-6" />, color: 'bg-blue-700' },
    { name: 'AWS', icon: <Cloud className="w-6 h-6" />, color: 'bg-orange-500' }
  ];

  const packages = [
    {
      name: 'Starter Website',
      price: '£300',
      duration: '1-2 weeks',
      icon: <Globe className="w-8 h-8" />,
      description: 'Perfect for small businesses and startups',
      features: [
        'Up to 5 pages',
        'Responsive design',
        'Contact form',
        'Basic SEO',
        'Social media links',
        '1 month support'
      ],
      color: 'from-blue-500 to-blue-600'
    },
    {
      name: 'Business Website',
      price: '£1,200',
      duration: '2-3 weeks',
      icon: <Monitor className="w-8 h-8" />,
      description: 'Comprehensive solution for growing businesses',
      features: [
        'Up to 10 pages',
        'Custom design',
        'CMS integration',
        'Advanced SEO',
        'Blog functionality',
        'Analytics dashboard',
        '3 months support'
      ],
      color: 'from-purple-500 to-purple-600',
      popular: true
    },
    {
      name: 'E-commerce Store',
      price: '£2,500',
      duration: '4-6 weeks',
      icon: <Package className="w-8 h-8" />,
      description: 'Full-featured online store',
      features: [
        'Unlimited products',
        'Payment gateway',
        'Inventory management',
        'Order tracking',
        'Customer accounts',
        'Marketing tools',
        '6 months support'
      ],
      color: 'from-green-500 to-green-600'
    },
    {
      name: 'Custom Web App',
      price: 'Custom',
      duration: '6-12 weeks',
      icon: <Layers className="w-8 h-8" />,
      description: 'Tailored solutions for unique needs',
      features: [
        'Custom functionality',
        'API development',
        'Database design',
        'User authentication',
        'Admin panel',
        'Third-party integrations',
        '12 months support'
      ],
      color: 'from-orange-500 to-orange-600'
    }
  ];

  const features = [
    {
      icon: <Zap className="w-6 h-6" />,
      title: 'Lightning Fast',
      description: 'Optimized for speed with 90+ PageSpeed scores'
    },
    {
      icon: <Lock className="w-6 h-6" />,
      title: 'Secure',
      description: 'SSL certificates and security best practices'
    },
    {
      icon: <Search className="w-6 h-6" />,
      title: 'SEO Optimized',
      description: 'Built-in SEO to rank higher on Google'
    },
    {
      icon: <Smartphone className="w-6 h-6" />,
      title: 'Mobile First',
      description: 'Perfect on all devices and screen sizes'
    },
    {
      icon: <BarChart3 className="w-6 h-6" />,
      title: 'Analytics',
      description: 'Track visitors and measure performance'
    },
    {
      icon: <Settings className="w-6 h-6" />,
      title: 'Easy to Manage',
      description: 'Update content without technical knowledge'
    }
  ];

  const portfolio = [
    {
      title: 'E-commerce Fashion Store',
      category: 'E-commerce',
      image: '🛍️',
      tech: ['Next.js', 'Stripe', 'MongoDB'],
      results: '300% increase in online sales'
    },
    {
      title: 'SaaS Dashboard',
      category: 'Web Application',
      image: '📊',
      tech: ['React', 'Node.js', 'PostgreSQL'],
      results: '10,000+ active users'
    },
    {
      title: 'Corporate Website',
      category: 'Business',
      image: '🏢',
      tech: ['Next.js', 'Tailwind', 'CMS'],
      results: '500% more leads generated'
    }
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section - Compact and Focused */}
      <section className="pt-32 pb-20 bg-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-50 text-blue-600 text-sm font-medium mb-6">
                <Code2 className="w-4 h-4 mr-2" />
                Web Development Services
              </div>
              
              <h1 className="text-5xl lg:text-6xl font-bold mb-6 text-slate-900">
                Professional Websites That <span className="gradient-text">Drive Results</span>
              </h1>
              
              <p className="text-xl text-slate-600 mb-8 leading-relaxed">
                From simple business websites to complex web applications, we build fast, 
                secure, and scalable solutions using modern technology.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
                <Link href="#packages" className="btn-primary">
                  View Packages & Pricing
                </Link>
                <Link href="#portfolio" className="btn-secondary">
                  See Our Work
                </Link>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-3 gap-6 max-w-2xl mx-auto pt-8 border-t border-slate-200">
                <div>
                  <div className="text-3xl font-bold text-primary-600">200+</div>
                  <div className="text-sm text-slate-600">Projects Delivered</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-primary-600">98%</div>
                  <div className="text-sm text-slate-600">Client Satisfaction</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-primary-600">5★</div>
                  <div className="text-sm text-slate-600">Average Rating</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-16 bg-slate-50">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-6 rounded-xl border border-slate-200 hover:shadow-lg transition-shadow duration-300"
              >
                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center text-primary-600 mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">{feature.title}</h3>
                <p className="text-slate-600 text-sm">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Packages Section */}
      <section id="packages" className="py-20 bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">
              Packages & Pricing
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Choose the perfect package for your needs. All packages include hosting setup and training.
            </p>
          </div>

          <div className="grid lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
            {packages.map((pkg, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`relative bg-white rounded-2xl border-2 p-6 hover:shadow-xl transition-all duration-300 ${
                  pkg.popular ? 'border-primary-500 shadow-lg scale-105' : 'border-slate-200'
                }`}
              >
                {pkg.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-primary-500 text-white px-4 py-1 rounded-full text-sm font-semibold">
                      Most Popular
                    </span>
                  </div>
                )}

                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${pkg.color} flex items-center justify-center text-white mb-4`}>
                  {pkg.icon}
                </div>

                <h3 className="text-xl font-bold text-slate-900 mb-2">{pkg.name}</h3>
                <div className="text-3xl font-bold text-primary-600 mb-1">{pkg.price}</div>
                <div className="text-sm text-slate-500 mb-4">{pkg.duration}</div>
                <p className="text-slate-600 text-sm mb-6">{pkg.description}</p>

                <ul className="space-y-3 mb-6">
                  {pkg.features.map((feature, i) => (
                    <li key={i} className="flex items-start text-sm text-slate-700">
                      <CheckCircle className="w-4 h-4 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <button className={`w-full py-3 rounded-lg font-semibold transition-colors ${
                  pkg.popular 
                    ? 'bg-primary-600 text-white hover:bg-primary-700' 
                    : 'bg-slate-100 text-slate-900 hover:bg-slate-200'
                }`}>
                  Get Started
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Stack */}
      <section className="py-16 bg-slate-50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">
              Built With Modern Technology
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              We use industry-leading frameworks and tools to ensure your website is fast, secure, and scalable.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto">
            {techStack.map((tech, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className={`${tech.color} text-white px-6 py-3 rounded-lg flex items-center space-x-2 shadow-md hover:shadow-lg transition-shadow`}
              >
                {tech.icon}
                <span className="font-semibold">{tech.name}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-20 bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">
              Recent Projects
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              See some of our recent work and the results we've achieved for our clients.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {portfolio.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-slate-50 rounded-2xl overflow-hidden hover:shadow-xl transition-shadow duration-300"
              >
                <div className="h-48 bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-6xl">
                  {project.image}
                </div>
                <div className="p-6">
                  <div className="text-sm text-primary-600 font-semibold mb-2">{project.category}</div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">{project.title}</h3>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map((t, i) => (
                      <span key={i} className="text-xs bg-white px-3 py-1 rounded-full text-slate-600 border border-slate-200">
                        {t}
                      </span>
                    ))}
                  </div>
                  <p className="text-sm text-slate-600 font-medium">{project.results}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary-600 to-primary-700 text-white">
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
              Get a free consultation and quote for your web development project.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" className="btn-primary bg-white text-primary-600 hover:bg-slate-100">
                Get Free Quote
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
              <Link href="tel:+44123456789" className="btn-secondary">
                Call Us Now
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-16">
        <div className="container-custom">
          <div className="grid lg:grid-cols-4 gap-8 mb-12">
            <div className="lg:col-span-2">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-accent-500 rounded-xl flex items-center justify-center">
                  <Zap className="w-6 h-6 text-white" />
                </div>
                <span className="text-2xl font-bold text-white">SME Platform</span>
              </div>
              <p className="text-slate-400 mb-6 max-w-md">
                Empowering businesses with cutting-edge web development solutions and digital transformation services.
              </p>
            </div>
            
            <div>
              <h4 className="text-white font-semibold mb-4">Services</h4>
              <ul className="space-y-2">
                <li><Link href="#" className="hover:text-primary-400 transition-colors">Corporate Websites</Link></li>
                <li><Link href="#" className="hover:text-primary-400 transition-colors">E-commerce</Link></li>
                <li><Link href="#" className="hover:text-primary-400 transition-colors">Web Applications</Link></li>
                <li><Link href="#" className="hover:text-primary-400 transition-colors">Maintenance</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-white font-semibold mb-4">Company</h4>
              <ul className="space-y-2">
                <li><Link href="/" className="hover:text-primary-400 transition-colors">Home</Link></li>
                <li><Link href="#" className="hover:text-primary-400 transition-colors">About Us</Link></li>
                <li><Link href="#" className="hover:text-primary-400 transition-colors">Contact</Link></li>
                <li><Link href="#" className="hover:text-primary-400 transition-colors">Portfolio</Link></li>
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