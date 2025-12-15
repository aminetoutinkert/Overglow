import { MetadataRoute } from 'next';
import { servicesData } from '@/lib/services';
import { getAllPosts } from '@/lib/blog';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://agadir-agency.com';
  const currentDate = new Date();

  // Base routes
  const routes = [
    '',
    '/en',
    '/fr',
    '/en/services',
    '/fr/services',
    '/en/estimator',
    '/fr/estimator',
    '/en/blog',
    '/fr/blog',
    '/en/faq',
    '/fr/faq',
  ];

  // Add category routes
  const locales = ['en', 'fr'];
  Object.keys(servicesData).forEach(category => {
    locales.forEach(locale => {
      routes.push(`/${locale}/services/${category}`);
    });
  });

  // Add blog routes
  const posts = getAllPosts('en');
  posts.forEach((post) => {
    locales.forEach(locale => routes.push(`/${locale}/blog/${post.slug}`));
  });

  return routes.map((route) => {

    // Determine priority
    let priority = 0.8;
    if (route === '' || route === '/en' || route === '/fr') priority = 1.0;
    else if (route.includes('/services') && route.split('/').length > 3) priority = 0.7; // Service details

    return {
      url: `${baseUrl}${route}`,
      lastModified: currentDate,
      changeFrequency: 'weekly' as const,
      priority,
    };
  });
}
