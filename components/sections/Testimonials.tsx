'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Quote, Play, Star, ChevronLeft, ChevronRight, X } from 'lucide-react';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';

interface Testimonial {
  id: number;
  name: string;
  company: string;
  position: string;
  text: string;
  rating: number;
  location: string;
}

export default function Testimonials() {
  const t = useTranslations('testimonials');
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [Autoplay({ delay: 5000 })]);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [videoModalOpen, setVideoModalOpen] = useState(false);

  const testimonials: Testimonial[] = [
    {
      id: 1,
      name: t('items.client1.name'),
      company: t('items.client1.company'),
      position: 'CEO',
      text: t('items.client1.text'),
      rating: 5,
      location: 'Agadir, Morocco'
    },
    {
      id: 2,
      name: t('items.client2.name'),
      company: t('items.client2.company'),
      position: 'Marketing Director',
      text: t('items.client2.text'),
      rating: 5,
      location: 'Agadir, Morocco'
    },
    {
      id: 3,
      name: t('items.client3.name'),
      company: t('items.client3.company'),
      position: 'Director',
      text: t('items.client3.text'),
      rating: 5,
      location: 'Agadir, Morocco'
    }
  ];

  useEffect(() => {
    if (emblaApi) {
      emblaApi.on('select', () => {
        setSelectedIndex(emblaApi.selectedScrollSnap());
      });
    }
  }, [emblaApi]);

  const scrollNext = () => {
    if (emblaApi) emblaApi.scrollNext();
  };

  const scrollPrev = () => {
    if (emblaApi) emblaApi.scrollPrev();
  };

  const openVideoModal = () => {
    setVideoModalOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeVideoModal = () => {
    setVideoModalOpen(false);
    document.body.style.overflow = 'auto';
  };

  return (
    <section id="testimonials" className="py-24 bg-gradient-to-br from-indigo-50 to-violet-100 dark:from-zinc-900 dark:to-indigo-950/30 overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="flex justify-center mb-4">
            <Quote className="w-12 h-12 text-indigo-400 dark:text-indigo-500" />
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-zinc-900 dark:text-zinc-50 mb-4 tracking-tighter">
            {t('title')} <span className="text-indigo-600 dark:text-indigo-400">{t('titleAccent')}</span>
          </h2>
          <p className="text-lg md:text-xl text-zinc-600 dark:text-zinc-400 max-w-3xl mx-auto tracking-normal">
            {t('subtitle')}
          </p>
        </motion.div>

        <div className="relative max-w-6xl mx-auto">
          {/* Carousel Controls */}
          <Button
            variant="outline"
            size="icon"
            className="absolute left-0 top-1/2 transform -translate-y-1/2 z-10 hidden md:flex bg-white/80 dark:bg-zinc-800/80 backdrop-blur-sm border-zinc-300 dark:border-zinc-700 hover:bg-white dark:hover:bg-zinc-800"
            onClick={scrollPrev}
          >
            <ChevronLeft className="h-6 w-6 text-zinc-700 dark:text-zinc-300" />
          </Button>

          <Button
            variant="outline"
            size="icon"
            className="absolute right-0 top-1/2 transform -translate-y-1/2 z-10 hidden md:flex bg-white/80 dark:bg-zinc-800/80 backdrop-blur-sm border-zinc-300 dark:border-zinc-700 hover:bg-white dark:hover:bg-zinc-800"
            onClick={scrollNext}
          >
            <ChevronRight className="h-6 w-6 text-zinc-700 dark:text-zinc-300" />
          </Button>

          {/* Testimonials Carousel */}
          <div className="overflow-hidden rounded-2xl" ref={emblaRef}>
            <div className="flex">
              {testimonials.map((testimonial) => (
                <div
                  key={testimonial.id}
                  className="flex-[0_0_100%] min-w-0 pl-4 md:pl-6 pr-4 md:pr-6"
                >
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-white dark:bg-zinc-900/50 rounded-2xl shadow-xl p-8 md:p-10 border border-zinc-200 dark:border-zinc-800 ring-1 ring-zinc-200 dark:ring-white/10 ring-inset"
                  >
                    {/* Rating */}
                    <div className="flex mb-4">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-6 w-6 ${
                            i < testimonial.rating
                              ? 'text-yellow-400 fill-yellow-400'
                              : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>

                    {/* Testimonial Content */}
                    <blockquote className="text-zinc-700 dark:text-zinc-300 text-lg md:text-xl leading-relaxed mb-8 border-l-4 border-indigo-500 pl-6 py-2 italic relative">
                      <p className="relative z-10">&quot;{testimonial.text}&quot;</p>
                      <div className="absolute -left-4 -top-4 opacity-10">
                        <Quote className="w-16 h-16 text-indigo-500" />
                      </div>
                    </blockquote>

                    {/* Client Info */}
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                      <div className="flex items-start gap-4">
                        <div className="relative">
                          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-indigo-500 to-violet-500 flex items-center justify-center ring-2 ring-indigo-200 dark:ring-indigo-500/30">
                            <span className="text-white font-bold text-xl">
                              {testimonial.name.charAt(0)}
                            </span>
                          </div>
                          <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-green-400 border-2 border-white dark:border-zinc-900" />
                        </div>
                        <div>
                          <h4 className="font-bold text-zinc-900 dark:text-zinc-50 text-lg tracking-tight">
                            {testimonial.name}
                          </h4>
                          <p className="text-zinc-600 dark:text-zinc-400 tracking-normal">
                            {testimonial.position}
                          </p>
                          <div className="flex items-center gap-2 mt-1">
                            <span className="text-sm text-indigo-600 dark:text-indigo-400 font-medium">
                              {testimonial.company}
                            </span>
                            <span className="text-zinc-400 dark:text-zinc-500">•</span>
                            <span className="text-sm text-zinc-500 dark:text-zinc-400">
                              {testimonial.location}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-col sm:flex-row gap-3">
                        <Button
                          variant="outline"
                          className="border-indigo-500 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-950/20 transition-colors"
                          onClick={openVideoModal}
                        >
                          <Play className="w-4 h-4 mr-2" />
                          {t('watchVideo')}
                        </Button>
                      </div>
                    </div>
                  </motion.div>
                </div>
              ))}
            </div>
          </div>

          {/* Dots Navigation */}
          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => emblaApi?.scrollTo(index)}
                className={`h-3 rounded-full transition-all ${
                  index === selectedIndex
                    ? 'bg-indigo-600 w-6'
                    : 'bg-zinc-300 dark:bg-zinc-600 hover:bg-zinc-400 w-3'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Video Modal */}
        <AnimatePresence>
          {videoModalOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4 md:p-8"
              onClick={closeVideoModal}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="relative w-full max-w-4xl bg-zinc-900 rounded-2xl overflow-hidden p-8 text-center"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  onClick={closeVideoModal}
                  className="absolute top-4 right-4 text-white hover:text-zinc-300 transition-colors"
                >
                  <X className="w-8 h-8" />
                </button>

                <div className="space-y-4">
                  <Quote className="w-16 h-16 mx-auto text-indigo-400" />
                  <h3 className="text-white font-bold text-2xl">{t('videoPlaceholder')}</h3>
                  <p className="text-zinc-400">{t('videoNote')}</p>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-24"
        >
          <div className="inline-block bg-indigo-100 dark:bg-indigo-950/20 text-indigo-700 dark:text-indigo-300 px-4 py-2 rounded-full mb-4 text-sm font-medium">
            <Star className="w-4 h-4 inline-block mr-1 text-yellow-400 fill-yellow-400" />
            4.9/5 average rating from 87+ clients
          </div>
          <h3 className="text-2xl md:text-3xl font-bold text-zinc-900 dark:text-zinc-50 mb-4 tracking-tight">
            Ready to Join Our Success Stories?
          </h3>
          <p className="text-zinc-600 dark:text-zinc-400 mb-8 max-w-2xl mx-auto tracking-normal">
            We'd love to hear about your project and help you achieve similar results. Let's start a conversation today.
          </p>
          <Button
            size="lg"
            className="bg-gradient-to-r from-indigo-600 to-violet-500 text-white px-8 py-6 text-lg font-medium hover:from-indigo-700 hover:to-violet-600 transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            Get Your Free Consultation
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
