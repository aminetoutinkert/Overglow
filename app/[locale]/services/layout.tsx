import { type Metadata } from "next";

export const metadata: Metadata = {
  title: "Services | Agadir Agency - Digital Solutions for Moroccan Businesses",
  description:
    "Comprehensive digital services for Moroccan businesses including web development, digital marketing, project management, data analytics, and AI solutions. Based in Agadir with local market expertise.",
  keywords: [
    "web development Agadir",
    "digital marketing Morocco",
    "web agency Souss-Massa",
    "e-commerce development Morocco",
    "SEO services Agadir",
    "project management digital agency",
    "data analytics Morocco",
    "AI solutions Moroccan business",
    "agence digitale Agadir",
    "développement web Maroc",
    "marketing digital Maroc",
  ],
  openGraph: {
    title: "Agadir Agency - Digital Services",
    description:
      "Expert digital solutions for Moroccan businesses with local market understanding. Web development, marketing, project management, analytics & AI.",
    url: "https://agadir-agency.com/en/services",
    siteName: "Agadir Agency",
    images: [
      {
        url: "/og-services.jpg",
        width: 1200,
        height: 630,
        alt: "Agadir Agency Digital Services",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Agadir Agency - Digital Services",
    description: "Expert digital solutions for Moroccan businesses",
    images: ["/og-services.jpg"],
  },
  alternates: {
    canonical: "https://agadir-agency.com/en/services",
    languages: {
      "fr-FR": "https://agadir-agency.com/fr/services",
      "en-US": "https://agadir-agency.com/en/services",
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "name": "Agadir Digital Agency",
  "description": "Comprehensive digital services for Moroccan businesses including web development, digital marketing, project management, and data analytics.",
  "image": "https://agadir-agency.com/og-services.jpg",
  "areaServed": {
    "@type": "Country",
    "name": "Morocco"
  },
  "url": "https://agadir-agency.com/services",
  "serviceType": [
    "Web Development",
    "Digital Marketing",
    "Project Management",
    "Data Analytics",
    "AI Solutions"
  ],
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Agadir",
    "addressRegion": "Souss-Massa",
    "addressCountry": "MA"
  },
  "priceRange": "$$"
};

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {children}
    </>
  );
}
