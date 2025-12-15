import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  Calendar,
  CheckCircle,
  ExternalLink,
  Github,
  Globe,
  Layout,
  MapPin,
  Share2,
  TrendingUp,
  Users,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { portfolioData } from "@/lib/portfolio";

interface CaseStudyPageProps {
  params: {
    locale: string;
    id: string;
  };
}

export async function generateMetadata({
  params: { locale, id },
}: CaseStudyPageProps) {
  const t = await getTranslations({ locale, namespace: "Portfolio" });

  const project = portfolioData.find((p) => p.slug === id);
  if (!project) {
    return {
      title: t("notFoundTitle"),
      description: t("notFoundDescription"),
    };
  }

  return {
    title: `${project.title[locale as 'en' | 'fr' | 'ar']} | ${t("pageTitle")}`,
    description: project.seo.description[locale as 'en' | 'fr' | 'ar'],
    openGraph: {
      images: [project.media.hero],
    },
  };
}

export default async function CaseStudyPage({
  params: { locale, id },
}: CaseStudyPageProps) {
  const t = await getTranslations({ locale, namespace: "Portfolio" });
  const project = portfolioData.find((p) => p.slug === id);

  if (!project) {
    notFound();
  }

  // Helper to get localized string
  const getLocalized = (obj: any) => obj[locale as keyof typeof obj] || obj.en;

  return (
    <div className="min-h-screen bg-white dark:bg-slate-900 pb-20">
      {/* Hero Section */}
      <div className="relative h-[60vh] min-h-[500px] w-full overflow-hidden">
        <Image
          src={project.media.hero}
          alt={getLocalized(project.title)}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/60 to-transparent" />
        
        <div className="absolute inset-0 container mx-auto px-4 md:px-6 flex flex-col justify-end pb-12">
          <Link
            href={`/${locale}/portfolio`}
            className="inline-flex items-center text-white/80 hover:text-white mb-6 transition-colors w-fit"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            {t("backToPortfolio")}
          </Link>

          <div className="space-y-4 max-w-4xl">
            <div className="flex flex-wrap gap-2">
              <Badge className="bg-blue-600 hover:bg-blue-700 border-none">
                {getLocalized({ en: project.industry, fr: project.industry, ar: project.industry }) /* Simplified for demo */}
              </Badge>
              {project.featured && (
                <Badge variant="secondary" className="bg-yellow-500/20 text-yellow-200 hover:bg-yellow-500/30 border-none">
                  {t("featured")}
                </Badge>
              )}
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold text-white">
              {getLocalized(project.title)}
            </h1>
            
            <p className="text-xl md:text-2xl text-slate-200">
              {getLocalized(project.subtitle)}
            </p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 -mt-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-12">
            {/* Project Overview Card */}
            <Card className="bg-white dark:bg-slate-800 border-none shadow-xl">
              <CardContent className="p-8 space-y-8">
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
                    {t("projectOverview")}
                  </h2>
                  <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
                    {getLocalized(project.overview)}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2 flex items-center gap-2">
                      <TrendingUp className="h-5 w-5 text-red-500" />
                      {t("challenge")}
                    </h3>
                    <ul className="space-y-2">
                      {getLocalized(project.challenge).map((item: string, i: number) => (
                        <li key={i} className="flex items-start gap-2 text-slate-600 dark:text-slate-300">
                          <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-red-400 flex-shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2 flex items-center gap-2">
                      <CheckCircle className="h-5 w-5 text-emerald-500" />
                      {t("solution")}
                    </h3>
                    <ul className="space-y-2">
                      {getLocalized(project.solution).map((item: string, i: number) => (
                        <li key={i} className="flex items-start gap-2 text-slate-600 dark:text-slate-300">
                          <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-emerald-400 flex-shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Gallery */}
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                {t("gallery")}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {project.media.gallery.map((image, i) => (
                  <div key={i} className="relative h-64 rounded-xl overflow-hidden group">
                    <Image
                      src={image}
                      alt={`Gallery image ${i + 1}`}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Key Insights */}
            <Card className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-slate-800 dark:to-indigo-950/20 border-none">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">
                  {t("keyInsights")}
                </h2>
                <div className="grid grid-cols-1 gap-4">
                  {getLocalized(project.keyInsights).map((insight: string, i: number) => (
                    <div key={i} className="flex items-start gap-4 bg-white dark:bg-slate-900/50 p-4 rounded-lg">
                      <div className="h-8 w-8 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center flex-shrink-0">
                        <span className="text-blue-600 dark:text-blue-400 font-bold">{i + 1}</span>
                      </div>
                      <p className="text-slate-700 dark:text-slate-300 font-medium">
                        {insight}
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Project Details */}
            <Card className="bg-white dark:bg-slate-800 border-none shadow-xl sticky top-24">
              <CardContent className="p-6 space-y-6">
                <div>
                  <h3 className="text-sm uppercase tracking-wider text-slate-500 font-semibold mb-3">
                    {t("client")}
                  </h3>
                  <div className="flex items-center gap-3">
                    {project.client.logo && (
                      <div className="h-10 w-10 relative rounded-full overflow-hidden border">
                        <Image src={project.client.logo} alt={project.client.name} fill className="object-cover" />
                      </div>
                    )}
                    <div>
                      <p className="font-bold text-slate-900 dark:text-white">{project.client.name}</p>
                      {project.client.website && (
                        <a 
                          href={project.client.website} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-sm text-blue-600 hover:underline flex items-center gap-1"
                        >
                          {new URL(project.client.website).hostname}
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <h3 className="text-sm uppercase tracking-wider text-slate-500 font-semibold mb-1">
                      {t("timeline")}
                    </h3>
                    <p className="font-medium text-slate-900 dark:text-white flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-slate-400" />
                      {project.timeline.duration}
                    </p>
                  </div>
                  <div>
                    <h3 className="text-sm uppercase tracking-wider text-slate-500 font-semibold mb-1">
                      {t("location")}
                    </h3>
                    <p className="font-medium text-slate-900 dark:text-white flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-slate-400" />
                      {getLocalized({en: "Morocco", fr: "Maroc", ar: "المغرب"})}
                    </p>
                  </div>
                </div>

                <div>
                  <h3 className="text-sm uppercase tracking-wider text-slate-500 font-semibold mb-2">
                    {t("services")}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {project.services.map((service, i) => (
                      <Badge key={i} variant="secondary" className="bg-slate-100 dark:bg-slate-700">
                        {t(service)}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-sm uppercase tracking-wider text-slate-500 font-semibold mb-2">
                    {t("technologies")}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, i) => (
                      <Badge key={i} variant="outline" className="border-slate-300 dark:border-slate-600">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-sm uppercase tracking-wider text-slate-500 font-semibold mb-2">
                    {t("team")}
                  </h3>
                  <div className="flex -space-x-2">
                    {project.team.map((member, i) => (
                      <div key={i} className="relative h-8 w-8 rounded-full border-2 border-white dark:border-slate-800 overflow-hidden" title={member.name}>
                        {member.avatar ? (
                          <Image src={member.avatar} alt={member.name} fill className="object-cover" />
                        ) : (
                          <div className="h-full w-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center text-xs font-bold">
                            {member.name.charAt(0)}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-6 border-t border-slate-200 dark:border-slate-700">
                  <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                    {t("startSimilarProject")}
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Testimonial */}
            {project.testimonials.length > 0 && (
              <Card className="bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-950/20 dark:to-orange-950/20 border-amber-100 dark:border-amber-900/50">
                <CardContent className="p-6">
                  <div className="mb-4">
                    <div className="flex text-amber-400">
                      {[...Array(5)].map((_, i) => (
                        <Users key={i} className="h-4 w-4 fill-current" />
                      ))}
                    </div>
                  </div>
                  <blockquote className="text-slate-700 dark:text-slate-300 italic mb-4">
                    "{getLocalized(project.testimonials[0].quote)}"
                  </blockquote>
                  <div className="flex items-center gap-3">
                    {project.testimonials[0].avatar && (
                      <div className="h-10 w-10 relative rounded-full overflow-hidden">
                        <Image src={project.testimonials[0].avatar} alt={project.testimonials[0].name} fill className="object-cover" />
                      </div>
                    )}
                    <div>
                      <p className="font-bold text-sm text-slate-900 dark:text-white">
                        {project.testimonials[0].name}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {project.testimonials[0].position}, {project.testimonials[0].company}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
