'use client';

import { motion } from 'framer-motion';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card } from '@/components/ui/card';

export function PortfolioSection() {
  const portfolioItems = {
    formatting: [
      {
        title: 'Multi-Format Document Conversion',
        description: 'Converted 500+ pages of scanned PDFs to editable Word documents with 100% accuracy preservation',
      },
      {
        title: 'Complex Layout Restructuring',
        description: 'Reorganized financial reports with embedded charts, tables, and graphs maintaining all visual hierarchies',
      },
      {
        title: 'Legacy Document Digitization',
        description: 'Digitized and formatted 20+ years of archived business documents into consistent digital standards',
      },
    ],
    excel: [
      {
        title: 'Sales Data Consolidation',
        description: 'Cleaned and consolidated 50,000+ rows of sales data across multiple regional sources',
      },
      {
        title: 'Customer Database Deduplication',
        description: 'Identified and merged 10,000+ duplicate records, improving data accuracy by 98%',
      },
      {
        title: 'Financial Data Normalization',
        description: 'Standardized and validated quarterly financial data across 15+ departments',
      },
    ],
    powerbi: [
      {
        title: 'Executive Dashboard Creation',
        description: 'Built interactive Power BI dashboards tracking KPIs across sales, operations, and finance',
      },
      {
        title: 'Real-Time Analytics Platform',
        description: 'Developed automated reporting system connecting to multiple data sources',
      },
      {
        title: 'Performance Analytics Suite',
        description: 'Created comprehensive analytics suite for department heads with drill-down capabilities',
      },
    ],
  };

  const tabVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
  };

  return (
    <section id="portfolio" className="py-16 sm:py-20 lg:py-24 bg-slate-50 dark:bg-slate-950">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: '-100px' }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 dark:text-white mb-4">
            Portfolio Highlights
          </h2>
          <p className="text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
            Real-world projects demonstrating precision and expertise
          </p>
        </motion.div>

        <Tabs defaultValue="formatting" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-12 bg-slate-200 dark:bg-slate-800 p-1 rounded-lg">
            <TabsTrigger value="formatting" className="data-[state=active]:bg-white dark:data-[state=active]:bg-slate-700">
              Document Formatting
            </TabsTrigger>
            <TabsTrigger value="excel" className="data-[state=active]:bg-white dark:data-[state=active]:bg-slate-700">
              Excel Data
            </TabsTrigger>
            <TabsTrigger value="powerbi" className="data-[state=active]:bg-white dark:data-[state=active]:bg-slate-700">
              Power BI
            </TabsTrigger>
          </TabsList>

          {(Object.entries(portfolioItems) as [string, typeof portfolioItems.formatting][]).map(([key, items]) => (
            <TabsContent key={key} value={key}>
              <motion.div
                className="grid grid-cols-1 md:grid-cols-3 gap-6"
                variants={tabVariants}
                initial="hidden"
                animate="visible"
              >
                {items.map((item, index) => (
                  <motion.div
                    key={item.title}
                    variants={itemVariants}
                  >
                    <Card className="p-6 border border-slate-200 dark:border-slate-700 h-full bg-white dark:bg-slate-800 hover:shadow-lg transition-shadow">
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-3">
                        {item.title}
                      </h3>
                      <p className="text-slate-600 dark:text-slate-300">
                        {item.description}
                      </p>
                    </Card>
                  </motion.div>
                ))}
              </motion.div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
}
