'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';
import { ArrowRight } from 'lucide-react';

interface FeatureCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  features?: string[];
  gradient?: string;
  delay?: number;
  onClick?: () => void;
}

export default function FeatureCard({
  icon,
  title,
  description,
  features,
  gradient = 'from-primary-500 to-accent-500',
  delay = 0,
  onClick
}: FeatureCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.6 }}
      whileHover={{ y: -8, scale: 1.02 }}
      className="group cursor-pointer"
      onClick={onClick}
    >
      <div className="card-enterprise h-full">
        {/* Icon */}
        <motion.div
          whileHover={{ scale: 1.1, rotate: 5 }}
          className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br ${gradient} text-white mb-6 shadow-lg`}
        >
          {icon}
        </motion.div>

        {/* Content */}
        <h3 className="text-xl font-bold text-slate-800 mb-3 group-hover:text-primary-600 transition-colors duration-300">
          {title}
        </h3>
        
        <p className="text-slate-600 mb-4 leading-relaxed">
          {description}
        </p>

        {/* Features List */}
        {features && (
          <ul className="space-y-2 mb-6">
            {features.map((feature, index) => (
              <motion.li
                key={index}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: delay + (index * 0.1) }}
                className="flex items-center text-sm text-slate-600"
              >
                <div className="w-1.5 h-1.5 bg-primary-400 rounded-full mr-3" />
                {feature}
              </motion.li>
            ))}
          </ul>
        )}

        {/* Hover Arrow */}
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          whileHover={{ opacity: 1, x: 0 }}
          className="flex items-center text-primary-600 font-medium"
        >
          <span className="mr-2">Learn more</span>
          <ArrowRight className="w-4 h-4" />
        </motion.div>

        {/* Decorative Elements */}
        <div className="absolute top-4 right-4 w-20 h-20 bg-gradient-to-br from-primary-100 to-accent-100 rounded-full opacity-20 group-hover:opacity-30 transition-opacity duration-300" />
        <div className="absolute bottom-4 left-4 w-12 h-12 bg-gradient-to-br from-accent-100 to-primary-100 rounded-full opacity-10 group-hover:opacity-20 transition-opacity duration-300" />
      </div>
    </motion.div>
  );
}