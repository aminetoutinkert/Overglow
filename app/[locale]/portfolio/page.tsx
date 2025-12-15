"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { usePathname, useRouter } from "next/navigation";
import { useTranslations, useLocale } from "next-intl";
import {
  LayoutGrid,
  ListFilter,
  MapPin,
  Search,
  SlidersHorizontal,
  Star,
  TrendingUp,
  ChevronLeft,
  ChevronRight,
  Eye,
  FileText,
} from "lucide-react";
import { Link } from "@/routing";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CaseStudyCard } from "./components/CaseStudyCard";
import { FilterBar } from "./components/FilterBar";
import { ProjectMap } from "./components/ProjectMap";
import { InteractiveStats } from "./components/InteractiveStats";
import {
  portfolioData,
  CaseStudy,
  ProjectIndustry,
  ProjectLocation,
  ProjectService,
} from "@/lib/portfolio";
import { cn } from "@/lib/utils";

// Get unique filter values from portfolio data
const getUniqueValues = <T extends keyof CaseStudy>(key: T): any[] => {
  const values = new Set<any>();
  portfolioData.forEach((project) => {
    if (Array.isArray(project[key])) {
      (project[key] as any[]).forEach((value) => values.add(value));
    } else {
      values.add(project[key]);
    }
  });
  return Array.from(values);
};

const INDUSTRIES: {
  id: ProjectIndustry;
  label: { en: string; fr: string; ar: string };
}[] = [
  { id: "tourism", label: { en: "Tourism", fr: "Tourisme", ar: "سياحة" } },
  {
    id: "e-commerce",
    label: { en: "E-commerce", fr: "E-commerce", ar: "التجارة الإلكترونية" },
  },
  {
    id: "fishing",
    label: {
      en: "Fishing Industry",
      fr: "Industrie de la pêche",
      ar: "صناعة الصيد",
    },
  },
  {
    id: "agriculture",
    label: { en: "Agriculture", fr: "Agriculture", ar: "زراعة" },
  },
  { id: "finance", label: { en: "Finance", fr: "Finance", ar: "تمويل" } },
  {
    id: "real-estate",
    label: { en: "Real Estate", fr: "Immobilier", ar: "العقارات" },
  },
  { id: "other", label: { en: "Other", fr: "Autre", ar: "أخرى" } },
  { id: "healthcare", label: { en: "Healthcare", fr: "Santé", ar: "صحة" } },
  { id: "education", label: { en: "Education", fr: "Éducation", ar: "تعليم" } },
];

const LOCATIONS: {
  id: ProjectLocation;
  label: { en: string; fr: string; ar: string };
}[] = [
  { id: "agadir", label: { en: "Agadir", fr: "Agadir", ar: "أكادير" } },
  { id: "marrakech", label: { en: "Marrakech", fr: "Marrakech", ar: "مراكش" } },
  {
    id: "casablanca",
    label: { en: "Casablanca", fr: "Casablanca", ar: "الدار البيضاء" },
  },
  { id: "rabat", label: { en: "Rabat", fr: "Rabat", ar: "الرباط" } },
  { id: "dakhla", label: { en: "Dakhla", fr: "Dakhla", ar: "الداخلة" } },
  { id: "oujda", label: { en: "Oujda", fr: "Oujda", ar: "وجدة" } },
  { id: "tangier", label: { en: "Tangier", fr: "Tanger", ar: "طنجة" } },
  {
    id: "other",
    label: { en: "Other Regions", fr: "Autres régions", ar: "مناطق أخرى" },
  },
];

