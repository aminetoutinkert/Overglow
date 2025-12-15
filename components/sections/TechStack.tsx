'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { useState } from 'react';

interface Tech {
  name: string;
  icon: string;
  description: string;
}

export default function TechStack() {
  const t = useTranslations('techStack');
  const [activeCategory, setActiveCategory] = useState('frontend');

  const technologies: Record<string, Tech[]> = {
    frontend: [
      { name: 'Next.js 15', icon: '⚡', description: t('frontend.nextjs') },
      { name: 'React 19', icon: '⚛️', description: t('frontend.react') },
      { name: 'TypeScript', icon: '🟦', description: t('frontend.typescript') },
      { name: 'Tailwind CSS', icon: '🎨', description: t('frontend.tailwind') },
      { name: 'Framer Motion', icon: '✨', description: t('frontend.framer') }
    ],
    backend: [
      { name: 'Node.js 20', icon: '⬢', description: t('backend.nodejs') },
      { name: 'Express.js', icon: '🚀', description: t('backend.express') },
      { name: 'MongoDB', icon: '🍃', description: t('backend.mongodb') },
      { name: 'PostgreSQL', icon: '🐘', description: t('backend.postgresql') },
      { name: 'JWT', icon: '🔒', description: t('backend.jwt') }
    ],
    devops: [
      { name: 'Vercel', icon: '▲', description: t('devops.vercel') },
      { name: 'GitHub', icon: '🐙', description: t('devops.github') },
      { name: 'Docker', icon: '🐳', description: t('devops.docker') },
      { name: 'AWS', icon: '☁️', description: t('devops.aws') },
      { name: 'CI/CD', icon: '🔄', description: t('devops.cicd') }
    ]
  };

  const categories = ['frontend', 'backend', 'devops'];

  return (
    <section id="tech-stack" className="py-24 bg-white dark:bg-zinc-950">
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

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <motion.button
              key={category}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-3 rounded-xl font-medium transition-all uppercase tracking-widest text-xs font-semibold ${
                activeCategory === category
                  ? 'bg-indigo-500 text-white shadow-[0_0_20px_rgba(99,102,241,0.3)]'
                  : 'bg-zinc-100 dark:bg-zinc-900/50 text-zinc-700 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-800 border border-zinc-300 dark:border-white/10'
              }`}
            >
              {t(`categories.${category}`)}
            </motion.button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {technologies[activeCategory]?.map((tech, index) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ 
                delay: index * 0.1,
                type: 'spring',
                stiffness: 260,
                damping: 20
              }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="bg-white dark:bg-zinc-900/50 backdrop-blur-sm rounded-2xl p-6 border border-zinc-200 dark:border-white/10 ring-1 ring-zinc-200 dark:ring-white/10 ring-inset hover:ring-zinc-300 dark:hover:ring-white/20 transition-all shadow-sm"
            >
              <div className="flex items-center mb-4">
                <div className="text-4xl mr-4">{tech.icon}</div>
                <h3 className="text-xl font-bold text-zinc-900 dark:text-zinc-50 tracking-tight">{tech.name}</h3>
              </div>
              <p className="text-zinc-600 dark:text-zinc-400 tracking-normal mb-4">{tech.description}</p>
              <div className="flex flex-wrap gap-2">
                {['2025', 'Modern', 'Scalable'].map((tag) => (
                  <span 
                    key={tag} 
                    className="text-xs px-2 py-1 bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300 rounded-full border border-indigo-200 dark:border-indigo-500/30"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
