import { notFound } from 'next/navigation';
import { ServicesContent } from '../components/ServicesContent';
import { ServiceCategory, servicesData } from '@/lib/services';
import { Metadata } from 'next';

interface PageProps {
  params: Promise<{
    locale: string;
    category: string;
  }>;
}

// Generate metadata for the category page
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, category } = await params;
  const service = servicesData[category as ServiceCategory];
  
  if (!service) {
    return {
      title: 'Service Not Found',
    };
  }

  return {
    title: `${service.name} - Agadir Digital Agency`,
    description: service.shortDescription,
    alternates: {
      canonical: `https://agadir-agency.com/${locale}/services/${category}`,
    },
    openGraph: {
      title: `${service.name} | Agadir Digital Agency`,
      description: service.shortDescription,
      images: [
        {
          url: `/og-services-${category}.jpg`, // Ideally specific images
          width: 1200,
          height: 630,
          alt: service.name,
        },
      ],
    },
  };
}

export default async function CategoryPage({ params }: PageProps) {
  const { locale, category } = await params;
  // Validate category
  if (!Object.keys(servicesData).includes(category)) {
    notFound();
  }

  return (
    <ServicesContent 
      locale={locale} 
      initialCategory={category as ServiceCategory} 
    />
  );
}

// Generate static params for categories
export function generateStaticParams() {
  const params: { category: string }[] = [];
  
  const categories = Object.keys(servicesData);
  
  categories.forEach((category) => {
    params.push({ category });
  });

  return params;
}
