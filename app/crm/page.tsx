'use client';

import { motion } from 'framer-motion';
import { 
  Users, 
  TrendingUp, 
  Calendar,
  Mail,
  Phone,
  BarChart3,
  FileText,
  Target,
  Zap,
  CheckCircle,
  ArrowRight,
  Clock,
  DollarSign,
  Briefcase,
  MessageSquare,
  Bell,
  Filter,
  PieChart
} from 'lucide-react';
import Link from 'next/link';
import Navigation from '@/components/Navigation';

export default function CRMPage() {
  const benefits = [
    {
      icon: <Users className="w-6 h-6" />,
      title: 'Centralized Customer Data',
      description: 'All customer information in one place'
    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: 'Boost Sales',
      description: 'Track leads and close more deals'
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: 'Save Time',
      description: 'Automate repetitive tasks'
    },
    {
      icon: <BarChart3 className="w-6 h-6" />,
      title: 'Better Insights',
      description: 'Make data-driven decisions'
    },
    {
      icon: <MessageSquare className="w-6 h-6" />,
      title: 'Improve Communication',
      description: 'Keep your team aligned'
    },
    {
      icon: <Target className="w-6 h-6" />,
      title: 'Increase Efficiency',
      description: 'Streamline your workflow'
    }
  ];

  const features = [
    {
      category: 'Contact Management',
      icon: <Users className="w-8 h-8" />,
      color: 'from-blue-500 to-blue-600',
      items: [
        'Complete customer profiles',
        'Contact history tracking',
        'Custom fields & tags',
        'Import/export contacts',
        'Duplicate detection',
        'Advanced search & filters'
      ]
    },
    {
      category: 'Sales Pipeline',
      icon: <TrendingUp className="w-8 h-8" />,
      color: 'from-green-500 to-green-600',
      items: [
        'Visual pipeline management',
        'Deal tracking & forecasting',
        'Custom sales stages',
        'Win/loss analysis',
        'Sales team performance',
        'Revenue reporting'
      ]
    },
    {
      category: 'Task & Calendar',
      icon: <Calendar className="w-8 h-8" />,
      color: 'from-purple-500 to-purple-600',
      items: [
        'Task assignment & tracking',
        'Appointment scheduling',
        'Reminders & notifications',
        'Team calendar view',
        'Meeting notes',
        'Follow-up automation'
      ]
    },
    {
      category: 'Email Integration',
      icon: <Mail className="w-8 h-8" />,
      color: 'from-orange-500 to-orange-600',
      items: [
        'Email sync & tracking',
        'Email templates',
        'Bulk email campaigns',
        'Open & click tracking',
        'Auto-logging emails',
        'Gmail/Outlook integration'
      ]
    },
    {
      category: 'Reports & Analytics',
      icon: <BarChart3 className="w-8 h-8" />,
      color: 'from-pink-500 to-pink-600',
      items: [
        'Custom dashboards',
        'Sales reports',
        'Activity reports',
        'Performance metrics',
        'Export to Excel/PDF',
        'Real-time analytics'
      ]
    },
    {
      category: 'Automation',
      icon: <Zap className="w-8 h-8" />,
      color: 'from-cyan-500 to-cyan-600',
      items: [
        'Workflow automation',
        'Auto-assign leads',
        'Email sequences',
        'Task automation',
        'Custom triggers',
        'Integration webhooks'
      ]
    }
  ];

  const packages = [
    {
      name: 'Starter CRM',
      price: '£800',
      setup: 'One-time',
      monthly: '£50/month',
      icon: <Briefcase className="w-8 h-8" />,
      description: 'Essential CRM for small teams',
      features: [
        'Up to 5 users',
        'Contact management',
        'Basic sales pipeline',
        'Task management',
        'Email integration',
        'Mobile app access',
        'Standard support'
      ],
      color: 'from-blue-500 to-blue-600'
    },
    {
      name: 'Professional CRM',
      price: '£1,500',
      setup: 'One-time',
      monthly: '£100/month',
      icon: <Target className="w-8 h-8" />,
      description: 'Advanced features for growing businesses',
      features: [
        'Up to 15 users',
        'Advanced pipeline',
        'Custom fields & workflows',
        'Email campaigns',
        'Reports & analytics',
        'API access',
        'Priority support',
        'Training included'
      ],
      color: 'from-purple-500 to-purple-600',
      popular: true
    },
    {
      name: 'Enterprise CRM',
      price: 'Custom',
      setup: 'Contact us',
      monthly: 'Custom pricing',
      icon: <PieChart className="w-8 h-8" />,
      description: 'Fully customized solution',
      features: [
        'Unlimited users',
        'Custom development',
        'Advanced automation',
        'Multi-team management',
        'Custom integrations',
        'Dedicated account manager',
        '24/7 support',
        'On-premise option'
      ],
      color: 'from-orange-500 to-orange-600'
    }
  ];

  const useCases = [
    {
      industry: 'Real Estate',
      icon: '🏠',
      description: 'Manage properties, clients, and viewings',
      features: ['Property listings', 'Client matching', 'Viewing scheduler', 'Commission tracking']
    },
    {
      industry: 'Professional Services',
      icon: '💼',
      description: 'Track clients, projects, and billable hours',
      features: ['Client portal', 'Project management', 'Time tracking', 'Invoice generation']
    },
    {
      industry: 'Healthcare',
      icon: '⚕️',
      description: 'Patient management and appointment booking',
      features: ['Patient records', 'Appointment system', 'Treatment history', 'Billing integration']
    },
    {
      industry: 'Retail & E-commerce',
      icon: '🛍️',
      description: 'Customer loyalty and order management',
      features: ['Customer profiles', 'Order history', 'Loyalty programs', 'Marketing automation']
    }
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-primary-50 to-purple-50">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary-100 text-primary-700 text-sm font-medium mb-6">
                <Users className="w-4 h-4 mr-2" />
                CRM Solutions
              </div>
              
              <h1 className="text-5xl lg:text-6xl font-bold mb-6 text-slate-900">
                Custom CRM Systems <span className="gradient-text">Built for Your Business</span>
              </h1>
              
              <p className="text-xl text-slate-600 mb-8 leading-relaxed">
                Stop using spreadsheets and generic tools. Get a tailored CRM that fits your 
                workflow, automates tasks, and helps you close more deals.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
                <Link href="#packages" className="btn-primary">
                  View Pricing
                </Link>
                <Link href="#features" className="btn-secondary">
                  Explore Features
                </Link>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-3 gap-6 max-w-2xl mx-auto pt-8 border-t border-slate-200">
                <div>
                  <div className="text-3xl font-bold text-primary-600">50+</div>
                  <div className="text-sm text-slate-600">CRM Systems Built</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-primary-600">40%</div>
                  <div className="text-sm text-slate-600">Avg. Sales Increase</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-primary-600">10hrs</div>
                  <div className="text-sm text-slate-600">Saved Per Week</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Benefits Grid */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">
              Why Your Business Needs a CRM
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              A custom CRM transforms how you manage customers and grow your business.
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
                className="bg-slate-50 p-6 rounded-xl hover:shadow-lg transition-shadow duration-300"
              >
                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center text-primary-600 mb-4">
                  {benefit.icon}
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">{benefit.title}</h3>
                <p className="text-slate-600 text-sm">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-slate-50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">
              Powerful Features
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Everything you need to manage customers, track sales, and grow your business.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl p-6 border border-slate-200 hover:shadow-xl transition-shadow duration-300"
              >
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center text-white mb-4`}>
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">{feature.category}</h3>
                <ul className="space-y-2">
                  {feature.items.map((item, i) => (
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
      <section id="packages" className="py-20 bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">
              CRM Packages & Pricing
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Choose the right CRM solution for your business size and needs.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {packages.map((pkg, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`relative bg-white rounded-2xl border-2 p-8 hover:shadow-xl transition-all duration-300 ${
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

                <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${pkg.color} flex items-center justify-center text-white mb-6`}>
                  {pkg.icon}
                </div>

                <h3 className="text-2xl font-bold text-slate-900 mb-2">{pkg.name}</h3>
                <div className="mb-4">
                  <div className="text-3xl font-bold text-primary-600">{pkg.price}</div>
                  <div className="text-sm text-slate-500">{pkg.setup}</div>
                  <div className="text-lg font-semibold text-slate-700 mt-2">{pkg.monthly}</div>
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

      {/* Use Cases Section */}
      <section className="py-20 bg-slate-50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">
              Industry Solutions
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              We customize CRM systems for different industries and business models.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {useCases.map((useCase, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl p-8 border border-slate-200 hover:shadow-lg transition-shadow duration-300"
              >
                <div className="text-5xl mb-4">{useCase.icon}</div>
                <h3 className="text-2xl font-bold text-slate-900 mb-2">{useCase.industry}</h3>
                <p className="text-slate-600 mb-4">{useCase.description}</p>
                <div className="flex flex-wrap gap-2">
                  {useCase.features.map((feature, i) => (
                    <span key={i} className="text-xs bg-primary-50 text-primary-700 px-3 py-1 rounded-full">
                      {feature}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary-600 to-purple-600 text-white">
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-4">
              Ready to Transform Your Business?
            </h2>
            <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
              Schedule a free consultation to discuss your CRM needs and get a custom quote.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" className="btn-primary bg-white text-primary-600 hover:bg-slate-100">
                Schedule Consultation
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
                Custom CRM solutions that help businesses manage customers and grow sales.
              </p>
            </div>
            
            <div>
              <h4 className="text-white font-semibold mb-4">Services</h4>
              <ul className="space-y-2">
                <li><Link href="/web-dev" className="hover:text-primary-400 transition-colors">Web Development</Link></li>
                <li><Link href="/crm" className="hover:text-primary-400 transition-colors">CRM Solutions</Link></li>
                <li><Link href="/ecommerce" className="hover:text-primary-400 transition-colors">E-commerce</Link></li>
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
