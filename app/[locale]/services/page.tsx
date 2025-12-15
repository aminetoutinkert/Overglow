import { ServicesContent } from './components/ServicesContent';

interface PageProps {
  params: Promise<{
    locale: string;
  }>;
}

export default async function ServicesPage({ params }: PageProps) {
  const { locale } = await params;
  return <ServicesContent locale={locale} />;
}
