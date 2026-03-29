'use client';

import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';

interface CapacityItemProps {
  number: string;
  title: string;
  description: string;
  index: number;
}

function CapacityItem({ number, title, description, index }: CapacityItemProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      viewport={{ once: true, margin: '-100px' }}
    >
      <Card className="p-8 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 h-full">
        <div
          className="text-4xl font-bold mb-4"
          style={{ color: 'var(--slate-primary)' }}
        >
          {number}
        </div>
        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
          {title}
        </h3>
        <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
          {description}
        </p>
      </Card>
    </motion.div>
  );
}

export function OperationalCapacitySection() {
  const items = [
    {
      number: '11+',
      title: 'Years of Experience',
      description: 'Managing high-pressure data environments with precision, consistency, and reliability across mission-critical operations.',
    },
    {
      number: '100%',
      title: 'Accuracy Commitment',
      description: 'Proven track record of delivering error-free data transformations and real-time data acquisition with systemic efficiency.',
    },
    {
      number: '∞',
      title: 'Unit Manager Expertise',
      description: 'Former unit manager focused on operational excellence, process optimization, and scalable data management systems.',
    },
    {
      number: '24/7',
      title: 'Deadline Delivery',
      description: 'Ability to deliver high-fidelity results under extreme deadlines. Your timelines are my priority, always.',
    },
  ];

  return (
    <section id="capacity" className="py-16 sm:py-20 lg:py-24 bg-white dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: '-100px' }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 dark:text-white mb-4">
            Operational Capacity
          </h2>
          <p className="text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
            What you can expect when working with me
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {items.map((item, index) => (
            <CapacityItem
              key={item.title}
              {...item}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
