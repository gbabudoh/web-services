'use client';

import { motion } from 'framer-motion';
import { 
  Shield, 
  Zap, 
  Clock,
  CheckCircle,
  ArrowRight,
  AlertTriangle,
  RefreshCw,
  Lock,
  Server,
  Database,
  Globe,
  FileText,
  TrendingUp,
  Users,
  Wrench,
  Activity,
  Bell,
  BarChart3,
  CloudOff,
  HardDrive
} from 'lucide-react';
import Link from 'next/link';
import Navigation from '@/components/Navigation';

export default function MaintenancePage() {
  const benefits = [
    {
      icon: <Shield className="w-6 h-6" />,
      title: 'Security Updates',
      description: 'Regular patches to keep your site secure'
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: 'Performance Optimization',
      description: 'Keep your website fast and responsive'
    },
    {
      icon: <Database className="w-6 h-6" />,
      title: 'Daily Backups',
      description: 'Automatic backups to prevent data loss'
    },
    {
      icon: <Activity className="w-6 h-6" />,
      title: '24/7 Monitoring',
      description: 'Proactive monitoring and alerts'
    },
    {
      icon: <RefreshCw className="w-6 h-6" />,
      title: 'Content Updates',
      description: 'Quick changes when you need them'
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: 'Expert Support',
      description: 'Technical help whenever you need it'
    }
  ];

  const services = [
    {
      title: 'Security & Updates',
      icon: <Lock className="w-6 h-6" />,
      items: [
        'Security patches & updates',
        'Malware scanning',
        'SSL certificate renewal',
        'Firewall configuration',
        'Vulnerability assessments',
        'Security audits'
      ]
    },
    {
      title: 'Performance',
      icon: <Zap className="w-6 h-6" />,
      items: [
        'Speed optimization',
        'Database optimization',
        'Cache management',
        'Image compression',
        'Code optimization',
        'CDN setup'
      ]
    },
    {
      title: 'Backups & Recovery',
      icon: <Database className="w-6 h-6" />,
      items: [
        'Daily automated backups',
        'Off-site backup storage',
        'Quick restore capability',
        'Disaster recovery plan',
        'Version control',
        'Data integrity checks'
      ]
    },
    {
      title: 'Monitoring',
      icon: <Activity className="w-6 h-6" />,
      items: [
        'Uptime monitoring',
        'Performance tracking',
        'Error logging',
        'Traffic analytics',
        'Alert notifications',
        'Monthly reports'
      ]
    },
    {
      title: 'Content Management',
      icon: <FileText className="w-6 h-6" />,
      items: [
        'Text & image updates',
        'New page creation',
        'Blog post publishing',
        'Product updates',
        'Menu changes',
        'Form modifications'
      ]
    },
    {
      title: 'Technical Support',
      icon: <Wrench className="w-6 h-6" />,
      items: [
        'Bug fixes',
        'Troubleshooting',
        'Email support',
        'Phone support',
        'Emergency assistance',
        'Training & guidance'
      ]
    }
  ];

  const packages = [
    {
      name: 'Basic Care',
      price: '£35',
      period: 'per month',
      icon: <Shield className="w-8 h-8" />,
      description: 'Essential maintenance for small sites',
      features: [
        'Weekly security updates',
        'Daily backups (7-day retention)',
        'Uptime monitoring',
        'Monthly performance report',
        '2 hours content updates/month',
        'Email support (48h response)',
        'SSL certificate management'
      ],
      color: 'from-green-500 to-green-600',
      hours: '2 hours/month'
    },
    {
      name: 'Professional Care',
      price: '£75',
      period: 'per month',
      icon: <Zap className="w-8 h-8" />,
      description: 'Comprehensive maintenance package',
      features: [
        'Daily security updates',
        'Daily backups (30-day retention)',
        '24/7 uptime monitoring',
        'Weekly performance reports',
        '5 hours content updates/month',
        'Priority email & phone support',
        'Performance optimization',
        'Monthly security audit'
      ],
      color: 'from-blue-500 to-blue-600',
      popular: true,
      hours: '5 hours/month'
    },
    {
      name: 'Enterprise Care',
      price: '£150',
      period: 'per month',
      icon: <Server className="w-8 h-8" />,
      description: 'Premium support for critical sites',
      features: [
        'Real-time security monitoring',
        'Hourly backups (90-day retention)',
        'Advanced monitoring & alerts',
        'Daily performance optimization',
        '10 hours updates/month',
        '24/7 priority support',
        'Dedicated account manager',
        'Emergency response (1h)',
        'Custom development included'
      ],
      color: 'from-purple-500 to-purple-600',
      hours: '10 hours/month'
    }
  ];

  const whyMaintenance = [
    {
      problem: 'Website Hacked',
      icon: <AlertTriangle className="w-8 h-8 text-red-500" />,
      solution: 'Regular security updates prevent 99% of attacks',
      stat: '30,000+ sites hacked daily'
    },
    {
      problem: 'Data Loss',
      icon: <CloudOff className="w-8 h-8 text-orange-500" />,
      solution: 'Daily backups ensure you never lose data',
      stat: '60% of businesses close after data loss'
    },
    {
      problem: 'Slow Website',
      icon: <Clock className="w-8 h-8 text-yellow-500" />,
      solution: 'Performance optimization keeps visitors engaged',
      stat: '53% leave if site takes >3 seconds'
    },
    {
      problem: 'Downtime',
      icon: <Server className="w-8 h-8 text-blue-500" />,
      solution: '24/7 monitoring catches issues before users do',
      stat: 'Average cost: £4,000/hour'
    }
  ];

  const addOns = [
    { name: 'Extra Support Hours', price: '£50/hour', icon: <Clock className="w-5 h-5" /> },
    { name: 'Emergency Support', price: '£100/hour', icon: <Bell className="w-5 h-5" /> },
    { name: 'SEO Optimization', price: '£150/month', icon: <TrendingUp className="w-5 h-5" /> },
    { name: 'Advanced Analytics', price: '£75/month', icon: <BarChart3 className="w-5 h-5" /> }
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-green-100 text-green-700 text-sm font-medium mb-6">
                <Shield className="w-4 h-4 mr-2" />
                Website Maintenance & Support
              </div>
              
              <h1 className="text-5xl lg:text-6xl font-bold mb-6 text-slate-900">
                Keep Your Website <span className="gradient-text">Secure, Fast & Updated</span>
              </h1>
              
              <p className="text-xl text-slate-600 mb-8 leading-relaxed">
                Don't let your website become vulnerable, slow, or outdated. Our maintenance 
                plans ensure your site stays secure, performs well, and is always up-to-date.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
                <Link href="#packages" className="btn-primary">
                  View Maintenance Plans
                </Link>
                <Link href="#services" className="btn-secondary">
                  What's Included
                </Link>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-3 gap-6 max-w-2xl mx-auto pt-8 border-t border-slate-200">
                <div>
                  <div className="text-3xl font-bold text-green-600">99.9%</div>
                  <div className="text-sm text-slate-600">Uptime Guarantee</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-green-600">24/7</div>
                  <div className="text-sm text-slate-600">Monitoring</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-green-600">&lt;1hr</div>
                  <div className="text-sm text-slate-600">Response Time</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Maintenance Matters */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">
              Why Website Maintenance Matters
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Without regular maintenance, your website is at risk. Here's what can go wrong.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {whyMaintenance.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-slate-50 rounded-2xl p-8 border border-slate-200"
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="flex-shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 mb-2">{item.problem}</h3>
                    <p className="text-sm text-slate-500 mb-3">{item.stat}</p>
                    <p className="text-slate-700">{item.solution}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Grid */}
      <section className="py-16 bg-slate-50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">
              What You Get With Our Maintenance
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Comprehensive care to keep your website running smoothly.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-6 rounded-xl border border-slate-200 hover:shadow-lg transition-shadow duration-300"
              >
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center text-green-600 mb-4">
                  {benefit.icon}
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">{benefit.title}</h3>
                <p className="text-slate-600 text-sm">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">
              Complete Maintenance Services
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Everything your website needs to stay secure, fast, and up-to-date.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-slate-50 rounded-xl p-6 border border-slate-200 hover:shadow-lg transition-shadow duration-300"
              >
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center text-green-600 mb-4">
                  {service.icon}
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-4">{service.title}</h3>
                <ul className="space-y-2">
                  {service.items.map((item, i) => (
                    <li key={i} className="flex items-start text-sm text-slate-600">
                      <CheckCircle className="w-4 h-4 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Packages Section */}
      <section id="packages" className="py-20 bg-slate-50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">
              Maintenance Plans & Pricing
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Choose the right level of support for your website. Cancel anytime.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto mb-12">
            {packages.map((pkg, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`relative bg-white rounded-2xl border-2 p-8 hover:shadow-xl transition-all duration-300 ${
                  pkg.popular ? 'border-green-500 shadow-lg scale-105' : 'border-slate-200'
                }`}
              >
                {pkg.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-green-500 text-white px-4 py-1 rounded-full text-sm font-semibold">
                      Most Popular
                    </span>
                  </div>
                )}

                <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${pkg.color} flex items-center justify-center text-white mb-6`}>
                  {pkg.icon}
                </div>

                <h3 className="text-2xl font-bold text-slate-900 mb-2">{pkg.name}</h3>
                <div className="mb-4">
                  <div className="text-4xl font-bold text-green-600">{pkg.price}</div>
                  <div className="text-sm text-slate-500">{pkg.period}</div>
                  <div className="text-sm font-semibold text-slate-700 mt-2">{pkg.hours}</div>
                </div>
                <p className="text-slate-600 mb-6">{pkg.description}</p>

                <ul className="space-y-3 mb-8">
                  {pkg.features.map((feature, i) => (
                    <li key={i} className="flex items-start text-sm text-slate-700">
                      <CheckCircle className="w-4 h-4 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <button className={`w-full py-3 rounded-lg font-semibold transition-colors ${
                  pkg.popular 
                    ? 'bg-green-600 text-white hover:bg-green-700' 
                    : 'bg-slate-100 text-slate-900 hover:bg-slate-200'
                }`}>
                  Get Started
                </button>
              </motion.div>
            ))}
          </div>

          {/* Add-ons */}
          <div className="max-w-3xl mx-auto">
            <h3 className="text-2xl font-bold text-slate-900 mb-6 text-center">Optional Add-ons</h3>
            <div className="grid md:grid-cols-2 gap-4">
              {addOns.map((addon, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className="bg-white p-4 rounded-lg border border-slate-200 flex items-center justify-between"
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center text-green-600">
                      {addon.icon}
                    </div>
                    <span className="font-semibold text-slate-900">{addon.name}</span>
                  </div>
                  <span className="text-green-600 font-bold">{addon.price}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-green-600 to-emerald-600 text-white">
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-4">
              Protect Your Website Today
            </h2>
            <p className="text-xl text-green-100 mb-8 max-w-2xl mx-auto">
              Don't wait for problems to happen. Get proactive maintenance and support now.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" className="btn-primary bg-white text-green-600 hover:bg-slate-100">
                Start Maintenance Plan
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
                Professional website maintenance and support services to keep your site secure and running smoothly.
              </p>
            </div>
            
            <div>
              <h4 className="text-white font-semibold mb-4">Services</h4>
              <ul className="space-y-2">
                <li><Link href="/web-dev" className="hover:text-primary-400 transition-colors">Web Development</Link></li>
                <li><Link href="/crm" className="hover:text-primary-400 transition-colors">CRM Solutions</Link></li>
                <li><Link href="/ecommerce" className="hover:text-primary-400 transition-colors">E-commerce</Link></li>
                <li><Link href="/maintenance" className="hover:text-primary-400 transition-colors">Maintenance</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-white font-semibold mb-4">Company</h4>
              <ul className="space-y-2">
                <li><Link href="/" className="hover:text-primary-400 transition-colors">Home</Link></li>
                <li><Link href="#" className="hover:text-primary-400 transition-colors">About</Link></li>
                <li><Link href="#" className="hover:text-primary-400 transition-colors">Contact</Link></li>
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
