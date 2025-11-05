'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
  Menu, 
  X, 
  ChevronDown, 
  Zap, 
  Shield, 
  Rocket,
  Users,
  Phone,
  Mail
} from 'lucide-react';

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const { scrollY } = useScroll();
  
  const backgroundColor = useTransform(
    scrollY,
    [0, 100],
    ['rgba(255, 255, 255, 0)', 'rgba(255, 255, 255, 0.95)']
  );
  
  const backdropBlur = useTransform(
    scrollY,
    [0, 100],
    ['blur(0px)', 'blur(20px)']
  );

  useEffect(() => {
    setIsMounted(true);
    
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent hydration mismatch by not rendering scroll-dependent styles on server
  if (!isMounted) {
    return (
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md shadow-lg border-b border-white/20">
        <div className="container-custom">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-accent-500 rounded-xl flex items-center justify-center">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold gradient-text">
                SME Platform
              </span>
            </div>
            <div className="hidden lg:flex items-center space-x-4">
              <Link href="/login" className="btn-ghost">
                Client Login
              </Link>
              <Link href="#contact" className="btn-primary">
                Get Started
              </Link>
            </div>
            <button className="lg:hidden p-2 rounded-lg text-slate-500 hover:text-primary-600 hover:bg-primary-50 transition-colors duration-200">
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </nav>
    );
  }

  const navItems = [
    { 
      name: 'Services', 
      href: '/#services',
      icon: <Zap className="w-4 h-4" />,
      submenu: [
        { name: 'Web Development', href: '/web-dev' },
        { name: 'CRM Solutions', href: '/crm' },
        { name: 'E-commerce', href: '/ecommerce' },
        { name: 'Maintenance', href: '/maintenance' }
      ]
    },
    { 
      name: 'Pricing', 
      href: '/#pricing',
      icon: <Rocket className="w-4 h-4" />
    },
    { 
      name: 'Portfolio', 
      href: '/portfolio',
      icon: <Shield className="w-4 h-4" />
    },
    { 
      name: 'Contact', 
      href: '/contact',
      icon: <Phone className="w-4 h-4" />
    }
  ];

  return (
    <motion.nav
      style={isMounted ? { backgroundColor, backdropFilter: backdropBlur } : {}}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'shadow-lg border-b border-white/20' : ''
      }`}
    >
      <div className="container-custom">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center space-x-3 cursor-pointer"
            >
              <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-accent-500 rounded-xl flex items-center justify-center">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold gradient-text">
                SME Platform
              </span>
            </motion.div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {navItems.map((item, index) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="relative group"
              >
                <Link
                  href={item.href}
                  className="flex items-center space-x-2 px-4 py-2 rounded-lg text-slate-500 hover:text-primary-600 transition-colors duration-200 group-hover:bg-primary-50"
                >
                  {item.icon}
                  <span className="font-medium">{item.name}</span>
                  {item.submenu && <ChevronDown className="w-4 h-4" />}
                </Link>
                
                {item.submenu && (
                  <div className="absolute top-full left-0 mt-2 w-48 bg-white/95 backdrop-blur-md rounded-xl shadow-xl border border-white/20 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                    {item.submenu.map((subItem) => (
                      <Link
                        key={subItem.name}
                        href={subItem.href}
                        className="block px-4 py-3 text-slate-500 hover:text-primary-600 hover:bg-primary-50 first:rounded-t-xl last:rounded-b-xl transition-colors duration-200"
                      >
                        {subItem.name}
                      </Link>
                    ))}
                  </div>
                )}
              </motion.div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="hidden lg:flex items-center space-x-4">
            <Link href="/login" className="btn-ghost">
              Client Login
            </Link>
            <Link href="#contact" className="btn-primary">
              Get Started
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 rounded-lg text-slate-500 hover:text-primary-600 hover:bg-primary-50 transition-colors duration-200"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        <motion.div
          initial={false}
          animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }}
          className="lg:hidden overflow-hidden bg-white/95 backdrop-blur-md rounded-2xl mt-4 border border-white/20"
        >
          <div className="p-6 space-y-4">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="flex items-center space-x-3 px-4 py-3 rounded-lg text-slate-500 hover:text-primary-600 hover:bg-primary-50 transition-colors duration-200"
              >
                {item.icon}
                <span className="font-medium">{item.name}</span>
              </Link>
            ))}
            <div className="pt-4 border-t border-slate-200 space-y-3">
              <Link
                href="/login"
                onClick={() => setIsOpen(false)}
                className="block w-full text-center btn-ghost"
              >
                Client Login
              </Link>
              <Link
                href="#contact"
                onClick={() => setIsOpen(false)}
                className="block w-full text-center btn-primary"
              >
                Get Started
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.nav>
  );
}