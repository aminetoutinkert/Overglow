'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Eye, Star } from 'lucide-react';
import Image from 'next/image';
import { Link } from '@/routing';

interface Project {
  id: number;
  title: string;
  description: string;
  category: string;
  image: string;
  tags: string[];
  results: string[];
  client: string;
  views?: string;
  rating?: number;
}

export default function Portfolio() {
  const t = useTranslations('portfolio');
  const [filteredProjects, setFilteredProjects] = useState<Project[]>([]);
  const [activeCategory, setActiveCategory] = useState('all');

  const projects: Project[] = [
    {
      id: 1,
      title: t('projects.ecommerce.title'),
      description: t('projects.ecommerce.description'),
      category: 'web-development',
      image: '/hero.png',
      tags: ['Next.js', 'Stripe', 'MongoDB'],
      results: [t('projects.ecommerce.result1'), t('projects.ecommerce.result2')],
      client: t('projects.ecommerce.client'),
      views: '2.4k',
      rating: 5
    },
    {
      id: 2,
      title: t('projects.tourism.title'),
      description: t('projects.tourism.description'),
      category: 'web-development',
      image: '/team.png',
      tags: ['React', 'Node.js', 'PostgreSQL'],
      results: [t('projects.tourism.result1'), t('projects.tourism.result2')],
      client: t('projects.tourism.client'),
      views: '1.8k',
      rating: 5
    },
    {
      id: 3,
      title: t('projects.restaurant.title'),
      description: t('projects.restaurant.description'),
      category: 'ecommerce',
      image: '/owner.png',
      tags: ['Next.js', 'Tailwind', 'Firebase'],
      results: [t('projects.restaurant.result1'), t('projects.restaurant.result2')],
      client: t('projects.restaurant.client'),
      views: '3.1k',
      rating: 4
    }
  ];

  const categories = [
    { id: 'all', label: t('categories.all') },
    { id: 'web-development', label: t('categories.webDev') },
    { id: 'ecommerce', label: t('categories.ecommerce') },
    { id: 'marketing', label: t('categories.marketing') }
  ];

  useEffect(() => {
    if (activeCategory === 'all') {
      setFilteredProjects(projects);
    } else {
      setFilteredProjects(projects.filter(project => project.category === activeCategory));
    }
  }, [activeCategory]);

  return (
    <section id="portfolio" className="py-24 bg-white dark:bg-zinc-950 overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <Badge className="mb-4 bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300 uppercase tracking-widest text-xs">
            {t('badge')}
          </Badge>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-zinc-900 dark:text-zinc-50 mb-4 tracking-tighter">
            {t('title')} <span className="bg-gradient-to-r from-indigo-600 to-violet-500 text-transparent bg-clip-text">{t('titleAccent')}</span>
          </h2>
          <p className="text-lg md:text-xl text-zinc-600 dark:text-zinc-400 max-w-3xl mx-auto tracking-normal">
            {t('subtitle')}
          </p>
        </motion.div>

        {/* Category Filters */}
        <Tabs defaultValue="all" className="max-w-4xl mx-auto mb-12">
          <TabsList className="grid grid-cols-2 md:grid-cols-4 gap-2 bg-zinc-100 dark:bg-zinc-900/50 p-2 rounded-xl">
            {categories.map((category) => (
              <TabsTrigger
                key={category.id}
                value={category.id}
                onClick={() => setActiveCategory(category.id)}
                className="data-[state=active]:bg-white dark:data-[state=active]:bg-zinc-800 data-[state=active]:text-indigo-600 dark:data-[state=active]:text-indigo-400 data-[state=active]:shadow-md transition-all py-2 px-4 rounded-lg"
              >
                {category.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <AnimatePresence mode="wait">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ delay: index * 0.1, type: 'spring', stiffness: 260, damping: 20 }}
                whileHover={{ y: -10 }}
                className="group relative overflow-hidden rounded-2xl bg-white dark:bg-zinc-900/50 shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                {/* Project Image with Overlay */}
                <div className="relative h-80 md:h-96 overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-zinc-950/40 to-transparent" />

                  {/* Project Stats Overlay */}
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <div className="flex justify-between items-center mb-2">
                      <div className="flex items-center space-x-2">
                        <Eye className="h-5 w-5 text-indigo-400" />
                        <span className="text-white font-medium">{project.views} views</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`h-4 w-4 ${
                              i < (project.rating || 0)
                                ? 'text-yellow-400 fill-yellow-400'
                                : 'text-gray-400'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                    <h3 className="text-xl font-bold text-white mb-1 tracking-tight">{project.title}</h3>
                    <p className="text-zinc-200 tracking-normal">{project.description}</p>
                  </div>

                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/90 to-violet-500/90 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                    <div className="space-y-3">
                      <Badge className="bg-white/20 text-white backdrop-blur-sm border-white/30">
                        {project.category.replace('-', ' ').toUpperCase()}
                      </Badge>
                      <h4 className="text-2xl font-bold text-white tracking-tight">{project.title}</h4>
                      <div className="flex flex-wrap gap-2">
                        {project.tags.map((tag, i) => (
                          <Badge
                            key={i}
                            variant="outline"
                            className="border-white text-white hover:bg-white/20"
                          >
                            {tag}
                          </Badge>
                        ))}
                      </div>
                      <div className="pt-4 border-t border-white/30 mt-4">
                        <p className="text-white font-medium mb-2">{t('keyResults')}</p>
                        <ul className="space-y-1">
                          {project.results.map((result, i) => (
                            <li key={i} className="flex items-center text-white">
                              <div className="w-1.5 h-1.5 bg-white rounded-full mr-2" />
                              {result}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Project Card Footer */}
                <div className="p-6 bg-white dark:bg-zinc-900/50">
                  <div className="flex justify-between items-start">
                    <div className="md:hidden">
                      <h3 className="text-xl font-bold mb-1 text-zinc-900 dark:text-zinc-50 tracking-tight">{project.title}</h3>
                      <p className="text-zinc-600 dark:text-zinc-400 text-sm tracking-normal">{project.description}</p>
                    </div>
                    <Badge className="bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300 border-indigo-200 dark:border-indigo-500/30">
                      {project.client}
                    </Badge>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h3 className="text-2xl md:text-3xl font-bold text-zinc-900 dark:text-zinc-50 mb-4 tracking-tight">
            {t('cta.title')}
          </h3>
          <p className="text-zinc-600 dark:text-zinc-400 mb-6 max-w-2xl mx-auto tracking-normal">
            {t('cta.subtitle')}
          </p>
          <Link href="/portfolio">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-r from-indigo-600 to-violet-500 text-white px-8 py-4 rounded-xl font-medium text-lg shadow-lg hover:shadow-xl transition-all duration-300"
            >
              {t('cta.button')}
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
