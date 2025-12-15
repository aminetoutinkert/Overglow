'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, Calendar, Users, TrendingUp, CheckCircle2 } from 'lucide-react';
import Image from 'next/image';
import { Link } from '@/routing';

interface CaseStudy {
  id: number;
  title: string;
  client: string;
  industry: string;
  challenge: string;
  solution: string;
  results: {
    metric: string;
    value: string;
    description: string;
  }[];
  technologies: string[];
  timeline: string;
  teamSize: string;
  image: string;
  testimonial?: {
    quote: string;
    author: string;
    position: string;
  };
}

export default function CaseStudies() {
  const t = useTranslations('caseStudies');

  const caseStudies: CaseStudy[] = [
    {
      id: 1,
      title: 'E-commerce Platform Transformation',
      client: 'Moroccan Handicrafts',
      industry: 'E-commerce',
      challenge: 'Legacy website with poor mobile experience and low conversion rates',
      solution: 'Built a modern Next.js e-commerce platform with Stripe integration, optimized checkout flow, and mobile-first design',
      results: [
        { metric: 'Sales Increase', value: '+300%', description: 'Within 6 months of launch' },
        { metric: 'Mobile Conversions', value: '+450%', description: 'Mobile traffic now converts at 3.2%' },
        { metric: 'Page Load Time', value: '-70%', description: 'From 8s to 2.4s average' },
        { metric: 'Cart Abandonment', value: '-40%', description: 'Reduced from 75% to 45%' }
      ],
      technologies: ['Next.js 15', 'Stripe', 'MongoDB', 'Tailwind CSS', 'Vercel'],
      timeline: '12 weeks',
      teamSize: '4 developers',
      image: '/hero.png',
      testimonial: {
        quote: 'The new platform exceeded our expectations. Sales tripled and customer feedback has been overwhelmingly positive.',
        author: 'Ahmed Benali',
        position: 'CEO, Moroccan Handicrafts'
      }
    },
    {
      id: 2,
      title: 'Tourism Booking Platform',
      client: 'Agadir Tours & Travel',
      industry: 'Tourism',
      challenge: 'Manual booking process causing delays and lost opportunities',
      solution: 'Developed real-time booking system with payment integration and automated confirmation emails',
      results: [
        { metric: 'Bookings', value: '+250%', description: 'Automated 24/7 booking capability' },
        { metric: 'Response Time', value: '-95%', description: 'Instant confirmations vs 24h wait' },
        { metric: 'Customer Satisfaction', value: '4.9/5', description: 'Average rating from 200+ reviews' },
        { metric: 'Revenue', value: '+180%', description: 'Year-over-year growth' }
      ],
      technologies: ['React', 'Node.js', 'PostgreSQL', 'SendGrid', 'AWS'],
      timeline: '16 weeks',
      teamSize: '5 developers',
      image: '/team.png',
      testimonial: {
        quote: 'This platform transformed our business. We can now serve customers around the clock without additional staff.',
        author: 'Fatima El Amrani',
        position: 'Director, Agadir Tours'
      }
    },
    {
      id: 3,
      title: 'Restaurant Management System',
      client: 'Seafood Restaurant Chain',
      industry: 'Hospitality',
      challenge: 'Inefficient order management and table reservations',
      solution: 'Created integrated POS and reservation system with real-time kitchen display',
      results: [
        { metric: 'Order Accuracy', value: '+98%', description: 'Eliminated manual order errors' },
        { metric: 'Table Turnover', value: '+35%', description: 'Better table management' },
        { metric: 'Customer Wait Time', value: '-50%', description: 'Streamlined operations' },
        { metric: 'Staff Efficiency', value: '+60%', description: 'Reduced order processing time' }
      ],
      technologies: ['Next.js', 'Firebase', 'Tailwind CSS', 'PWA'],
      timeline: '10 weeks',
      teamSize: '3 developers',
      image: '/owner.png',
      testimonial: {
        quote: 'Operations are smoother, customers are happier, and our staff can focus on service quality.',
        author: 'Youssef Idrissi',
        position: 'Owner, Seafood Restaurant Chain'
      }
    }
  ];

  return (
    <section className="py-24 bg-white dark:bg-zinc-950">
      <div className="container mx-auto px-4 md:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <Badge className="mb-4 bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300 uppercase tracking-widest text-xs">
            Case Studies
          </Badge>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-zinc-900 dark:text-zinc-50 mb-4 tracking-tighter">
            Real Results for <span className="bg-gradient-to-r from-indigo-600 to-violet-500 text-transparent bg-clip-text">Real Businesses</span>
          </h2>
          <p className="text-lg md:text-xl text-zinc-600 dark:text-zinc-400 max-w-3xl mx-auto tracking-normal">
            Detailed breakdowns of how we helped Agadir businesses achieve measurable success
          </p>
        </motion.div>

        {/* Case Studies */}
        <div className="space-y-24">
          {caseStudies.map((study, index) => (
            <motion.div
              key={study.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start"
            >
              {/* Image */}
              <div className={`${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                <div className="relative h-96 rounded-2xl overflow-hidden shadow-2xl">
                  <Image
                    src={study.image}
                    alt={study.title}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/60 to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6">
                    <Badge className="mb-2 bg-white/20 text-white backdrop-blur-sm border-white/30">
                      {study.industry}
                    </Badge>
                    <h3 className="text-2xl font-bold text-white tracking-tight">{study.client}</h3>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="space-y-6">
                <div>
                  <h3 className="text-2xl md:text-3xl font-bold text-zinc-900 dark:text-zinc-50 mb-3 tracking-tight">
                    {study.title}
                  </h3>
                  
                  {/* Meta Info */}
                  <div className="flex flex-wrap gap-4 text-sm text-zinc-600 dark:text-zinc-400 mb-6">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      <span>{study.timeline}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4" />
                      <span>{study.teamSize}</span>
                    </div>
                  </div>
                </div>

                {/* Challenge & Solution */}
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-zinc-900 dark:text-zinc-50 mb-2 uppercase tracking-widest text-xs">
                      Challenge
                    </h4>
                    <p className="text-zinc-600 dark:text-zinc-400 tracking-normal">
                      {study.challenge}
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-zinc-900 dark:text-zinc-50 mb-2 uppercase tracking-widest text-xs">
                      Solution
                    </h4>
                    <p className="text-zinc-600 dark:text-zinc-400 tracking-normal">
                      {study.solution}
                    </p>
                  </div>
                </div>

                {/* Results Grid */}
                <div className="grid grid-cols-2 gap-4">
                  {study.results.map((result, idx) => (
                    <Card key={idx} className="bg-zinc-50 dark:bg-zinc-900/50 border-zinc-200 dark:border-zinc-800">
                      <CardContent className="p-4">
                        <div className="flex items-start gap-2 mb-2">
                          <TrendingUp className="w-4 h-4 text-indigo-500 mt-1" />
                          <div>
                            <div className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">
                              {result.value}
                            </div>
                            <div className="text-xs font-semibold text-zinc-700 dark:text-zinc-300 uppercase tracking-widest">
                              {result.metric}
                            </div>
                            <div className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                              {result.description}
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                {/* Technologies */}
                <div>
                  <h4 className="font-semibold text-zinc-900 dark:text-zinc-50 mb-3 uppercase tracking-widest text-xs">
                    Technologies Used
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {study.technologies.map((tech, idx) => (
                      <Badge key={idx} variant="outline" className="border-indigo-200 dark:border-indigo-800 text-indigo-700 dark:text-indigo-300">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Testimonial */}
                {study.testimonial && (
                  <Card className="bg-indigo-50 dark:bg-indigo-950/20 border-indigo-200 dark:border-indigo-800">
                    <CardContent className="p-6">
                      <p className="text-zinc-700 dark:text-zinc-300 italic mb-4">
                        &quot;{study.testimonial.quote}&quot;
                      </p>
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-violet-500 flex items-center justify-center">
                          <span className="text-white font-bold">
                            {study.testimonial.author.charAt(0)}
                          </span>
                        </div>
                        <div>
                          <div className="font-semibold text-zinc-900 dark:text-zinc-50 text-sm">
                            {study.testimonial.author}
                          </div>
                          <div className="text-xs text-zinc-600 dark:text-zinc-400">
                            {study.testimonial.position}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-24"
        >
          <h3 className="text-2xl md:text-3xl font-bold text-zinc-900 dark:text-zinc-50 mb-4 tracking-tight">
            Ready to Write Your Success Story?
          </h3>
          <p className="text-zinc-600 dark:text-zinc-400 mb-8 max-w-2xl mx-auto tracking-normal">
            Let's discuss how we can help your business achieve similar results
          </p>
          <Link href="/contact">
            <Button
              size="lg"
              className="bg-gradient-to-r from-indigo-600 to-violet-500 text-white px-8 py-6 text-lg font-medium hover:from-indigo-700 hover:to-violet-600 transition-all duration-300 shadow-lg hover:shadow-xl group"
            >
              Schedule a Consultation
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
