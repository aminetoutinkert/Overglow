'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useTranslations, useLocale } from 'next-intl';
import { Menu, X, Globe, Moon, Sun } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useTheme } from 'next-themes';
import { Link, usePathname, useRouter } from '@/routing';

export default function Header() {
  const t = useTranslations('nav');
  const currentLocale = useLocale();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [localeMenuOpen, setLocaleMenuOpen] = useState(false);
  const { theme, setTheme } = useTheme();
  const pathname = usePathname();
  const router = useRouter();

  // No need to manually extract currentLocale for links when using @/routing Link

  const navItems = [
    { label: t('home'), href: '/' }, // Just / is fine, it maps to /en or /fr
    { label: t('services'), href: '/services' },
    { label: t('portfolio'), href: '/portfolio' },
    { label: t('estimator'), href: '/estimator' },
    { label: t('blog'), href: '/blog' },
    { label: t('faq'), href: '/faq' },
    { label: t('contact'), href: '/contact' }
  ];

  const locales = [
    { code: 'en', name: 'English', flag: '🇬🇧' },
    { code: 'fr', name: 'Français', flag: '🇫🇷' }
  ];

  const switchLocale = (newLocale: string) => {
    // pathname here is already the path without locale prefix (if using next-intl usePathname)
    // But wait, existing code used next/navigation usePathname which HAS locale.
    // We switched import to @/routing. 
    // @/routing usePathname returns path WITHOUT locale.
    // So router.push(pathname, { locale: newLocale }) is correct!
    router.push(pathname, { locale: newLocale });
    setLocaleMenuOpen(false);
  };

  const MotionLink = motion(Link);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-xl border-b border-zinc-200 dark:border-white/10">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center"
          >
            <Link href="/" className="flex items-center gap-2">
              <h1 className="text-xl md:text-2xl font-bold text-zinc-900 dark:text-zinc-50 tracking-tighter">
                Agadir <span className="text-indigo-400">Agency</span>
              </h1>
            </Link>
          </motion.div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map((item, index) => (
              <MotionLink
                key={item.href}
                href={item.href}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-50 transition-colors tracking-normal"
              >
                {item.label}
              </MotionLink>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center space-x-4">
            {/* Locale Switcher */}
            <div className="relative">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setLocaleMenuOpen(!localeMenuOpen)}
                className="text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-50"
              >
                <Globe className="h-5 w-5" />
              </Button>
              {localeMenuOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-white/10 p-2 shadow-lg">
                  {locales.map((locale) => (
                    <button
                      key={locale.code}
                      onClick={() => switchLocale(locale.code)}
                      // We need to compare with current locale. 
                      // Since we don't extract it manually anymore, we can use useLocale() hook or param.
                      // Let's rely on simple equality check if we had it, or just use a prop.
                      // Simpler: Just render buttons. Active state visual is nice though.
                      // We can assume we passed it or get it from somewhere. 
                      // For now, I'll remove the active check style complication to minimize errors 
                      // unless I add `const locale = useLocale();`
                      className={`flex items-center gap-2 w-full p-2 rounded-lg transition-colors hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-600 dark:text-zinc-400`}
                    >
                      <span>{locale.flag}</span>
                      <span>{locale.name}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Theme Toggle */}
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-50"
            >
              {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden text-zinc-600 dark:text-zinc-400"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden py-4 border-t border-zinc-200 dark:border-white/10"
          >
            <nav className="flex flex-col space-y-4">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-50 transition-colors py-2"
                >
                  {item.label}
                </Link>
              ))}
              <div className="flex items-center justify-between pt-4 border-t border-zinc-200 dark:border-white/10">
                <span className="text-zinc-500 text-sm">Language:</span>
                <div className="flex gap-2">
                  {locales.map((locale) => (
                    <button
                      key={locale.code}
                      onClick={() => {
                        switchLocale(locale.code);
                        setMobileMenuOpen(false);
                      }}
                      className={`px-3 py-1 rounded-lg text-sm ${
                        currentLocale === locale.code
                          ? 'bg-indigo-500/20 text-indigo-600 dark:text-indigo-400'
                          : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400'
                      }`}
                    >
                      {locale.flag} {locale.code.toUpperCase()}
                    </button>
                  ))}
                </div>
              </div>
            </nav>
          </motion.div>
        )}
      </div>
    </header>
  );
}
