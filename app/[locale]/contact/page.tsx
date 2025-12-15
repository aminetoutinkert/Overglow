import { Metadata } from "next";
import { useTranslations } from "next-intl";
import { Suspense } from "react";
import {
  MapPin,
  Clock,
  MessageSquare,
  ShieldCheck,
  Star,
  Users,
} from "lucide-react";

import ContactForm from "./components/ContactForm";
import OfficeLocations from "./components/OfficeLocations";
import TeamMembers from "./components/TeamMembers";
import ContactMethods from "./components/ContactMethods";
import ContactCTA from "./components/ContactCTA";
import ChatWidget from "./components/ChatWidget";
import HeroStats from "./components/HeroStats";
import BentoCard from "./components/BentoCard";
import SectionHeader from "./components/SectionHeader";
import { getTranslations } from "next-intl/server";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Contact" });

  return {
    title: `${t("pageTitle")} | Agadir Agency`,
    description: t("pageDescription"),
    keywords:
      "contact agadir agency, web development morocco, digital marketing agadir, agence web maroc",
    alternates: {
      canonical: `/${locale}/contact`,
      languages: {
        en: "/en/contact",
        fr: "/fr/contact",
        ar: "/ar/contact",
      },
    },
    openGraph: {
      title: `${t("pageTitle")} | Agadir Agency`,
      description: t("pageDescription"),
      url: `/${locale}/contact`,
      type: "website",
      images: [
        {
          url: "/og-contact.jpg",
          width: 1200,
          height: 630,
          alt: "Contact Agadir Agency",
        },
      ],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default function ContactPage() {
  const t = useTranslations("Contact");

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 pt-24">
      {/* Back to Home - Optional */}
      {/* <div className="container px-4 mx-auto mb-8">
        <Link href="/" className="inline-flex items-center text-sm font-medium text-zinc-500 hover:text-blue-600 dark:text-zinc-400 dark:hover:text-blue-400 transition-colors">
          <ArrowLeft className="w-4 h-4 mr-2" />
          {t('backToHome')}
        </Link>
      </div> */}

      {/* Hero Section */}
      <section className="text-center py-16 md:py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-zinc-200/50 dark:bg-grid-zinc-800/20 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.6))] pointer-events-none" />

        <div className="relative z-10 container mx-auto px-4">
          <div className="inline-block px-4 py-1.5 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 font-medium text-sm mb-6">
            ✨ {t("heroTag")}
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-zinc-900 dark:text-white mb-6 tracking-tighter">
            {t("heroTitle")}
          </h1>

          <p className="max-w-2xl mx-auto text-lg md:text-xl text-zinc-600 dark:text-zinc-300 leading-relaxed mb-12">
            {t("heroDescription")}
          </p>

          {/* Quick Stats */}
          <HeroStats
            location={t("heroLocation")}
            hours={t("heroHours")}
            hoursValue={t("heroHoursValue")}
            rating={t("heroRating")}
          />
        </div>
      </section>

      {/* Main Content - Vertical Stack Layout */}
      <section className="container mx-auto px-4 pb-24 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-16 gap-x-6">
          {/* 1. Contact Form - 12 Cols */}
          <div className="lg:col-span-12">
            <SectionHeader 
              title={t("contactFormTitle")} 
              subtitle={t("contactFormDescription")}
              center 
            />
            <BentoCard>
              <Suspense
                fallback={
                  <div className="h-[700px] bg-zinc-200 dark:bg-zinc-800 rounded-2xl animate-pulse" />
                }
              >
                <ContactForm />
              </Suspense>
            </BentoCard>
          </div>

          {/* 2. Contact Methods - 12 Cols */}
          <div className="lg:col-span-12">
            <SectionHeader 
              title={t("contactMethodsTitle")}
              subtitle={t("contactMethodsDescription")}
              center
            />
            <BentoCard>
              <Suspense
                fallback={
                  <div className="h-[350px] bg-zinc-200 dark:bg-zinc-800 rounded-2xl animate-pulse" />
                }
              >
                <ContactMethods />
              </Suspense>
            </BentoCard>
          </div>

          {/* 3. Team Members - 12 Cols */}
          <div className="lg:col-span-12">
            <SectionHeader 
              title={t("teamTitle")}
              subtitle={t("teamDescription")}
              center
            />
            <BentoCard>
              <Suspense
                fallback={
                  <div className="h-[350px] bg-zinc-200 dark:bg-zinc-800 rounded-2xl animate-pulse" />
                }
              >
                <TeamMembers />
              </Suspense>
            </BentoCard>
          </div>

          {/* 4. Office Locations - 12 Cols */}
          <div className="lg:col-span-12">
            <SectionHeader 
              title={t("locationsTitle")}
              subtitle={t("locationsDescription")}
              center
            />
            <BentoCard>
              <Suspense
                fallback={
                  <div className="h-[500px] bg-zinc-200 dark:bg-zinc-800 rounded-2xl animate-pulse" />
                }
              >
                <OfficeLocations />
              </Suspense>
            </BentoCard>
          </div>
        </div>
      </section>

      {/* Trust & CTA Section */}
      <ContactCTA />

      {/* Chat Widget */}
      <ChatWidget />
    </div>
  );
}
