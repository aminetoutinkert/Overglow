'use client';

import { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import { motion, AnimatePresence } from 'framer-motion';
import { usePathname, useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { ChevronLeft, Filter, Grid, List, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { ServiceCard } from './ServiceCard';
import { ClientLogos } from './ClientLogos';
import { QuoteForm } from './QuoteForm';
import { BookingCalendar } from './BookingCalendar';
import { servicesData, ServiceCategory, Service, searchServices } from '@/lib/services';
import { cn } from '@/lib/utils';

// Dynamic import for ServiceDetails to reduce initial bundle size
const ServiceDetails = dynamic(() => import('./ServiceDetails').then(mod => ({ default: mod.ServiceDetails })), {
  loading: () => (
    <div className="space-y-8 animate-pulse">
      <div className="h-32 bg-zinc-200 dark:bg-zinc-800 rounded-xl" />
      <div className="h-96 bg-zinc-200 dark:bg-zinc-800 rounded-xl" />
      <div className="h-64 bg-zinc-200 dark:bg-zinc-800 rounded-xl" />
    </div>
  ),
  ssr: false,
});

const CATEGORIES: { id: ServiceCategory; label: string }[] = [
  { id: 'web-development', label: 'Développement Web' },
  { id: 'digital-marketing', label: 'Marketing Digital' },
  { id: 'project-management', label: 'Gestion de Projets' },
  { id: 'data-analytics', label: 'Data Analytics' },
  { id: 'ai-solutions', label: 'Intelligence Artificielle' },
];

interface ServicesContentProps {
  initialCategory?: ServiceCategory;
  locale: string;
}

export function ServicesContent({ initialCategory = 'web-development', locale }: ServicesContentProps) {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>(initialCategory);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [filteredServices, setFilteredServices] = useState<Service[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const t = useTranslations('servicesPage');
  const pathname = usePathname();
  const router = useRouter();

  // Sync state with initialCategory prop
  useEffect(() => {
    if (initialCategory) {
      setActiveCategory(initialCategory);
    }
  }, [initialCategory]);

  // Filter services based on search query
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(true);
      const results = searchServices(searchQuery);
      setFilteredServices(results);
      setIsLoading(false);
    }, 300);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  // Handle category change
  const handleCategoryChange = (category: ServiceCategory) => {
    setActiveCategory(category);
    setSelectedService(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    // Update URL to reflect category (Deep Linking)
    // We use router.replace to avoid clogging history stack, change to push if back nav is desired
    window.history.pushState(null, '', `/${locale}/services/${category}`);
  };

  // Handle service selection
  const handleServiceSelect = (service: Service) => {
    setSelectedService(service);
    setTimeout(() => {
      const element = document.getElementById('service-details');
      element?.scrollIntoView({ behavior: 'smooth' });
    }, 300);
  };

  // Handle back to categories
  const handleBackToCategories = () => {
    setSelectedService(null);
  };

  // Get services to display
  const displayServices = searchQuery 
    ? filteredServices.filter(s => s.category === activeCategory)
    : [servicesData[activeCategory]];

  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950">
      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden py-24 md:py-32"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 to-violet-100 dark:from-zinc-900 dark:to-indigo-950/30" />

        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-center max-w-4xl mx-auto"
          >
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="inline-block bg-indigo-100 dark:bg-indigo-950/30 text-indigo-800 dark:text-indigo-300 px-4 py-1 rounded-full text-sm font-medium mb-6 uppercase tracking-widest"
            >
              {t('heroTag')}
            </motion.span>

            <h1 className="text-4xl md:text-6xl font-bold text-zinc-900 dark:text-zinc-50 mb-6 tracking-tighter">
              {t('heroTitle')}
            </h1>

            <p className="text-xl text-zinc-600 dark:text-zinc-400 mb-8">
              {t('heroDescription')}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Button
                size="lg"
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-6 text-lg font-medium"
              >
                {t('ctaPrimary')}
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-indigo-600 text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-950/20 px-8 py-6 text-lg font-medium"
              >
                {t('ctaSecondary')}
              </Button>
            </div>

            <div className="flex justify-center gap-8 text-center">
              {[
                { value: '50+', label: t('stat1') },
                { value: '95%', label: t('stat2') },
                { value: '4.9/5', label: t('stat3') },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  className="min-w-[120px]"
                >
                  <div className="text-3xl md:text-4xl font-bold text-indigo-600 dark:text-indigo-400 mb-1">
                    {stat.value}
                  </div>
                  <div className="text-zinc-600 dark:text-zinc-400 text-sm">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent dark:from-zinc-950" />
      </motion.section>

      {/* Services Content */}
      <div className="container mx-auto px-4 md:px-6 py-16">
        {/* Back button */}
        {selectedService && (
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="mb-8"
          >
            <Button
              variant="ghost"
              onClick={handleBackToCategories}
              className="text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-950/20"
            >
              <ChevronLeft className="w-4 h-4 mr-2" />
              {t('backToServices')}
            </Button>
          </motion.div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column: Filters */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-1"
          >
            <Card className="bg-white dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 sticky top-24">
              <CardContent className="p-6">
                {/* Search */}
                <div className="mb-6">
                  <div className="relative">
                    <Search className="absolute left-3 top-3 h-5 w-5 text-zinc-400" />
                    <Input
                      placeholder={t('searchPlaceholder')}
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10 border-zinc-300 dark:border-zinc-700"
                    />
                  </div>
                </div>

                {/* View Toggle */}
                <div className="flex gap-2 mb-6">
                  <Button
                    variant={viewMode === 'grid' ? 'default' : 'outline'}
                    size="icon"
                    onClick={() => setViewMode('grid')}
                    className={viewMode === 'grid' ? 'bg-indigo-600 hover:bg-indigo-700' : ''}
                  >
                    <Grid className="h-5 w-5" />
                  </Button>
                  <Button
                    variant={viewMode === 'list' ? 'default' : 'outline'}
                    size="icon"
                    onClick={() => setViewMode('list')}
                    className={viewMode === 'list' ? 'bg-indigo-600 hover:bg-indigo-700' : ''}
                  >
                    <List className="h-5 w-5" />
                  </Button>
                </div>

                {/* Categories */}
                <div className="mb-8">
                  <div className="flex items-center gap-2 mb-4">
                    <Filter className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
                    <h3 className="font-semibold text-zinc-900 dark:text-zinc-50">
                      {t('categoriesTitle')}
                    </h3>
                  </div>

                  <div className="space-y-2">
                    {CATEGORIES.map((category) => {
                      const isActive = activeCategory === category.id;

                      return (
                        <motion.button
                          key={category.id}
                          whileHover={{ x: 5 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => handleCategoryChange(category.id)}
                          className={cn(
                            'w-full text-left p-3 rounded-lg transition-all duration-200',
                            isActive
                              ? 'bg-indigo-600 text-white shadow-md'
                              : 'bg-white dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-700/50'
                          )}
                        >
                          <div className="flex items-center gap-3">
                            <div className={cn('w-2 h-2 rounded-full', isActive ? 'bg-white' : 'bg-indigo-500')} />
                            <span className="font-medium">{t(category.id)}</span>
                          </div>
                        </motion.button>
                      );
                    })}
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Right Column: Services or Detail */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-2"
          >
            {selectedService ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                id="service-details"
              >
                <ServiceDetails service={selectedService} />
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className={cn(
                  viewMode === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 gap-6' : 'space-y-6'
                )}
              >
                {isLoading ? (
                  <div className="col-span-full flex justify-center py-12">
                    <div className="text-center">
                      <div className="w-8 h-8 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin mx-auto mb-2" />
                      <p className="text-zinc-600 dark:text-zinc-400">{t('searching')}</p>
                    </div>
                  </div>
                ) : displayServices.length === 0 ? (
                  <div className="col-span-full text-center py-12">
                    <div className="text-4xl mb-4">🔍</div>
                    <h3 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50 mb-2">
                      {t('noResultsTitle')}
                    </h3>
                    <p className="text-zinc-600 dark:text-zinc-400 max-w-md mx-auto">
                      {t('noResultsDescription')}
                    </p>
                    <Button variant="outline" className="mt-4" onClick={() => setSearchQuery('')}>
                      {t('clearFilters')}
                    </Button>
                  </div>
                ) : (
                  <AnimatePresence mode="wait">
                    {displayServices.map((service) => (
                      <motion.div
                        key={service.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        layout
                      >
                        <ServiceCard service={service} onClick={() => handleServiceSelect(service)} />
                      </motion.div>
                    ))}
                  </AnimatePresence>
                )}
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>

      {/* Client Logos */}
      <ClientLogos />

      {/* CTA Section */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="py-24 bg-gradient-to-br from-indigo-600 to-violet-700 text-white overflow-hidden"
      >
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-8"
            >
              <div className="inline-block bg-indigo-700 px-4 py-1 rounded-full text-sm font-medium mb-4 uppercase tracking-widest">
                {t('ctaTag')}
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6 tracking-tight">
                {t('ctaTitle')}
              </h2>
              <p className="text-indigo-100 text-lg mb-8">
                {t('ctaDescription')}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <QuoteForm 
                trigger={
                  <Button
                    size="lg"
                    className="bg-white text-indigo-600 hover:bg-indigo-50 px-8 py-6 text-lg font-medium transition-all duration-300"
                  >
                    {t('ctaButtonPrimary')}
                  </Button>
                }
              />
              <BookingCalendar 
                trigger={
                  <Button
                    size="lg"
                    variant="outline"
                    className="bg-transparent border-white text-white hover:bg-white/10 px-8 py-6 text-lg font-medium"
                  >
                    {t('ctaButtonSecondary')}
                  </Button>
                }
              />
            </motion.div>
          </div>
        </div>
      </motion.section>
    </div>
  );
}
