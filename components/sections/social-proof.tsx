'use client';

import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { StarRating } from '@/components/ui/star-rating';

export function SocialProofSection() {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-white dark:bg-slate-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: '-100px' }}
        >
          <Card className="p-8 sm:p-12 border-0 shadow-lg bg-gradient-to-br from-slate-50 to-white dark:from-slate-800 dark:to-slate-900">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-slate-600 flex items-center justify-center text-white font-bold text-2xl">
                R
              </div>
              <div>
                <p className="text-lg font-semibold text-slate-900 dark:text-white">Ramzi</p>
                <p className="text-sm text-slate-600 dark:text-slate-400">Verified Upwork Client</p>
              </div>
            </div>

            <div className="mb-6">
              <StarRating rating={5} size={24} />
            </div>

            <blockquote className="text-lg sm:text-xl text-slate-700 dark:text-slate-200 leading-relaxed mb-6">
              "Working with Rachad was an excellent experience! Incredible attention to detail, unmatched professionalism, and the ability to manage complex data transformations with precision. Highly recommend for any data-intensive project."
            </blockquote>

            <p className="text-sm text-slate-600 dark:text-slate-400">
              ⭐ 5.0 Rating • 100% Accuracy • On-Time Delivery
            </p>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
