'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useInView } from 'react-intersection-observer';
import { motion } from 'framer-motion';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Star, Clock, TrendingUp, DollarSign, Shield, MessageSquare, CheckCircle2 } from 'lucide-react';
import { Service, ServiceCaseStudy, ServicePricingTier } from '@/lib/services';
import { useTranslations } from 'next-intl';
import { QuoteForm } from './QuoteForm';
import { BookingCalendar } from './BookingCalendar';

interface ServiceDetailsProps {
  service: Service;
}

const CaseStudyCard = ({ 
  caseStudy, 
  serviceCategory 
}: { 
  caseStudy: ServiceCaseStudy; 
  serviceCategory: string;
}) => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
    rootMargin: '100px 0px',
  });

  const getCategoryIcon = () => {
    switch (serviceCategory) {
      case 'web-development': return '💻';
      case 'digital-marketing': return '📱';
      case 'project-management': return '📋';
      case 'data-analytics': return '📊';
      case 'ai-solutions': return '🤖';
      default: return '🛠️';
    }
  };

  return (
    <div ref={ref} className="mb-8 min-h-[400px]">
      {!inView ? (
        <div className="h-full min-h-[400px] w-full bg-zinc-100 dark:bg-zinc-800/50 rounded-xl animate-pulse border border-zinc-200 dark:border-zinc-800" />
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Card className="overflow-hidden border border-zinc-200 dark:border-zinc-800">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
              {/* Image section */}
              <div className="relative h-64 lg:h-auto bg-gradient-to-br from-indigo-50 to-violet-50 dark:from-zinc-800 dark:to-zinc-900/50 flex items-center justify-center overflow-hidden group">
                <Image
                  src={caseStudy.image || "/hero.png"}
                  alt={caseStudy.title}
                  fill
                  className="object-cover opacity-20 transition-all duration-500 group-hover:scale-105 group-hover:opacity-30"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                
                <div className="relative z-10 text-6xl opacity-80">
                  {serviceCategory === 'web-development' && '🌐'}
                  {serviceCategory === 'digital-marketing' && '📈'}
                  {serviceCategory === 'project-management' && '📋'}
                  {serviceCategory === 'data-analytics' && '📊'}
                  {serviceCategory === 'ai-solutions' && '🤖'}
                </div>
                <div className="absolute bottom-4 left-4 right-4 bg-gradient-to-t from-black/90 to-transparent p-4 rounded-b-lg z-20">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="text-yellow-400">⭐⭐⭐⭐⭐</div>
                    <span className="text-white text-sm">Client Satisfaction</span>
                  </div>
                  <h4 className="text-xl font-bold text-white">{caseStudy.title}</h4>
                  <p className="text-indigo-100">{caseStudy.client} • {caseStudy.location}</p>
                </div>
              </div>

              {/* Content section */}
              <div className="p-6">
                <div className="flex items-start gap-3 mb-4">
                  <div className="mt-1 text-indigo-500">{getCategoryIcon()}</div>
                  <div>
                    <h3 className="font-bold text-lg text-zinc-900 dark:text-zinc-50">
                      {caseStudy.client} - {caseStudy.title}
                    </h3>
                    <p className="text-zinc-600 dark:text-zinc-400">
                      {caseStudy.industry} • {caseStudy.location}
                    </p>
                  </div>
                </div>

                <div className="space-y-4 mb-6">
                  <div>
                    <h4 className="font-semibold text-zinc-900 dark:text-zinc-50 mb-2">The Challenge</h4>
                    <p className="text-zinc-600 dark:text-zinc-400">{caseStudy.challenge}</p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-zinc-900 dark:text-zinc-50 mb-2">Our Solution</h4>
                    <ul className="list-disc list-inside space-y-1 text-zinc-600 dark:text-zinc-400">
                      {caseStudy.solution.map((item, i) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-semibold text-zinc-900 dark:text-zinc-50 mb-2">Results Achieved</h4>
                    <ul className="list-disc list-inside space-y-1 text-emerald-600 dark:text-emerald-400">
                      {caseStudy.results.map((result, i) => (
                        <li key={i}>{result}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                {caseStudy.testimonial && (
                  <div className="p-4 bg-indigo-50 dark:bg-indigo-950/20 rounded-lg border border-indigo-200 dark:border-indigo-800">
                    <div className="flex items-start gap-3">
                      <div className="mt-1 text-indigo-500">❝</div>
                      <p className="text-zinc-700 dark:text-zinc-300 italic flex-1">
                        "{caseStudy.testimonial}"
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </Card>
        </motion.div>
      )}
    </div>
  );
};

export function ServiceDetails({ service }: ServiceDetailsProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'case-studies' | 'pricing'>('overview');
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

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-8"
    >
      {/* Service Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="flex items-start gap-4 mb-8">
          <div className="text-4xl">{getCategoryIcon()}</div>
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-zinc-900 dark:text-zinc-50 mb-2 tracking-tighter">
              {service.name}
            </h1>
            <p className="text-xl text-zinc-600 dark:text-zinc-400 max-w-3xl">
              {service.detailedDescription}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-4 mb-8">
          {[
            { icon: Star, label: '4.9/5', text: t('clientRating') },
            { icon: Clock, label: `${service.deliveryTimeline.minWeeks}-${service.deliveryTimeline.maxWeeks} ${t('weeks')}`, text: t('deliveryTime') },
            { icon: TrendingUp, label: `${service.caseStudies.length}+`, text: t('completedProjects') },
          ].map((stat, index) => (
            <div key={index} className="flex items-center gap-2 bg-white dark:bg-zinc-900/50 px-4 py-2 rounded-lg border border-zinc-200 dark:border-zinc-800">
              <stat.icon className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
              <div>
                <div className="font-bold text-zinc-900 dark:text-zinc-50">{stat.label}</div>
                <div className="text-sm text-zinc-600 dark:text-zinc-400">{stat.text}</div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as typeof activeTab)}>
        <TabsList className="grid grid-cols-3 bg-zinc-100 dark:bg-zinc-800/50 p-1 rounded-xl mb-8">
          <TabsTrigger
            value="overview"
            className="data-[state=active]:bg-white data-[state=active]:text-indigo-600 data-[state=active]:shadow-md dark:data-[state=active]:bg-zinc-800 rounded-lg py-2 px-4 font-medium"
          >
            {t('serviceOverview')}
          </TabsTrigger>
          <TabsTrigger
            value="case-studies"
            className="data-[state=active]:bg-white data-[state=active]:text-indigo-600 data-[state=active]:shadow-md dark:data-[state=active]:bg-zinc-800 rounded-lg py-2 px-4 font-medium"
          >
            {t('caseStudies')} ({service.caseStudies.length})
          </TabsTrigger>
          <TabsTrigger
            value="pricing"
            className="data-[state=active]:bg-white data-[state=active]:text-indigo-600 data-[state=active]:shadow-md dark:data-[state=active]:bg-zinc-800 rounded-lg py-2 px-4 font-medium"
          >
            {t('pricingPlans')}
          </TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-8">
          {/* Features Section */}
          <section className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50 mb-2 tracking-tight">
                {t('serviceFeatures')}
              </h2>
              <p className="text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
                {t('featuresDescription')}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {service.features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="bg-white dark:bg-zinc-900/50 rounded-xl p-6 border border-zinc-200 dark:border-zinc-800"
                >
                  <div className="text-3xl mb-4">{feature.icon}</div>
                  <h3 className="font-bold text-lg text-zinc-900 dark:text-zinc-50 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-zinc-600 dark:text-zinc-400 mb-4">
                    {feature.description}
                  </p>

                  {feature.technicalDetails && (
                    <div className="space-y-2">
                      {feature.technicalDetails.map((detail, detailIndex) => (
                        <div key={detailIndex} className="flex items-start gap-2">
                          <div className="mt-1 text-indigo-500">•</div>
                          <span className="text-sm text-zinc-500 dark:text-zinc-400">{detail}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </section>

          {/* Technologies Section */}
          <section className="py-8 bg-gradient-to-br from-indigo-50 to-violet-50 dark:from-zinc-900 dark:to-indigo-950/30 rounded-xl">
            <div className="text-center mb-8">
              <div className="inline-block bg-indigo-100 dark:bg-indigo-950/30 text-indigo-800 dark:text-indigo-300 px-4 py-1 rounded-full text-sm font-medium mb-4 uppercase tracking-widest">
                {t('technologiesWeUse')}
              </div>
              <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50 mb-2 tracking-tight">
                {t('techStackTitle')}
              </h2>
            </div>

            <div className="flex flex-wrap justify-center gap-4">
              {service.technologies.map((tech, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.05 }}
                  className="bg-white dark:bg-zinc-800 rounded-full px-4 py-2 border border-zinc-200 dark:border-zinc-700 shadow-sm"
                >
                  <span className="font-medium text-zinc-900 dark:text-zinc-50">{tech}</span>
                </motion.div>
              ))}
            </div>
          </section>

          {/* Timeline Section */}
          <section className="py-8">
            <div className="text-center mb-8">
              <div className="inline-block bg-indigo-100 dark:bg-indigo-950/30 text-indigo-800 dark:text-indigo-300 px-4 py-1 rounded-full text-sm font-medium mb-4 uppercase tracking-widest">
                {t('projectTimeline')}
              </div>
              <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50 mb-2 tracking-tight">
                {t('deliveryProcess')}
              </h2>
              <p className="text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
                {t('timelineDescription')}
              </p>
            </div>

            <div className="space-y-6 max-w-3xl mx-auto">
              {service.deliveryTimeline.factors.map((factor, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-start gap-4"
                >
                  <div className="mt-2 w-8 h-8 rounded-full bg-indigo-100 dark:bg-indigo-950/30 flex items-center justify-center flex-shrink-0">
                    <span className="font-bold text-indigo-600 dark:text-indigo-400">{index + 1}</span>
                  </div>
                  <p className="text-zinc-700 dark:text-zinc-300">
                    {factor}
                  </p>
                </motion.div>
              ))}
            </div>
          </section>
        </TabsContent>

        {/* Case Studies Tab */}
        <TabsContent value="case-studies">
          <div className="space-y-12">
            {service.caseStudies.map((caseStudy, index) => (
              <CaseStudyCard 
                key={index}
                caseStudy={caseStudy}
                serviceCategory={service.category}
              />
            ))}
          </div>
        </TabsContent>

        {/* Pricing Tab */}
        <TabsContent value="pricing">
          <div className="space-y-12">
            <div className="text-center mb-12">
              <div className="inline-block bg-indigo-100 dark:bg-indigo-950/30 text-indigo-800 dark:text-indigo-300 px-4 py-1 rounded-full text-sm font-medium mb-4 uppercase tracking-widest">
                {t('transparentPricing')}
              </div>
              <h2 className="text-3xl font-bold text-zinc-900 dark:text-zinc-50 mb-4 tracking-tight">
                {t('pricingPlansTitle')}
              </h2>
              <p className="text-lg text-zinc-600 dark:text-zinc-400 max-w-3xl mx-auto">
                {t('pricingDescription')}
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
              {service.pricingTiers.map((tier, index) => {
                const isPopular = tier.popular || false;

                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className={`relative rounded-xl border ${
                      isPopular
                        ? 'border-indigo-500 bg-gradient-to-br from-indigo-50 to-violet-50 dark:from-indigo-950/30 dark:to-violet-950/40'
                        : 'border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50'
                    } overflow-hidden`}
                  >
                    {isPopular && (
                      <div className="absolute -top-3 -right-3 bg-indigo-600 text-white px-3 py-1 rounded-full text-sm font-medium transform rotate-12 shadow-lg">
                        {t('mostPopular')}
                      </div>
                    )}

                    <CardHeader className="pb-4">
                      <div className="flex justify-between items-start">
                        <div>
                          <CardTitle className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">
                            {tier.name}
                          </CardTitle>
                          <p className="text-zinc-600 dark:text-zinc-400 mt-1">
                            {tier.bestFor}
                          </p>
                        </div>
                        <div className="text-right">
                          <div className="text-3xl font-bold text-indigo-600 dark:text-indigo-400">
                            {tier.price.toLocaleString()}
                            <span className="text-lg font-normal text-zinc-600 dark:text-zinc-400"> {tier.currency}</span>
                          </div>
                          <p className="text-sm text-zinc-500 dark:text-zinc-400">
                            {t('perProject')}
                          </p>
                        </div>
                      </div>
                    </CardHeader>

                    <CardContent>
                      <ul className="space-y-3 mb-6">
                        {tier.features.map((feature, featureIndex) => (
                          <li key={featureIndex} className="flex items-start gap-2">
                            <CheckCircle2 className="w-5 h-5 text-emerald-500 mt-0.5 flex-shrink-0" />
                            <span className="text-zinc-700 dark:text-zinc-300">{feature}</span>
                          </li>
                        ))}
                      </ul>

                      <QuoteForm 
                        defaultService={service.category}
                        trigger={
                          <Button
                            className={`w-full ${
                              isPopular
                                ? 'bg-indigo-600 hover:bg-indigo-700 text-white'
                                : 'bg-zinc-900 hover:bg-zinc-800 text-white dark:bg-zinc-700 dark:hover:bg-zinc-600'
                            }`}
                          >
                            {t('getStarted')}
                          </Button>
                        }
                      />

                      {isPopular && (
                        <p className="text-xs text-indigo-600 dark:text-indigo-400 mt-2 text-center font-medium">
                          ✨ {t('recommendedForMostBusinesses')}
                        </p>
                      )}
                    </CardContent>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </TabsContent>
      </Tabs>

      {/* Final CTA Section */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="bg-gradient-to-br from-indigo-600 to-violet-700 rounded-2xl p-8 md:p-12 text-white overflow-hidden relative"
      >
        <div className="relative z-10 text-center max-w-4xl mx-auto">
          <div className="inline-block bg-indigo-700 px-4 py-1 rounded-full text-sm font-medium mb-4 uppercase tracking-widest">
            {t('finalCTATag')}
          </div>

          <h2 className="text-3xl md:text-4xl font-bold mb-6 tracking-tight">
            {t('finalCTATitle')}
          </h2>

          <p className="text-indigo-100 text-lg mb-8 max-w-2xl mx-auto">
            {t('finalCTADescription')}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <BookingCalendar 
              trigger={
                <Button
                  size="lg"
                  className="bg-white text-indigo-600 hover:bg-indigo-50 px-8 py-6 text-lg font-medium transition-all duration-300"
                >
                  <MessageSquare className="h-5 w-5 mr-2" />
                  {t('scheduleFreeConsultation')}
                </Button>
              }
            />

            <QuoteForm 
              defaultService={service.category}
              trigger={
                <Button
                  size="lg"
                  variant="outline"
                  className="bg-transparent border-white text-white hover:bg-white/10 px-8 py-6 text-lg font-medium"
                >
                  <DollarSign className="h-5 w-5 mr-2" />
                  {t('getCustomQuote')}
                </Button>
              }
            />
          </div>

          <div className="mt-8 text-indigo-100 text-sm max-w-2xl mx-auto">
            <p className="flex items-center justify-center gap-2">
              <Shield className="h-4 w-4 text-green-400" />
              {t('guarantee')}
            </p>
          </div>
        </div>

        {/* Decorative elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-white rounded-full" />
          <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-white rounded-full" />
        </div>
      </motion.div>
    </motion.div>
  );
}
