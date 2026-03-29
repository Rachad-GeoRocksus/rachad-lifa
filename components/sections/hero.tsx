'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export function HeroSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  };

  return (
    <section className="relative min-h-[calc(100vh-64px)] flex items-center justify-center bg-linear-to-br from-slate-50 to-blue-50 dark:from-slate-950 dark:to-slate-900 overflow-hidden">
      {/* Subtle background decoration */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 right-20 w-96 h-96 rounded-full" style={{ background: 'radial-gradient(circle, rgba(30, 58, 95, 0.1) 0%, transparent 70%)' }} />
        <div className="absolute bottom-20 left-20 w-96 h-96 rounded-full" style={{ background: 'radial-gradient(circle, rgba(242, 200, 17, 0.05) 0%, transparent 70%)' }} />
      </div>

      <motion.div
        className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={itemVariants} className="mb-6">
          <div className="inline-block px-4 py-2 bg-blue-100 dark:bg-blue-900/30 rounded-full">
            <p className="text-sm font-semibold text-slate-700 dark:text-blue-200">Precision Data Solutions</p>
          </div>
        </motion.div>

        <motion.h1
          variants={itemVariants}
          className="text-5xl sm:text-6xl md:text-7xl font-bold text-balance mb-6 text-slate-900 dark:text-white"
        >
          Flawless Data Formatting.{' '}
          <span style={{ color: 'var(--slate-primary)' }}>Zero Data Loss.</span>
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="text-xl sm:text-2xl text-slate-600 dark:text-slate-300 text-balance mb-8 max-w-2xl mx-auto leading-relaxed"
        >
          Stop dealing with messy layouts and inconsistent data. I specialize in complex document conversion, high-volume data entry, Power BI analysis, and executive virtual assistance.
        </motion.p>

        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <Button
            asChild
            size="lg"
            className="bg-slate-900 hover:bg-slate-800 text-white dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100"
          >
            <Link href="#services">View My Services</Link>
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="border-slate-300 text-slate-900 hover:bg-slate-100 dark:border-slate-600 dark:text-white dark:hover:bg-slate-800"
          >
            <Link href="#contact">Let's Discuss Your Data</Link>
          </Button>
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row items-center justify-center gap-8 text-sm text-slate-600 dark:text-slate-400"
        >
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-500" />
            <span>Verified Upwork Professional</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full" style={{ background: 'var(--power-bi-yellow)' }} />
            <span>5.0 Rating (100% Accuracy)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full" style={{ background: 'var(--word-blue)' }} />
            <span>11+ Years Experience</span>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
