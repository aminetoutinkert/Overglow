'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Link } from '@/routing';

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
};

export default function Hero() {
  const t = useTranslations('hero');

  return (
    <motion.section 
      variants={container}
      initial="hidden"
      animate="show"
      className="relative overflow-hidden py-20 md:py-32 bg-white dark:bg-zinc-950"
    >
      {/* Background gradient - subtle */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-50/50 via-white to-violet-50/50 dark:from-indigo-950/20 dark:via-zinc-950 dark:to-violet-950/20" />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Text Content */}
          <motion.div variants={item} className="space-y-8">
            <motion.div variants={item} className="space-y-4">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-zinc-900 dark:text-zinc-50 tracking-tighter">
                {t('title')} <span className="text-indigo-400">{t('titleAccent')}</span>
              </h1>
              <p className="text-lg md:text-xl text-zinc-600 dark:text-zinc-400 max-w-2xl tracking-normal">
                {t('subtitle')}
              </p>
            </motion.div>
            
            <motion.div variants={item} className="flex flex-col sm:flex-row gap-4">
              <Link href="/contact">
                <Button 
                  size="lg"
                  className="bg-indigo-500 hover:bg-indigo-600 text-white px-8 py-6 text-lg font-medium rounded-xl transition-all duration-300"
                >
                  {t('cta')} <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/services">
                <Button 
                  variant="outline" 
                  size="lg"
                  className="border-zinc-300 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900/50 text-zinc-900 dark:text-zinc-50 hover:bg-zinc-200 dark:hover:bg-zinc-800 px-8 py-6 text-lg font-medium rounded-xl backdrop-blur-sm"
                >
                  {t('ctaSecondary')}
                </Button>
              </Link>
            </motion.div>
          </motion.div>
          
          {/* Visual Content - Bento Grid */}
          <motion.div 
            variants={item}
            className="relative h-[400px] md:h-[500px] rounded-2xl overflow-hidden"
          >
            {/* Hero Image */}
            <div className="relative h-full w-full">
              <Image 
                src="/hero.png"
                alt="Agadir Digital Agency"
                fill
                className="object-cover rounded-2xl"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent rounded-2xl" />
            </div>

            {/* Bento grid overlay - Stats */}
            <div className="absolute inset-0 grid grid-cols-2 grid-rows-2 gap-3 p-4">
              {[
                { value: '+50', label: t('stats.projects') },
                { value: '+20', label: t('stats.clients') },
                { value: '+3', label: t('stats.years') },
                { value: '100%', label: t('stats.satisfaction') }
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5 + index * 0.1, type: 'spring', stiffness: 260, damping: 20 }}
                  whileHover={{ scale: 1.05 }}
                  className="bg-zinc-900/50 backdrop-blur-md rounded-2xl border border-white/10 p-4 flex items-center justify-center ring-1 ring-white/10 ring-inset"
                >
                  <div className="text-white text-center">
                    <div className="text-2xl md:text-3xl font-bold tracking-tight">{stat.value}</div>
                    <div className="text-xs md:text-sm text-zinc-400 mt-1 tracking-normal">{stat.label}</div>
                  </div>
                </motion.div>
              ))}
            </div>
            
            {/* Location overlay */}
            <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 text-zinc-300 text-center text-base md:text-lg font-medium backdrop-blur-sm bg-zinc-900/30 px-6 py-2 rounded-xl border border-white/10">
              {t('location')}
            </div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}
