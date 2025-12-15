'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Phone, Mail, MapPin, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { contactFormSchema, type ContactFormData } from '@/lib/validations';

export default function ContactForm() {
  const t = useTranslations('contact');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      message: ''
    }
  });

  async function onSubmit(values: ContactFormData) {
    setIsSubmitting(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      console.log('Form submitted:', values);
      
      toast.success(t('form.successTitle'), {
        description: t('form.successDescription'),
        duration: 5000,
      });
      
      form.reset();
    } catch (error) {
      console.error('Submission error:', error);
      
      toast.error(t('form.errorTitle'), {
        description: t('form.errorDescription'),
        duration: 5000,
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section id="contact" className="py-24 bg-white dark:bg-zinc-950">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-zinc-900 dark:text-zinc-50 mb-4 tracking-tighter">
                {t('title')} <span className="text-indigo-400">{t('titleAccent')}</span>
              </h2>
              <p className="text-lg md:text-xl text-zinc-600 dark:text-zinc-400 tracking-normal">
                {t('subtitle')}
              </p>
            </div>

            <div className="space-y-6">
              {[{
                icon: <MapPin className="h-6 w-6 text-indigo-400" />,
                title: t('info.office'),
                content: t('info.officeLocation')
              }, {
                icon: <Phone className="h-6 w-6 text-indigo-400" />,
                title: t('info.phone'),
                content: t('info.phoneNumber')
              }, {
                icon: <Mail className="h-6 w-6 text-indigo-400" />,
                title: t('info.email'),
                content: t('info.emailAddress')
              }].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-start gap-4 p-6 bg-white dark:bg-zinc-900/50 backdrop-blur-sm rounded-2xl border border-zinc-200 dark:border-white/10 ring-1 ring-zinc-200 dark:ring-white/10 ring-inset shadow-sm"
                >
                  {item.icon}
                  <div>
                    <h3 className="font-semibold text-zinc-900 dark:text-zinc-50 tracking-tight">{item.title}</h3>
                    <p className="text-zinc-600 dark:text-zinc-400 tracking-normal">{item.content}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white dark:bg-zinc-900/50 backdrop-blur-sm rounded-2xl p-6 md:p-8 border border-zinc-200 dark:border-white/10 ring-1 ring-zinc-200 dark:ring-white/10 ring-inset shadow-sm"
          >
            <h3 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50 mb-6 tracking-tight">
              {t('formTitle')}
            </h3>
            
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-zinc-300 uppercase tracking-widest text-xs font-semibold">
                          {t('form.name')}
                        </FormLabel>
                        <FormControl>
                          <Input 
                            placeholder={t('form.namePlaceholder')} 
                            {...field} 
                            className="border-zinc-800 bg-zinc-950/50 text-zinc-50 placeholder:text-zinc-600 rounded-xl focus:ring-indigo-500"
                          />
                        </FormControl>
                        <FormMessage className="text-red-400 text-sm" />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-zinc-300 uppercase tracking-widest text-xs font-semibold">
                          {t('form.email')}
                        </FormLabel>
                        <FormControl>
                          <Input 
                            type="email"
                            placeholder={t('form.emailPlaceholder')} 
                            {...field} 
                            className="border-zinc-800 bg-zinc-950/50 text-zinc-50 placeholder:text-zinc-600 rounded-xl focus:ring-indigo-500"
                          />
                        </FormControl>
                        <FormMessage className="text-red-400 text-sm" />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="phone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-zinc-300 uppercase tracking-widest text-xs font-semibold">
                        {t('form.phone')}
                      </FormLabel>
                      <FormControl>
                        <Input 
                          placeholder={t('form.phonePlaceholder')} 
                          {...field} 
                          className="border-zinc-800 bg-zinc-950/50 text-zinc-50 placeholder:text-zinc-600 rounded-xl focus:ring-indigo-500"
                        />
                      </FormControl>
                      <FormMessage className="text-red-400 text-sm" />
                      <p className="text-xs text-zinc-500 mt-1 tracking-normal">
                        {t('form.phoneHelp')}
                      </p>
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-zinc-300 uppercase tracking-widest text-xs font-semibold">
                        {t('form.message')}
                      </FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder={t('form.messagePlaceholder')} 
                          {...field} 
                          className="min-h-[150px] border-zinc-800 bg-zinc-950/50 text-zinc-50 placeholder:text-zinc-600 rounded-xl focus:ring-indigo-500"
                        />
                      </FormControl>
                      <FormMessage className="text-red-400 text-sm" />
                    </FormItem>
                  )}
                />

                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Button 
                    type="submit" 
                    disabled={isSubmitting}
                    className="w-full bg-indigo-500 hover:bg-indigo-600 text-white py-6 text-lg font-medium transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed rounded-xl"
                  >
                    {isSubmitting ? (
                      <div className="flex items-center justify-center gap-2">
                        <Loader2 className="h-5 w-5 animate-spin" />
                        <span>{t('form.sending')}</span>
                      </div>
                    ) : (
                      t('form.submit')
                    )}
                  </Button>
                </motion.div>
              </form>
            </Form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
