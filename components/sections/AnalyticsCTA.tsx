'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { BarChart3, Users, Target, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function AnalyticsCTA() {
  const t = useTranslations('analyticsCTA');

  const stats = [
    { icon: <Users className="w-8 h-8" />, value: '150+', label: t('stats.clients') },
    { icon: <BarChart3 className="w-8 h-8" />, value: '300%', label: t('stats.roi') },
    { icon: <Target className="w-8 h-8" />, value: '95%', label: t('stats.success') },
    { icon: <Zap className="w-8 h-8" />, value: '48h', label: t('stats.response') }
  ];

  return (
    <section className="py-24 bg-indigo-600">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="bg-indigo-700/50 backdrop-blur-sm rounded-2xl p-6 border border-indigo-500/30 ring-1 ring-indigo-500/30 ring-inset"
              >
                <div className="text-indigo-300 mb-4">{stat.icon}</div>
                <div className="text-4xl font-bold mb-1 text-white tracking-tight">{stat.value}</div>
                <div className="text-indigo-100 tracking-normal">{stat.label}</div>
              </motion.div>
            ))}
          </div>

          {/* CTA Content */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white tracking-tighter">
              {t('title')} <span className="text-yellow-300">{t('titleAccent')}</span>
            </h2>
            <p className="text-indigo-100 text-lg md:text-xl max-w-xl tracking-normal">
              {t('subtitle')}
            </p>
            
            <div className="space-y-4">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button 
                  size="lg"
                  className="bg-yellow-400 text-indigo-900 px-8 py-6 rounded-xl font-bold text-lg hover:bg-yellow-300 transition-colors"
                >
                  {t('cta')}
                </Button>
              </motion.div>
              
              <div className="flex items-center space-x-3 text-indigo-100">
                <span className="w-2 h-2 bg-yellow-300 rounded-full" />
                <span className="text-sm tracking-normal">{t('guarantee')}</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
