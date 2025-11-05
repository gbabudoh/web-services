'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { 
  Rocket, 
  Code, 
  Palette, 
  Server, 
  Mail, 
  Shield,
  ArrowRight,
  CheckCircle,
  Clock,
  DollarSign,
  Zap,
  Globe,
  Users,
  TrendingUp,
  Star,
  Award,
  Target,
  BarChart3,
  Layers,
  Database,
  Lock,
  Smartphone
} from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Navigation from '@/components/Navigation';
import ParticleBackground from '@/components/ParticleBackground';
import FeatureCard from '@/components/FeatureCard';
import AnimatedCounter from '@/components/AnimatedCounter';

export default function HomePage() {
  const router = useRouter();
  const { scrollYProgress } = useScroll();
  
  const heroY = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);

  const scrollToPricing = () => {
    const pricingSection = document.getElementById('pricing');
    if (pricingSection) {
      pricingSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const stats = [
    { value: 500, suffix: '+', label: 'Websites Delivered' },
    { value: 99, suffix: '%', label: 'Uptime Guarantee' },
    { value: 24, suffix: '/7', label: 'Support Available' },
    { value: 150, suffix: '+', label: 'Happy Clients' }
  ];

  const services = [
    {
      icon: <Globe className="w-8 h-8" />,
      title: 'Custom Web Development',
      description: 'Bespoke websites built with cutting-edge technology, tailored to your business needs and brand identity.',
      features: ['Next.js & React', 'Mobile-first design', 'SEO optimized', 'Lightning fast'],
      gradient: 'from-blue-500 to-cyan-500'
    },
    {
      icon: <Database className="w-8 h-8" />,
      title: 'CRM Solutions',
      description: 'Streamline your business operations with custom CRM systems that grow with your company.',
      features: ['Client management', 'Sales pipeline', 'Automated workflows', 'Analytics dashboard'],
      gradient: 'from-purple-500 to-pink-500'
    },
    {
      icon: <Smartphone className="w-8 h-8" />,
      title: 'Mobile Applications',
      description: 'Native and cross-platform mobile apps that deliver exceptional user experiences.',
      features: ['iOS & Android', 'Cross-platform', 'Push notifications', 'Offline support'],
      gradient: 'from-green-500 to-emerald-500'
    },
    {
      icon: <BarChart3 className="w-8 h-8" />,
      title: 'Analytics & Insights',
      description: 'Data-driven solutions to help you understand your customers and optimize performance.',
      features: ['Real-time analytics', 'Custom dashboards', 'Performance metrics', 'Growth insights'],
      gradient: 'from-orange-500 to-red-500'
    }
  ];

  const workflowSteps = [
    {
      icon: <Target className="w-10 h-10" />,
      title: 'Discovery & Strategy',
      description: 'We dive deep into your business goals, target audience, and competitive landscape to create a winning strategy.',
      color: 'from-blue-500 to-blue-600',
      features: ['Business analysis', 'Market research', 'User personas', 'Technical requirements']
    },
    {
      icon: <Palette className="w-10 h-10" />,
      title: 'Design & Prototyping',
      description: 'Our design team creates stunning, user-centric interfaces that reflect your brand and engage your audience.',
      color: 'from-purple-500 to-purple-600',
      features: ['UI/UX design', 'Brand integration', 'Interactive prototypes', 'User testing']
    },
    {
      icon: <Code className="w-10 h-10" />,
      title: 'Development & Testing',
      description: 'Clean, scalable code built with modern frameworks and rigorous testing to ensure quality.',
      color: 'from-green-500 to-green-600',
      features: ['Modern tech stack', 'Quality assurance', 'Performance optimization', 'Security testing']
    },
    {
      icon: <Rocket className="w-10 h-10" />,
      title: 'Launch & Support',
      description: 'Seamless deployment with ongoing support, monitoring, and optimization to ensure continued success.',
      color: 'from-orange-500 to-orange-600',
      features: ['Cloud deployment', '24/7 monitoring', 'Regular updates', 'Technical support']
    }
  ];

  const pricing = [
    {
      name: 'Starter',
      price: '£300',
      description: 'Perfect for small businesses getting started',
      features: [
        '5-page responsive website',
        'Modern design & branding',
        'Contact forms & integrations',
        'Basic SEO optimization',
        'Domain & email setup',
        'Custom Admin Panel / CMS',
        '3 months support included'
      ],
      popular: false
    },
    {
      name: 'Professional',
      price: '£35',
      description: 'Monthly service for growing businesses',
      features: [
        'Premium hosting included',
        'SSL certificate & security',
        'Daily automated backups',
        'Performance monitoring',
        '99.9% uptime guarantee',
        'Priority technical support',
        'Monthly performance reports'
      ],
      popular: true
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      description: 'Tailored solutions for larger organizations',
      features: [
        'Custom CRM development',
        'Advanced integrations',
        'Multi-user management',
        'Advanced analytics',
        'Custom workflows',
        'Dedicated account manager',
        'SLA agreements'
      ],
      popular: false
    }
  ];

  return (
    <div className="min-h-screen overflow-x-hidden">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <ParticleBackground />
        
        {/* Background Gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-primary-900 to-accent-900" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
        
        <motion.div 
          style={{ y: heroY, opacity: heroOpacity }}
          className="relative z-10 container-custom text-center text-white section-padding"
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="inline-flex items-center px-6 py-3 rounded-full bg-white/10 backdrop-blur-md border border-white/20 mb-8"
            >
              <Award className="w-5 h-5 mr-2 text-yellow-400" />
              <span className="text-sm font-medium">Award-winning web solutions</span>
            </motion.div>

            <h1 className="text-6xl lg:text-7xl font-bold mb-8 leading-tight">
              <span className="block">Enterprise-Grade</span>
              <span className="gradient-text">Web Solutions</span>
            </h1>
            
            <p className="text-xl lg:text-2xl mb-12 text-slate-300 max-w-3xl mx-auto leading-relaxed">
              Transform your business with cutting-edge web applications, custom CRM systems, 
              and scalable digital solutions that drive growth and efficiency.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={scrollToPricing}
                className="btn-primary text-lg px-10 py-4"
              >
                Start Your Project
                <ArrowRight className="ml-3 w-5 h-5" />
              </motion.button>
              
              <Link href="/login" className="btn-secondary text-lg px-10 py-4">
                Client Portal
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 max-w-4xl mx-auto">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 + (index * 0.1) }}
                  className="text-center"
                >
                  <div className="text-3xl lg:text-4xl font-bold text-white mb-2">
                    <AnimatedCounter 
                      value={stat.value} 
                      suffix={stat.suffix}
                      className="gradient-text"
                    />
                  </div>
                  <p className="text-slate-300 text-sm lg:text-base">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center"
          >
            <motion.div
              animate={{ y: [0, 16, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-1 h-3 bg-white/60 rounded-full mt-2"
            />
          </motion.div>
        </motion.div>
      </section>

      {/* Services Section */}
      <section id="services" className="section-padding bg-gradient-to-b from-white to-slate-50">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-5xl font-bold mb-6">
              <span className="gradient-text">Our Services</span>
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Comprehensive digital solutions designed to accelerate your business growth 
              and enhance operational efficiency.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <FeatureCard
                key={index}
                icon={service.icon}
                title={service.title}
                description={service.description}
                features={service.features}
                gradient={service.gradient}
                delay={index * 0.1}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="section-padding bg-gradient-to-br from-slate-900 to-primary-900 text-white relative overflow-hidden">
        <div 
          className="absolute inset-0 opacity-20" 
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
          }}
        />
        
        <div className="container-custom relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-5xl font-bold mb-6">Our Process</h2>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto">
              A proven methodology that ensures exceptional results and seamless project delivery.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {workflowSteps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="relative"
              >
                <div className="flex items-start gap-6">
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className={`flex-shrink-0 w-20 h-20 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center shadow-lg`}
                  >
                    {step.icon}
                  </motion.div>
                  
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold mb-3">{step.title}</h3>
                    <p className="text-slate-300 mb-4 leading-relaxed">{step.description}</p>
                    
                    <ul className="space-y-2">
                      {step.features.map((feature, i) => (
                        <li key={i} className="flex items-center text-sm text-slate-400">
                          <CheckCircle className="w-4 h-4 text-green-400 mr-3 flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Step Number */}
                <div className="absolute -top-4 -left-4 w-8 h-8 bg-gradient-to-br from-accent-500 to-accent-600 rounded-full flex items-center justify-center text-sm font-bold">
                  {index + 1}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="section-padding bg-gradient-to-b from-slate-50 to-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-5xl font-bold mb-6">
              <span className="gradient-text">Transparent Pricing</span>
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Choose the perfect plan for your business needs. No hidden fees, no surprises.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {pricing.map((plan, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`relative ${
                  plan.popular ? 'card-featured' : 'card-enterprise'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <div className="bg-gradient-to-r from-primary-500 to-accent-500 text-white px-6 py-2 rounded-full text-sm font-semibold">
                      Most Popular
                    </div>
                  </div>
                )}

                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                  <div className="text-5xl font-bold gradient-text mb-2">
                    {plan.price}
                  </div>
                  <p className="text-slate-600">{plan.description}</p>
                </div>

                <ul className="space-y-4">
                  {plan.features.map((feature, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: (index * 0.1) + (i * 0.05) }}
                      className="flex items-start gap-3"
                    >
                      <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-slate-700">{feature}</span>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-br from-primary-600 via-primary-700 to-accent-600 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-black/20" />
        <ParticleBackground />
        
        <div className="container-custom relative text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl font-bold mb-6">
              Ready to Transform Your Business?
            </h2>
            <p className="text-xl mb-12 text-primary-100 max-w-3xl mx-auto">
              Join hundreds of successful businesses who have accelerated their growth 
              with our cutting-edge web solutions.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => router.push('/login')}
                className="btn-primary bg-white text-primary-600 hover:bg-slate-100 text-lg px-10 py-4"
              >
                Start Your Project Today
                <ArrowRight className="ml-3 w-5 h-5" />
              </motion.button>
              
              <Link href="/contact">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="btn-secondary text-lg px-10 py-4"
                >
                  Schedule Consultation
                </motion.button>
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
                Empowering businesses with cutting-edge web solutions and digital transformation services.
              </p>
              <div className="flex space-x-4">
                {/* Social links would go here */}
              </div>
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
                <li><Link href="/#services" className="hover:text-primary-400 transition-colors">About Us</Link></li>
                <li><Link href="/contact" className="hover:text-primary-400 transition-colors">Contact</Link></li>
                <li><Link href="/portfolio" className="hover:text-primary-400 transition-colors">Portfolio</Link></li>
                <li><Link href="/#pricing" className="hover:text-primary-400 transition-colors">Pricing</Link></li>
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