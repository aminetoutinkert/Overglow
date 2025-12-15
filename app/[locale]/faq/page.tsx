'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { Search, MessageCircle, ArrowRight } from 'lucide-react';

interface FAQ {
  id: string;
  category: 'general' | 'workflow' | 'pricing' | 'technical' | 'support';
  question: string;
  answer: string;
}

export default function FAQPage() {
  const t = useTranslations('faq');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const faqs: FAQ[] = [
    // General Questions
    {
      id: 'services-offered',
      category: 'general',
      question: t('questions.general.services.question'),
      answer: t('questions.general.services.answer')
    },
    {
      id: 'location',
      category: 'general',
      question: t('questions.general.location.question'),
      answer: t('questions.general.location.answer')
    },
    {
      id: 'industries',
      category: 'general',
      question: t('questions.general.industries.question'),
      answer: t('questions.general.industries.answer')
    },
    
    // Workflow Questions
    {
      id: 'process',
      category: 'workflow',
      question: t('questions.workflow.process.question'),
      answer: t('questions.workflow.process.answer')
    },
    {
      id: 'timeline',
      category: 'workflow',
      question: t('questions.workflow.timeline.question'),
      answer: t('questions.workflow.timeline.answer')
    },
    {
      id: 'revisions',
      category: 'workflow',
      question: t('questions.workflow.revisions.question'),
      answer: t('questions.workflow.revisions.answer')
    },
    
    // Pricing Questions
    {
      id: 'cost-calculation',
      category: 'pricing',
      question: t('questions.pricing.calculation.question'),
      answer: t('questions.pricing.calculation.answer')
    },
    {
      id: 'payment-methods',
      category: 'pricing',
      question: t('questions.pricing.methods.question'),
      answer: t('questions.pricing.methods.answer')
    },
    {
      id: 'payment-plans',
      category: 'pricing',
      question: t('questions.pricing.plans.question'),
      answer: t('questions.pricing.plans.answer')
    },
    
    // Technical Questions
    {
      id: 'technologies',
      category: 'technical',
      question: t('questions.technical.technologies.question'),
      answer: t('questions.technical.technologies.answer')
    },
    {
      id: 'hosting',
      category: 'technical',
      question: t('questions.technical.hosting.question'),
      answer: t('questions.technical.hosting.answer')
    },
    {
      id: 'maintenance',
      category: 'technical',
      question: t('questions.technical.maintenance.question'),
      answer: t('questions.technical.maintenance.answer')
    },
    
    // Support Questions
    {
      id: 'contact',
      category: 'support',
      question: t('questions.support.contact.question'),
      answer: t('questions.support.contact.answer')
    },
    {
      id: 'hours',
      category: 'support',
      question: t('questions.support.hours.question'),
      answer: t('questions.support.hours.answer')
    },
    {
      id: 'post-launch',
      category: 'support',
      question: t('questions.support.postLaunch.question'),
      answer: t('questions.support.postLaunch.answer')
    }
  ];

  const categories = [
    { id: 'all', label: t('categories.all') },
    { id: 'general', label: t('categories.general') },
    { id: 'workflow', label: t('categories.workflow') },
    { id: 'pricing', label: t('categories.pricing') },
    { id: 'technical', label: t('categories.technical') },
    { id: 'support', label: t('categories.support') }
  ];

  const filteredFAQs = faqs.filter(faq => {
    const matchesCategory = activeCategory === 'all' || faq.category === activeCategory;
    const matchesSearch = searchQuery === '' || 
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950 pt-24 pb-16">
      <div className="container mx-auto px-4 md:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <Badge className="mb-4 bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300 uppercase tracking-widest text-xs">
            {t('badge')}
          </Badge>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-zinc-900 dark:text-zinc-50 mb-4 tracking-tighter">
            {t('title')}
          </h1>
          <p className="text-lg md:text-xl text-zinc-600 dark:text-zinc-400 max-w-3xl mx-auto tracking-normal">
            {t('subtitle')}
          </p>
        </motion.div>

        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="max-w-2xl mx-auto mb-12"
        >
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-zinc-400 w-5 h-5" />
            <Input
              type="text"
              placeholder={t('searchPlaceholder')}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 pr-4 py-6 text-lg border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900/50 rounded-xl"
            />
          </div>
        </motion.div>

        {/* Category Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-6 py-3 rounded-xl font-medium transition-all uppercase tracking-widest text-xs ${
                activeCategory === category.id
                  ? 'bg-indigo-500 text-white shadow-lg'
                  : 'bg-zinc-100 dark:bg-zinc-900/50 text-zinc-700 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-800'
              }`}
            >
              {category.label}
            </button>
          ))}
        </motion.div>

        {/* FAQ Accordion */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="max-w-4xl mx-auto"
        >
          {filteredFAQs.length > 0 ? (
            <Accordion type="single" collapsible className="space-y-4">
              {filteredFAQs.map((faq, index) => (
                <AccordionItem
                  key={faq.id}
                  value={faq.id}
                  className="bg-white dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 rounded-xl px-6 overflow-hidden"
                >
                  <AccordionTrigger className="text-left hover:no-underline py-6">
                    <span className="text-lg font-semibold text-zinc-900 dark:text-zinc-50 pr-4">
                      {faq.question}
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="text-zinc-600 dark:text-zinc-400 pb-6 leading-relaxed">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          ) : (
            <div className="text-center py-12">
              <MessageCircle className="w-16 h-16 mx-auto text-zinc-300 dark:text-zinc-700 mb-4" />
              <p className="text-zinc-500 dark:text-zinc-400 text-lg">
                {t('noResults')}
              </p>
            </div>
          )}
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-center mt-16 p-8 bg-gradient-to-br from-indigo-50 to-violet-50 dark:from-indigo-950/20 dark:to-violet-950/20 rounded-2xl border border-indigo-200 dark:border-indigo-800"
        >
          <h3 className="text-2xl md:text-3xl font-bold text-zinc-900 dark:text-zinc-50 mb-4 tracking-tight">
            {t('stillHaveQuestions')}
          </h3>
          <p className="text-zinc-600 dark:text-zinc-400 mb-6 max-w-2xl mx-auto">
            {t('contactPrompt')}
          </p>
          <Button
            size="lg"
            className="bg-gradient-to-r from-indigo-600 to-violet-500 text-white px-8 py-6 text-lg font-medium hover:from-indigo-700 hover:to-violet-600 transition-all duration-300 shadow-lg hover:shadow-xl group"
          >
            {t('contactUs')}
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
        </motion.div>
      </div>
    </div>
  );
}
