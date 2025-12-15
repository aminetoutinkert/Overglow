'use client';

import { useTranslations } from 'next-intl';
import { MapPin, Phone, Mail, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

import { Link } from '@/routing';

export default function Footer() {
  const t = useTranslations('footer');

  const quickLinks = [
    { label: t('links.home'), href: '/' },
    { label: t('links.services'), href: '/services' },
    { label: t('links.portfolio'), href: '/portfolio' },
    { label: t('links.contact'), href: '/contact' }
  ];

  const socialLinks = [
    { icon: <Facebook className="w-5 h-5" />, href: '#', label: 'Facebook' },
    { icon: <Twitter className="w-5 h-5" />, href: '#', label: 'Twitter' },
    { icon: <Instagram className="w-5 h-5" />, href: '#', label: 'Instagram' },
    { icon: <Linkedin className="w-5 h-5" />, href: '#', label: 'LinkedIn' }
  ];

  return (
    <footer className="bg-zinc-100 dark:bg-zinc-950 border-t border-zinc-200 dark:border-white/10 py-12">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50 mb-4 tracking-tighter">
              Agadir <span className="text-indigo-400">Agency</span>
            </h3>
            <p className="text-zinc-600 dark:text-zinc-400 tracking-normal">
              {t('tagline')}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-zinc-900 dark:text-zinc-50 font-semibold mb-4 uppercase tracking-widest text-xs">
              {t('quickLinks')}
            </h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-50 transition-colors tracking-normal"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-zinc-900 dark:text-zinc-50 font-semibold mb-4 uppercase tracking-widest text-xs">
              {t('contactInfo')}
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-zinc-600 dark:text-zinc-400">
                <MapPin className="w-5 h-5 text-indigo-500 dark:text-indigo-400 flex-shrink-0 mt-0.5" />
                <span className="tracking-normal">{t('location')}</span>
              </li>
              <li className="flex items-start gap-3 text-zinc-600 dark:text-zinc-400">
                <Phone className="w-5 h-5 text-indigo-500 dark:text-indigo-400 flex-shrink-0 mt-0.5" />
                <span className="tracking-normal">{t('phone')}</span>
              </li>
              <li className="flex items-start gap-3 text-zinc-600 dark:text-zinc-400">
                <Mail className="w-5 h-5 text-indigo-500 dark:text-indigo-400 flex-shrink-0 mt-0.5" />
                <span className="tracking-normal">{t('email')}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Social Links & Copyright */}
        <div className="border-t border-zinc-200 dark:border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-zinc-500 text-sm tracking-normal">
            © {new Date().getFullYear()} Agadir Agency. {t('rights')}
          </p>
          
          <div className="flex items-center gap-4">
            <span className="text-zinc-500 text-sm uppercase tracking-widest">{t('followUs')}</span>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="text-zinc-600 dark:text-zinc-400 hover:text-indigo-500 dark:hover:text-indigo-400 transition-colors"
                  aria-label={social.label}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
