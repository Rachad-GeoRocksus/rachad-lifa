'use client';

import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { FileText, BarChart3, PieChart, Briefcase } from 'lucide-react';

interface ServiceCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  index: number;
}

function ServiceCard({ icon, title, description, index }: ServiceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      viewport={{ once: true, margin: '-100px' }}
      whileHover={{ y: -8, transition: { duration: 0.3 } }}
    >
      <Card className="h-full p-8 border border-slate-200 dark:border-slate-700 hover:shadow-xl transition-shadow bg-white dark:bg-slate-800">
        <div className="mb-6 text-5xl">
          {icon}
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

export function ServicesSection() {
  const services = [
    {
      icon: <FileText style={{ color: 'var(--slate-primary)', width: '2.5rem', height: '2.5rem' }} />,
      title: 'Complex Document Conversion',
      description: 'Expert PDF conversion and document formatting. I handle multi-format transformations with precision and consistency, ensuring no data loss.',
    },
    {
      icon: <BarChart3 style={{ color: 'var(--excel-green)', width: '2.5rem', height: '2.5rem' }} />,
      title: 'High-Volume Data Entry',
      description: 'Accurate Excel data cleaning and entry. Specializing in large-scale data preparation for analytics and business intelligence platforms.',
    },
    {
      icon: <PieChart style={{ color: 'var(--power-bi-yellow)', width: '2.5rem', height: '2.5rem' }} />,
      title: 'Business Intelligence & Analysis',
      description: 'Power BI dashboard creation, data visualization, and analytical reporting. Transform raw data into actionable business insights.',
    },
    {
      icon: <Briefcase style={{ color: 'var(--word-blue)', width: '2.5rem', height: '2.5rem' }} />,
      title: 'Executive Virtual Assistance',
      description: 'Administrative support, project coordination, and operational efficiency. I manage workflows so you can focus on strategy.',
    },
  ];

  return (
    <section id="services" className="py-16 sm:py-20 lg:py-24 bg-slate-50 dark:bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: '-100px' }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 dark:text-white mb-4">
            Services I Offer
          </h2>
          <p className="text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
            Four core competencies to streamline your data workflow
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <ServiceCard
              key={service.title}
              {...service}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