const SERVICES: {
  id: ProjectService;
  label: { en: string; fr: string; ar: string };
}[] = [
  {
    id: "web-development",
    label: {
      en: "Web Development",
      fr: "Développement Web",
      ar: "تطوير الويب",
    },
  },
  {
    id: "digital-marketing",
    label: {
      en: "Digital Marketing",
      fr: "Marketing Digital",
      ar: "التسويق الرقمي",
    },
  },
  { id: "seo", label: { en: "SEO", fr: "SEO", ar: "تحسين محركات البحث" } },
  {
    id: "ui-ux-design",
    label: {
      en: "UI/UX Design",
      fr: "Design UI/UX",
      ar: "تصميم واجهة المستخدم",
    },
  },
  {
    id: "project-management",
    label: {
      en: "Project Management",
      fr: "Gestion de Projet",
      ar: "إدارة المشاريع",
    },
  },
  {
    id: "data-analytics",
    label: {
      en: "Data Analytics",
      fr: "Analyse de Données",
      ar: "تحليل البيانات",
    },
  },
  {
    id: "mobile-app",
    label: {
      en: "Mobile App",
      fr: "Application Mobile",
      ar: "التطبيقات المحمولة",
    },
  },
];

export default function PortfolioPage() {
  const t = useTranslations("portfolio");
  const locale = useLocale();
  const [activeTab, setActiveTab] = useState<"grid" | "map">("grid");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedIndustry, setSelectedIndustry] =
    useState<ProjectIndustry | null>(null);
  const [selectedLocation, setSelectedLocation] =
    useState<ProjectLocation | null>(null);
  const [selectedServices, setSelectedServices] = useState<ProjectService[]>(
    []
  );
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [filteredProjects, setFilteredProjects] =
    useState<CaseStudy[]>(portfolioData);
  const [isLoading, setIsLoading] = useState(false);
  const [featuredProjects, setFeaturedProjects] = useState<CaseStudy[]>([]);
  const [statsData, setStatsData] = useState<any>(null);
  const router = useRouter();
  const pathname = usePathname();

  // Effect to filter projects based on search and filters
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(true);
      const filtered = portfolioData.filter((project) => {
        // Search filter
        const matchesSearch =
          searchQuery.trim() === "" ||
          project.title[locale as 'en' | 'fr' | 'ar']
            .toLowerCase()
            .includes(searchQuery.toLowerCase()) ||
          project.subtitle[locale as 'en' | 'fr' | 'ar']
            .toLowerCase()
            .includes(searchQuery.toLowerCase()) ||
          project.overview[locale as 'en' | 'fr' | 'ar']
            .toLowerCase()
            .includes(searchQuery.toLowerCase()) ||
          project.client.name.toLowerCase().includes(searchQuery.toLowerCase());

        // Industry filter
        const matchesIndustry =
          !selectedIndustry || project.industry === selectedIndustry;

        // Location filter
        const matchesLocation =
          !selectedLocation || project.location === selectedLocation;

        // Services filter
        const matchesServices =
          selectedServices.length === 0 ||
          selectedServices.every((service) =>
            project.services.includes(service)
          );

        return (
          matchesSearch && matchesIndustry && matchesLocation && matchesServices
        );
      });

      setFilteredProjects(filtered);

      // Update featured projects
      setFeaturedProjects(filtered.filter((p) => p.featured).slice(0, 3));

      // Calculate stats
      calculateStats(filtered);

      setIsLoading(false);
    }, 300);

    return () => clearTimeout(timer);
  }, [
    searchQuery,
    selectedIndustry,
    selectedLocation,
    selectedServices,
    locale,
  ]);

  // Calculate portfolio statistics
  const calculateStats = (projects: CaseStudy[]) => {
    const totalProjects = projects.length;
    const totalBudget = projects.reduce(
      (sum, p) => sum + (p.budget?.amount || 0),
      0
    );
    const avgRating =
      projects.reduce(
        (sum, p) =>
          sum +
          (Number(p.metrics.find((m) =>
            m.label[locale as 'en' | 'fr' | 'ar'].toLowerCase().includes("satisfaction") ||
            m.label[locale as 'en' | 'fr' | 'ar'].includes("رضا")
          )?.value) || 4.5),
        0
      ) / (totalProjects || 1); 
    const totalRevenue = projects.reduce((sum, p) => {
      // @ts-ignore
      const revenueMetric = p.metrics.find(
        (m) =>
          m.label[locale as 'en' | 'fr' | 'ar'].toLowerCase().includes("revenue") ||
          m.label[locale as 'en' | 'fr' | 'ar'].toLowerCase().includes("income") ||
          m.label.ar.includes("إيرادات")
      );
      if (
        revenueMetric &&
        typeof revenueMetric.value === "string" &&
        revenueMetric.value.includes("+")
      ) {
        const value = parseFloat(
          revenueMetric.value.replace("+", "").replace("%", "")
        );
        return sum + value;
      }
      return sum;
    }, 0);

    setStatsData({
      totalProjects,
      totalBudget,
      avgRating,
      totalRevenue,
      industries: projects.reduce((acc, p) => {
        acc[p.industry] = (acc[p.industry] || 0) + 1;
        return acc;
      }, {} as Record<ProjectIndustry, number>),
      locations: projects.reduce((acc, p) => {
        acc[p.location] = (acc[p.location] || 0) + 1;
        return acc;
      }, {} as Record<ProjectLocation, number>),
    });
  };

  // Handle project click
  const handleProjectClick = (project: CaseStudy) => {
    router.push(`${pathname}/${project.slug}`);
  };

  // Handle filter reset
  const handleResetFilters = () => {
    setSearchQuery("");
    setSelectedIndustry(null);
    setSelectedLocation(null);
    setSelectedServices([]);
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  };

  return (
    <div className="min-h-screen bg-white dark:bg-slate-900">
      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden py-24 md:py-32"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-slate-900 dark:to-indigo-950/30" />

        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-center max-w-4xl mx-auto"
          >
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="inline-block bg-blue-100 dark:bg-blue-950/30 text-blue-800 dark:text-blue-300 px-4 py-1 rounded-full text-sm font-medium mb-6"
            >
              {t("heroTag")}
            </motion.span>

            <h1 className="text-4xl md:text-6xl font-bold text-slate-900 dark:text-white mb-6">
              {t("heroTitle")}
            </h1>

            <p className="text-xl text-slate-600 dark:text-slate-300 mb-8">
              {t("heroDescription")}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Link href="/contact">
                <Button
                  size="lg"
                  className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-6 text-lg font-medium"
                >
                  {t("ctaPrimary")}
                </Button>
              </Link>
              <Link href="/services">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-blue-600 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-950/20 px-8 py-6 text-lg font-medium"
                >
                  {t("ctaSecondary")}
                </Button>
              </Link>
            </div>

            <div className="flex justify-center gap-8 text-center">
              {[
                { value: statsData?.totalProjects || "50+", label: t("stat1") },
                {
                  value: statsData?.avgRating
                    ? `${statsData.avgRating.toFixed(1)}/5`
                    : "4.9/5",
                  label: t("stat2"),
                },
                {
                  value: statsData?.totalRevenue
                    ? `+${Math.round(statsData.totalRevenue)}%`
                    : "+320%",
                  label: t("stat3"),
                },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  className="min-w-[120px]"
                >
                  <div className="text-3xl md:text-4xl font-bold text-blue-600 dark:text-blue-400 mb-1">
                    {stat.value}
                  </div>
                  <div className="text-slate-600 dark:text-slate-300 text-sm">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Decorative elements */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white/80 to-transparent dark:from-slate-900/80" />
      </motion.section>

      {/* Featured Projects Section */}
      {featuredProjects.length > 0 && (
        <section className="py-16 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-slate-900 dark:to-indigo-950/20">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center mb-12">
              <span className="inline-block bg-blue-100 dark:bg-blue-950/30 text-blue-800 dark:text-blue-300 px-4 py-1 rounded-full text-sm font-medium mb-4">
                {t("featuredProjectsTag")}
              </span>
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">
                {t("featuredProjectsTitle")}
              </h2>
              <p className="text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
                {t("featuredProjectsDescription")}
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {featuredProjects.map((project, index) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                >
                  <CaseStudyCard
                    project={project}
                    onClick={() => handleProjectClick(project)}
                    isFeatured={true}
                  />
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Portfolio Content */}
      <div className="container mx-auto px-4 md:px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column: Filters and Stats */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-1"
          >
            <div className="space-y-8">
              {/* Search and View Controls */}
              <Card className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border border-slate-200 dark:border-slate-700">
                <CardContent className="p-6">
                  <div className="relative mb-6">
                    <Search className="absolute left-3 top-3 h-5 w-5 text-slate-400" />
                    <Input
                      placeholder={t("searchPlaceholder")}
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10 border-slate-300 dark:border-slate-600 dark:bg-slate-700 dark:text-white"
                    />
                  </div>

                  <div className="flex gap-2 mb-4">
                    <Button
                      variant={viewMode === "grid" ? "default" : "outline"}
                      size="icon"
                      onClick={() => setViewMode("grid")}
                      className={
                        viewMode === "grid"
                          ? "bg-blue-600 hover:bg-blue-700"
                          : "border-slate-300 dark:border-slate-600"
                      }
                    >
                      <LayoutGrid className="h-5 w-5" />
                    </Button>
                    <Button
                      variant={viewMode === "list" ? "default" : "outline"}
                      size="icon"
                      onClick={() => setViewMode("list")}
                      className={
                        viewMode === "list"
                          ? "bg-blue-600 hover:bg-blue-700"
                          : "border-slate-300 dark:border-slate-600"
                      }
                    >
                      <ListFilter className="h-5 w-5" />
                    </Button>
                  </div>

                  <Button
                    variant="outline"
                    onClick={handleResetFilters}
                    className="w-full border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/50"
                  >
                    <SlidersHorizontal className="h-4 w-4 mr-2" />
                    {t("resetFilters")}
                  </Button>
                </CardContent>
              </Card>

              {/* Filter Components */}
              <FilterBar
                industries={INDUSTRIES.map((ind) => ({
                  id: ind.id,
                  label: ind.label[locale as 'en' | 'fr' | 'ar'],
                }))}
                locations={LOCATIONS.map((loc) => ({
                  id: loc.id,
                  label: loc.label[locale as 'en' | 'fr' | 'ar'],
                }))}
                services={SERVICES.map((serv) => ({
                  id: serv.id,
                  label: serv.label[locale as 'en' | 'fr' | 'ar'],
                }))}
                selectedIndustry={selectedIndustry}
                selectedLocation={selectedLocation}
                selectedServices={selectedServices}
                onIndustryChange={(value) => setSelectedIndustry(value as ProjectIndustry | null)}
                onLocationChange={(value) => setSelectedLocation(value as ProjectLocation | null)}
                onServiceChange={(value) => setSelectedServices(value as ProjectService[])}
              />

              {/* Statistics */}
              <InteractiveStats statsData={statsData} />
            </div>
          </motion.div>

          {/* Right Column: Projects Grid/Map */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-2"
          >
            {/* Tab Navigation */}
            <Tabs
              value={activeTab}
              onValueChange={(value) => setActiveTab(value as typeof activeTab)}
              className="mb-8"
            >
              <TabsList className="grid grid-cols-2 bg-slate-50 dark:bg-slate-800/50 p-1 rounded-xl">
                <TabsTrigger
                  value="grid"
                  className="data-[state=active]:bg-white data-[state=active]:text-blue-600 data-[state=active]:shadow-md dark:data-[state=active]:bg-slate-800 rounded-lg py-2 px-4 font-medium"
                >
                  <LayoutGrid className="h-4 w-4 mr-2" />
                  {t("projectsGrid")}
                </TabsTrigger>
                <TabsTrigger
                  value="map"
                  className="data-[state=active]:bg-white data-[state=active]:text-blue-600 data-[state=active]:shadow-md dark:data-[state=active]:bg-slate-800 rounded-lg py-2 px-4 font-medium"
                >
                  <MapPin className="h-4 w-4 mr-2" />
                  {t("projectsMap")}
                </TabsTrigger>
              </TabsList>

              {/* Projects Grid */}
              <TabsContent value="grid">
                {isLoading ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {[...Array(viewMode === "grid" ? 6 : 3)].map((_, index) => (
                      <Card key={index} className="animate-pulse">
                        <div className="h-48 bg-slate-200 dark:bg-slate-700 rounded-t-xl" />
                        <CardContent className="p-6 space-y-4">
                          <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded w-3/4" />
                          <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-1/2" />
                          <div className="flex gap-2">
                            <div className="h-5 bg-slate-200 dark:bg-slate-700 rounded w-20" />
                            <div className="h-5 bg-slate-200 dark:bg-slate-700 rounded w-20" />
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                ) : filteredProjects.length === 0 ? (
                  <div className="text-center py-12">
                    <div className="text-4xl mb-4">🔍</div>
                    <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">
                      {t("noResultsTitle")}
                    </h3>
                    <p className="text-slate-600 dark:text-slate-300 max-w-md mx-auto">
                      {t("noResultsDescription")}
                    </p>
                    <Button
                      variant="outline"
                      className="mt-4"
                      onClick={handleResetFilters}
                    >
                      {t("resetFilters")}
                    </Button>
                  </div>
                ) : (
                  <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="show"
                    className={
                      viewMode === "grid"
                        ? "grid grid-cols-1 md:grid-cols-2 gap-8"
                        : "space-y-6"
                    }
                  >
                    <AnimatePresence mode="wait">
                      {filteredProjects.map((project, index) => (
                        <motion.div
                          key={project.id}
                          variants={itemVariants}
                          layout
                          whileHover={{ y: -5 }}
                          transition={{ type: "spring", stiffness: 300 }}
                        >
                          <CaseStudyCard
                            project={project}
                            onClick={() => handleProjectClick(project)}
                            isFeatured={project.featured}
                            viewMode={viewMode}
                          />
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </motion.div>
                )}
              </TabsContent>

              {/* Projects Map */}
              <TabsContent value="map">
                <Card className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border border-slate-200 dark:border-slate-700">
                  <CardContent className="p-0">
                    <ProjectMap
                      projects={filteredProjects}
                      onProjectClick={handleProjectClick}
                    />
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>

            {/* Pagination */}
            {filteredProjects.length > 0 && (
              <div className="mt-8 flex justify-center">
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="icon"
                    disabled={true}
                    className="border-slate-300 dark:border-slate-600"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="default"
                    className="bg-blue-600 hover:bg-blue-700"
                  >
                    1
                  </Button>
                  <Button
                    variant="outline"
                    className="border-slate-300 dark:border-slate-600"
                  >
                    2
                  </Button>
                  <Button
                    variant="outline"
                    className="border-slate-300 dark:border-slate-600"
                  >
                    3
                  </Button>
                  <Button
                    variant="outline"
                    size="icon"
                    className="border-slate-300 dark:border-slate-600"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>

      {/* CTA Section */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="py-24 bg-gradient-to-br from-blue-600 to-indigo-700 text-white overflow-hidden"
      >
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-8"
            >
              <div className="inline-block bg-blue-700 px-4 py-1 rounded-full text-sm font-medium mb-4">
                {t("ctaTag")}
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                {t("ctaTitle")}
              </h2>
              <p className="text-blue-100 text-lg mb-8">
                {t("ctaDescription")}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Link href="/estimator">
                <Button
                  size="lg"
                  className="bg-white text-blue-600 hover:bg-blue-50 px-8 py-6 text-lg font-medium transition-all duration-300"
                >
                  <FileText className="h-5 w-5 mr-2" />
                  {t("ctaButtonPrimary")}
                </Button>
              </Link>
              <Link href="/portfolio/featured">
                <Button
                  size="lg"
                  variant="outline"
                  className="bg-transparent border-white text-white hover:bg-white/10 px-8 py-6 text-lg font-medium"
                >
                  <Eye className="h-5 w-5 mr-2" />
                  {t("ctaButtonSecondary")}
                </Button>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="mt-12 text-blue-100 text-sm"
            >
              <p>{t("guarantee")}</p>
            </motion.div>
          </div>
        </div>
      </motion.section>
    </div>
  );
}
