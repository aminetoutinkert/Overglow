'use client';

import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/button';
import { Home, ArrowLeft } from 'lucide-react';
import Link from 'next/link'; // Standard Next Link is fine here as we might default to /
import { motion } from 'framer-motion';

export default function NotFound() {
  // We can try to get translations, but fallback nicely if fails
  let t;
  try {
     t = useTranslations('notFound');
  } catch (e) {
    t = (key: string) => {
        const fallbacks: {[key: string]: string} = {
            title: "Page Not Found",
            description: "Sorry, we couldn't find the page you're looking for.",
            backHome: "Back to Home",
            previous: "Go Back"
        };
        return fallbacks[key] || key;
    };
  }

  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950 flex flex-col items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center max-w-md mx-auto"
      >
        <div className="relative w-32 h-32 mx-auto mb-8">
            <div className="absolute inset-0 bg-indigo-500/20 rounded-full blur-2xl animate-pulse" />
            <div className="relative flex items-center justify-center w-full h-full bg-zinc-100 dark:bg-zinc-900 rounded-full border border-zinc-200 dark:border-zinc-800">
                <span className="text-4xl font-bold text-indigo-600 dark:text-indigo-400">404</span>
            </div>
        </div>

        <h1 className="text-4xl font-bold text-zinc-900 dark:text-zinc-50 mb-4 tracking-tight">
          {t('title')}
        </h1>
        
        <p className="text-zinc-600 dark:text-zinc-400 mb-8 leading-relaxed">
          {t('description')}
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild variant="default" className="bg-indigo-600 hover:bg-indigo-700 text-white">
                <Link href="/">
                    <Home className="w-4 h-4 mr-2" />
                    {t('backHome')}
                </Link>
            </Button>
            
            <Button asChild variant="outline" className="border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-900">
                <button onClick={() => window.history.back()}>
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    {t('previous')}
                </button>
            </Button>
        </div>
      </motion.div>
    </div>
  );
}
