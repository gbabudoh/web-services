'use client';

import { motion } from 'framer-motion';
import { 
  ShoppingCart, 
  CreditCard, 
  Package,
  TrendingUp,
  Smartphone,
  Lock,
  Zap,
  CheckCircle,
  ArrowRight,
  BarChart3,
  Users,
  Globe,
  Truck,
  Star,
  Settings,
  DollarSign,
  Search,
  Tag,
  ShoppingBag,
  Percent
} from 'lucide-react';
import Link from 'next/link';
import Navigation from '@/components/Navigation';

export default function EcommercePage() {
  const benefits = [
    {
      icon: <ShoppingCart className="w-6 h-6" />,
      title: 'Easy Product Management',
      description: 'Add, edit, and organize products effortlessly'
    },
    {
      icon: <CreditCard className="w-6 h-6" />,
      title: 'Secure Payments',
      description: 'Accept all major payment methods safely'
    },
    {
      icon: <Smartphone className="w-6 h-6" />,
      title: 'Mobile Optimized',
      description: 'Perfect shopping experience on any device'
    },
    {
      icon: <BarChart3 className="w-6 h-6" />,
      title: 'Sales Analytics',
      description: 'Track performance and customer behavior'
    },
    {
      icon: <Truck className="w-6 h-6" />,
      title: 'Shipping Integration',
      description: 'Automated shipping and tracking'
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: 'Customer Accounts',
      description: 'Build loyalty with user profiles'
    }
  ];

  const features = [
    {
      title: 'Product Catalog',
      icon: <Package className="w-6 h-6" />,
      items: [
        'Unlimited products',
        'Product variations (size, color)',
        'Image galleries',
        'Inventory tracking',
        'Product categories',
        'Bulk import/export'
      ]
    },
    {
      title: 'Shopping Experience',
      icon: <ShoppingBag className="w-6 h-6" />,
      items: [
        'Advanced search & filters',
        'Product recommendations',
        'Wishlist functionality',
        'Quick view',
        'Product reviews & ratings',
        'Related products'
      ]
    },
    {
      title: 'Checkout & Payments',
      icon: <CreditCard className="w-6 h-6" />,
      items: [
        'Guest checkout',
        'Multiple payment gateways',
        'Stripe, PayPal integration',
        'Discount codes',
        'Tax calculation',
        'Abandoned cart recovery'
      ]
    },
    {
      title: 'Order Management',
      icon: <Truck className="w-6 h-6" />,
      items: [
        'Order tracking',
        'Email notifications',
        'Shipping labels',
        'Returns management',
        'Order history',
        'Invoice generation'
      ]
    },
    {
      title: 'Marketing Tools',
      icon: <TrendingUp className="w-6 h-6" />,
      items: [
        'Email campaigns',
        'Discount promotions',
        'Loyalty programs',
        'SEO optimization',
        'Social media integration',
        'Google Analytics'
      ]
    },
    {
      title: 'Admin Dashboard',
      icon: <Settings className="w-6 h-6" />,
      items: [
        'Sales reports',
        'Customer insights',
        'Inventory alerts',
        'Multi-user access',
        'Export data',
        'Mobile admin app'
      ]
    }
  ];

  const packages = [
    {
      name: 'Starter Store',
      price: '£1,500',
      monthly: '£75/month',
      icon: <ShoppingBag className="w-8 h-8" />,
      description: 'Perfect for small product catalogs',
      features: [
        'Up to 100 products',
        'Basic payment gateway',
        'Mobile responsive design',
        'Product categories',
        'Order management',
        'Email notifications',
        'SSL certificate',
        '3 months support'
      ],
      color: 'from-blue-500 to-blue-600'
    },
    {
      name: 'Professional Store',
      price: '£3,000',
      monthly: '£150/month',
      icon: <ShoppingCart className="w-8 h-8" />,
      description: 'Full-featured online store',
      features: [
        'Unlimited products',
        'Multiple payment options',
        'Advanced search & filters',
        'Customer accounts',
        'Discount codes & promotions',
        'Inventory management',
        'Analytics dashboard',
        'Email marketing',
        '6 months support'
      ],
      color: 'from-purple-500 to-purple-600',
      popular: true
    },
    {
      name: 'Enterprise Store',
      price: 'Custom',
      monthly: 'Custom pricing',
      icon: <Globe className="w-8 h-8" />,
      description: 'Advanced multi-vendor marketplace',
      features: [
        'Multi-vendor support',
        'Custom integrations',
        'Advanced analytics',
        'Multi-currency',
        'Multi-language',
        'API access',
        'Dedicated server',
        'Priority support',
        '12 months support'
      ],
      color: 'from-orange-500 to-orange-600'
    }
  ];

  const integrations = [
    { name: 'Stripe', icon: <CreditCard className="w-5 h-5" />, color: 'bg-purple-500' },
    { name: 'PayPal', icon: <DollarSign className="w-5 h-5" />, color: 'bg-blue-500' },
    { name: 'Mailchimp', icon: <TrendingUp className="w-5 h-5" />, color: 'bg-yellow-500' },
    { name: 'Google Analytics', icon: <BarChart3 className="w-5 h-5" />, color: 'bg-orange-500' },
    { name: 'Facebook Pixel', icon: <Users className="w-5 h-5" />, color: 'bg-blue-600' },
    { name: 'Shipping APIs', icon: <Truck className="w-5 h-5" />, color: 'bg-green-500' }
  ];

  const successStories = [
    {
      business: 'Fashion Boutique',
      icon: '👗',
      result: '250% increase in online sales',
      description: 'Launched online store and reached customers nationwide',
      metrics: ['500+ orders/month', '£50K revenue', '4.8★ rating']
    },
    {
      business: 'Electronics Store',
      icon: '📱',
      result: '3x more customers in 6 months',
      description: 'Expanded from local shop to national e-commerce',
      metrics: ['1,200+ products', '£120K revenue', '98% satisfaction']
    },
    {
      business: 'Handmade Crafts',
      icon: '🎨',
      result: 'From hobby to full-time business',
      description: 'Built sustainable online business with global reach',
      metrics: ['35 countries', '£30K revenue', '5★ reviews']
    }
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-orange-50 via-red-50 to-pink-50">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-orange-100 text-orange-700 text-sm font-medium mb-6">
                <ShoppingCart className="w-4 h-4 mr-2" />
                E-commerce Solutions
              </div>
              
              <h1 className="text-5xl lg:text-6xl font-bold mb-6 text-slate-900">
                Launch Your Online Store & <span className="gradient-text">Start Selling Today</span>
              </h1>
              
              <p className="text-xl text-slate-600 mb-8 leading-relaxed">
                Build a powerful e-commerce website that converts visitors into customers. 
                Accept payments, manage inventory, and grow your business online.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
                <Link href="#packages" className="btn-primary">
                  View Store Packages
                </Link>
                <Link href="#features" className="btn-secondary">
                  See Features
                </Link>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-3 gap-6 max-w-2xl mx-auto pt-8 border-t border-slate-200">
                <div>
                  <div className="text-3xl font-bold text-orange-600">100+</div>
                  <div className="text-sm text-slate-600">Stores Launched</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-orange-600">£2M+</div>
                  <div className="text-sm text-slate-600">Sales Generated</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-orange-600">99.9%</div>
                  <div className="text-sm text-slate-600">Uptime</div>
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
              Why Choose Our E-commerce Platform
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Everything you need to run a successful online store, all in one place.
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
                className="bg-gradient-to-br from-orange-50 to-red-50 p-6 rounded-xl hover:shadow-lg transition-shadow duration-300"
              >
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center text-orange-600 mb-4">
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
              Complete E-commerce Features
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              All the tools you need to sell products online and manage your store efficiently.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-xl p-6 border border-slate-200 hover:shadow-lg transition-shadow duration-300"
              >
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center text-orange-600 mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-4">{feature.title}</h3>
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
              E-commerce Store Packages
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Choose the perfect package for your online store. All packages include hosting and SSL.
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
                  pkg.popular ? 'border-orange-500 shadow-lg scale-105' : 'border-slate-200'
                }`}
              >
                {pkg.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-orange-500 text-white px-4 py-1 rounded-full text-sm font-semibold">
                      Best Value
                    </span>
                  </div>
                )}

                <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${pkg.color} flex items-center justify-center text-white mb-6`}>
                  {pkg.icon}
                </div>

                <h3 className="text-2xl font-bold text-slate-900 mb-2">{pkg.name}</h3>
                <div className="mb-4">
                  <div className="text-3xl font-bold text-orange-600">{pkg.price}</div>
                  <div className="text-sm text-slate-500">Setup fee</div>
                  <div className="text-lg font-semibold text-slate-700 mt-2">{pkg.monthly}</div>
                  <div className="text-sm text-slate-500">Hosting & maintenance</div>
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
                    ? 'bg-orange-600 text-white hover:bg-orange-700' 
                    : 'bg-slate-100 text-slate-900 hover:bg-slate-200'
                }`}>
                  Get Started
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Integrations */}
      <section className="py-16 bg-slate-50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">
              Seamless Integrations
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Connect with the tools you already use to power your business.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-4 max-w-3xl mx-auto">
            {integrations.map((integration, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className={`${integration.color} text-white px-6 py-3 rounded-lg flex items-center space-x-2 shadow-md hover:shadow-lg transition-shadow`}
              >
                {integration.icon}
                <span className="font-semibold">{integration.name}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">
              Success Stories
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Real businesses achieving real results with our e-commerce platform.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {successStories.map((story, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-gradient-to-br from-orange-50 to-red-50 rounded-2xl p-8 border border-orange-200"
              >
                <div className="text-5xl mb-4">{story.icon}</div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">{story.business}</h3>
                <div className="text-2xl font-bold text-orange-600 mb-3">{story.result}</div>
                <p className="text-slate-600 mb-4">{story.description}</p>
                <div className="flex flex-wrap gap-2">
                  {story.metrics.map((metric, i) => (
                    <span key={i} className="text-xs bg-white px-3 py-1 rounded-full text-slate-700 border border-orange-200">
                      {metric}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-orange-600 to-red-600 text-white">
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-4">
              Ready to Launch Your Online Store?
            </h2>
            <p className="text-xl text-orange-100 mb-8 max-w-2xl mx-auto">
              Start selling online today. Get a free consultation and custom quote for your e-commerce store.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" className="btn-primary bg-white text-orange-600 hover:bg-slate-100">
                Get Free Consultation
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
                Professional e-commerce solutions that help businesses sell online and grow revenue.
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
