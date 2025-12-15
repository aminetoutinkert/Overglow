'use client';

import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Star, Clock, TrendingUp } from 'lucide-react';
import { Service } from '@/lib/services';
import { useTranslations } from 'next-intl';

interface ServiceCardProps {
  service: Service;
  onClick: () => void;
}

export function ServiceCard({ service, onClick }: ServiceCardProps) {
  const t = useTranslations('servicesPage');

  const getCategoryIcon = () => {
    switch (service.category) {
      case 'web-development':
        return '💻';
      case 'digital-marketing':
        return '📱';
      case 'project-management':
        return '📋';
      case 'data-analytics':
        return '📊';
      case 'ai-solutions':
        return '🤖';
      default:
        return '🛠️';
    }
  };

  const getCategoryGradient = () => {
    switch (service.category) {
      case 'web-development':
        return 'bg-gradient-to-r from-blue-500 to-cyan-500';
      case 'digital-marketing':
        return 'bg-gradient-to-r from-purple-500 to-pink-500';
      case 'project-management':
        return 'bg-gradient-to-r from-emerald-500 to-teal-500';
      case 'data-analytics':
        return 'bg-gradient-to-r from-orange-500 to-red-500';
      case 'ai-solutions':
        return 'bg-gradient-to-r from-violet-500 to-purple-600';
      default:
        return 'bg-gradient-to-r from-zinc-500 to-zinc-600';
    }
  };

  return (
    <motion.div
      whileHover={{ y: -5 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 300 }}
    >
      <Card
        className="h-full bg-white dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 hover:border-indigo-300 dark:hover:border-indigo-600 transition-all duration-300 cursor-pointer overflow-hidden focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:outline-none"
        onClick={onClick}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onClick();
          }
        }}
      >
        <div className="relative">
          {/* Category badge */}
          <div className={`absolute top-4 right-4 px-3 py-1 rounded-full text-sm font-medium ${getCategoryGradient()} text-white`}>
            {getCategoryIcon()} {t(service.category)}
          </div>

          {/* Service icon placeholder */}
          <div className="h-48 bg-gradient-to-br from-indigo-50 to-violet-50 dark:from-zinc-800 dark:to-zinc-900/50 flex items-center justify-center">
            <div className="text-6xl">
              {service.category === 'web-development' && '🌐'}
              {service.category === 'digital-marketing' && '📈'}
              {service.category === 'project-management' && '📋'}
              {service.category === 'data-analytics' && '📊'}
              {service.category === 'ai-solutions' && '🤖'}
            </div>
          </div>

          <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/5 to-transparent" />
        </div>

        <CardContent className="p-6">
          <div className="space-y-4">
            <div className="space-y-2">
              <h3 className="text-xl font-bold text-zinc-900 dark:text-zinc-50">
                {service.name}
              </h3>
              <p className="text-zinc-600 dark:text-zinc-400">
                {service.shortDescription}
              </p>
            </div>

            {/* Key features preview */}
            <div className="grid grid-cols-2 gap-3">
              {service.features.slice(0, 2).map((feature, index) => (
                <div key={index} className="flex items-start gap-2">
                  <div className="mt-1 text-indigo-500">{feature.icon}</div>
                  <span className="text-sm text-zinc-700 dark:text-zinc-300">
                    {feature.title}
                  </span>
                </div>
              ))}
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-4 pt-4 border-t border-zinc-200 dark:border-zinc-800">
              <div className="flex items-center gap-1 text-sm text-zinc-500 dark:text-zinc-400">
                <Star className="h-4 w-4 text-yellow-400 fill-yellow-400" />
                <span>4.9/5</span>
              </div>
              <div className="flex items-center gap-1 text-sm text-zinc-500 dark:text-zinc-400">
                <Clock className="h-4 w-4 text-indigo-500" />
                <span>
                  {service.deliveryTimeline.minWeeks}-{service.deliveryTimeline.maxWeeks} {t('weeks')}
                </span>
              </div>
              <div className="flex items-center gap-1 text-sm text-zinc-500 dark:text-zinc-400">
                <TrendingUp className="h-4 w-4 text-emerald-500" />
                <span>
                  {service.caseStudies.length} {t('projects')}
                </span>
              </div>
            </div>

            {/* CTA */}
            <Button
              variant="outline"
              className="w-full mt-2 border-indigo-500 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-950/20 transition-colors"
              onClick={(e) => {
                e.stopPropagation();
                onClick();
              }}
            >
              {t('learnMore')} →
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
