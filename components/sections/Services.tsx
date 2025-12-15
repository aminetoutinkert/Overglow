'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  Code, 
  BarChart3, 
  Users, 
  Smartphone, 
  Zap, 
  Globe 
} from 'lucide-react';

interface Service {
  id: number;
  icon: React.ReactNode;
  gradient: string;
  translationKey: string;
}

export default function Services() {
  const t = useTranslations('services');

  const services: Service[] = [
    {
      id: 1,
      icon: <Code className="h-8 w-8" />,
      gradient: "from-blue-500 to-cyan-500",
      translationKey: 'webDev'
    },
    {
      id: 2,
      icon: <BarChart3 className="h-8 w-8" />,
      gradient: "from-purple-500 to-pink-500",
      translationKey: 'marketing'
    },
    {
      id: 3,
      icon: <Users className="h-8 w-8" />,
      gradient: "from-emerald-500 to-teal-500",
      translationKey: 'projectManagement'
    },
    {
      id: 4,
      icon: <Smartphone className="h-8 w-8" />,
      gradient: "from-orange-500 to-amber-500",
      translationKey: 'mobile'
    },
    {
      id: 5,
      icon: <Zap className="h-8 w-8" />,
      gradient: "from-rose-500 to-pink-500",
      translationKey: 'performance'
    },
    {
      id: 6,
      icon: <Globe className="h-8 w-8" />,
      gradient: "from-indigo-500 to-violet-500",
      translationKey: 'ecommerce'
    }
  ];

  return (
    <section id="services" className="py-24 bg-zinc-50 dark:bg-zinc-950">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-zinc-900 dark:text-zinc-50 mb-4 tracking-tighter">
            {t('title')} <span className="text-indigo-400">{t('titleAccent')}</span>
          </h2>
          <p className="text-lg md:text-xl text-zinc-600 dark:text-zinc-400 max-w-3xl mx-auto tracking-normal">
            {t('subtitle')}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ 
                delay: index * 0.1,
                type: 'spring',
                stiffness: 260,
                damping: 20
              }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="h-full"
            >
              <Card className="h-full border-0 bg-white dark:bg-zinc-900/50 backdrop-blur-sm overflow-hidden ring-1 ring-zinc-200 dark:ring-white/10 ring-inset hover:ring-zinc-300 dark:hover:ring-white/20 transition-all duration-300 rounded-2xl shadow-sm">
                <div className={`h-1 bg-gradient-to-r ${service.gradient}`} />
                <CardHeader className="pb-4 pt-6 px-6">
                  <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${service.gradient} flex items-center justify-center text-white mb-4 shadow-[0_0_20px_rgba(99,102,241,0.3)]`}>
                    {service.icon}
                  </div>
                  <CardTitle className="text-xl md:text-2xl font-bold text-zinc-900 dark:text-zinc-50 tracking-tight">
                    {t(`items.${service.translationKey}.title`)}
                  </CardTitle>
                </CardHeader>
                <CardContent className="px-6 pb-6">
                  <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed tracking-normal">
                    {t(`items.${service.translationKey}.description`)}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
