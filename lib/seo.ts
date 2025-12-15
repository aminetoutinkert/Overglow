import { Metadata } from 'next';

interface SEOConfig {
  title: string;
  description: string;
  keywords: string[];
  ogImage?: string;
  canonical?: string;
}

const defaultSEO: SEOConfig = {
  title: 'Agadir Digital Agency | Web Development & Marketing Services',
  description: 'Professional web development, digital marketing, and project management services in Agadir, Morocco. We help businesses transform their digital presence with modern solutions.',
  keywords: [
    'web development agadir',
    'digital marketing morocco',
    'agence digitale agadir',
    'développement web maroc',
    'next.js development',
    'react development agadir',
    'ecommerce solutions morocco',
    'seo services agadir',
    'mobile app development',
    'ui ux design morocco'
  ],
  ogImage: '/og-image.jpg'
};

export function generateSEOMetadata(config?: Partial<SEOConfig>): Metadata {
  const seo = { ...defaultSEO, ...config };
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://agadir-agency.com';

  return {
    title: seo.title,
    description: seo.description,
    keywords: seo.keywords,
    authors: [{ name: 'Agadir Digital Agency' }],
    creator: 'Agadir Digital Agency',
    publisher: 'Agadir Digital Agency',
    formatDetection: {
      email: false,
      address: false,
      telephone: false,
    },
    metadataBase: new URL(baseUrl),
    alternates: {
      canonical: seo.canonical || '/',
      languages: {
        'en': '/en',
        'fr': '/fr',
      },
    },
    openGraph: {
      type: 'website',
      locale: 'en_US',
      alternateLocale: ['fr_FR'],
      url: baseUrl,
      title: seo.title,
      description: seo.description,
      siteName: 'Agadir Digital Agency',
      images: [
        {
          url: seo.ogImage || '/og-image.jpg',
          width: 1200,
          height: 630,
          alt: 'Agadir Digital Agency',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: seo.title,
      description: seo.description,
      images: [seo.ogImage || '/og-image.jpg'],
      creator: '@agadiragency',
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    verification: {
      google: 'your-google-verification-code',
      yandex: 'your-yandex-verification-code',
    },
  };
}

export const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Agadir Digital Agency',
  description: 'Professional web development and digital marketing services in Agadir, Morocco',
  url: 'https://agadir-agency.com',
  logo: 'https://agadir-agency.com/logo.png',
  image: 'https://agadir-agency.com/og-image.jpg',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Agadir',
    addressCountry: 'MA',
  },
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: '+212-6XX-XXX-XXX',
    contactType: 'Customer Service',
    areaServed: 'MA',
    availableLanguage: ['en', 'fr', 'ar'],
  },
  sameAs: [
    'https://facebook.com/agadiragency',
    'https://twitter.com/agadiragency',
    'https://linkedin.com/company/agadiragency',
    'https://instagram.com/agadiragency',
  ],
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.9',
    reviewCount: '87',
  },
};
