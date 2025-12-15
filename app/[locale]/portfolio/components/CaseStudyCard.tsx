"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Star,
  TrendingUp,
  Clock,
  ArrowRight,
  Building2,
  MapPin,
  Tag,
  Play,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { CaseStudy } from "@/lib/portfolio";
import { useTranslations, useLocale } from "next-intl";
import { useState } from "react";
import { cn } from "@/lib/utils";

interface CaseStudyCardProps {
  project: CaseStudy;
  onClick: () => void;
  isFeatured?: boolean;
  viewMode?: "grid" | "list";
}

export function CaseStudyCard({
  project,
  onClick,
  isFeatured = false,
  viewMode = "grid",
}: CaseStudyCardProps) {
  const t = useTranslations("portfolio");
  const locale = useLocale();
  const [isHovered, setIsHovered] = useState(false);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);

  // Get industry and location labels
  const getIndustryLabel = () => {
    const industries: Record<string, { en: string; fr: string; ar: string }> = {
      tourism: { en: "Tourism", fr: "Tourisme", ar: "سياحة" },
      "e-commerce": {
        en: "E-commerce",
        fr: "E-commerce",
        ar: "التجارة الإلكترونية",
      },
      fishing: { en: "Fishing", fr: "Pêche", ar: "صيد" },
      agriculture: { en: "Agriculture", fr: "Agriculture", ar: "زراعة" },
      finance: { en: "Finance", fr: "Finance", ar: "تمويل" },
      "real-estate": { en: "Real Estate", fr: "Immobilier", ar: "العقارات" },
      other: { en: "Other", fr: "Autre", ar: "أخرى" },
    };
    return industries[project.industry]?.[
      locale as 'en' | 'fr' | 'ar'
    ] || project.industry;
  };

  const getLocationLabel = () => {
    const locations: Record<string, { en: string; fr: string; ar: string }> = {
      agadir: { en: "Agadir", fr: "Agadir", ar: "أكادير" },
      marrakech: { en: "Marrakech", fr: "Marrakech", ar: "مراكش" },
      casablanca: { en: "Casablanca", fr: "Casablanca", ar: "الدار البيضاء" },
      rabat: { en: "Rabat", fr: "Rabat", ar: "الرباط" },
      dakhla: { en: "Dakhla", fr: "Dakhla", ar: "الداخلة" },
      oujda: { en: "Oujda", fr: "Oujda", ar: "خريطة" },
      tangier: { en: "Tangier", fr: "Tanger", ar: "طنجة" },
      other: { en: "Other Regions", fr: "Autres régions", ar: "مناطق أخرى" },
    };
    return locations[project.location]?.[
      locale as 'en' | 'fr' | 'ar'
    ] || project.location;
  };

  // Get key metrics
  const getRating = () => {
    return (
      project.metrics.find(
        (m) =>
          m.label.en.toLowerCase().includes("satisfaction") ||
          m.label.fr.toLowerCase().includes("satisfaction") ||
          m.label.ar.includes("رضا")
      )?.value || "4.8"
    );
  };

  const getRevenueIncrease = () => {
    return (
      project.metrics.find(
        (m) =>
          m.label.en.toLowerCase().includes("revenue") ||
          m.label.fr.toLowerCase().includes("revenus") ||
          m.label.ar.includes("إيرادات")
      )?.value || "+320%"
    );
  };

  return (
    <motion.div
      whileHover={{ y: -5 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 300 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={cn(
        "cursor-pointer transition-all duration-300",
        isFeatured && "ring-2 ring-blue-500/50",
        viewMode === "list" &&
          "bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border border-slate-200 dark:border-slate-700 rounded-xl"
      )}
      onClick={onClick}
    >
      <Card className="h-full bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border border-slate-200 dark:border-slate-700 overflow-hidden group">
        {viewMode === "grid" ? (
          // Grid View
          <div className="relative">
            {/* Featured Badge */}
            {isFeatured && (
              <div className="absolute top-4 right-4 z-10">
                <div className="bg-gradient-to-r from-yellow-400 to-amber-500 text-white text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1 shadow-lg">
                  <Star className="h-3 w-3 fill-current" />
                  {t("featured")}
                </div>
              </div>
            )}

            {/* Project Image */}
            <div className="relative h-64 overflow-hidden">
              {isVideoPlaying && project.media.video ? (
                <div className="absolute inset-0 bg-black/90 flex items-center justify-center z-20">
                  <video
                    src={project.media.video}
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="max-w-full max-h-full object-contain"
                    onEnded={() => setIsVideoPlaying(false)}
                  />
                  <Button
                    variant="outline"
                    size="icon"
                    className="absolute top-4 right-4 bg-white/20 hover:bg-white/30 text-white"
                    onClick={(e) => {
                      e.stopPropagation();
                      setIsVideoPlaying(false);
                    }}
                  >
                    ✕
                  </Button>
                </div>
              ) : (
                <>
                  <Image
                    src={project.media.hero}
                    alt={project.title[locale as 'en' | 'fr' | 'ar']}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                    priority={isFeatured}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 to-transparent" />

                  {/* Play Button Overlay */}
                  {project.media.video && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setIsVideoPlaying(true);
                      }}
                      className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center hover:bg-white/30 transition-all duration-300 z-10"
                    >
                      <Play className="w-8 h-8 text-white" />
                    </button>
                  )}
                </>
              )}

              {/* Project Stats Overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-6 z-10">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <div className="flex items-center space-x-2 mb-1">
                      <Star className="h-4 w-4 text-yellow-400 fill-yellow-400" />
                      <span className="text-white font-medium">
                        {getRating()}
                      </span>
                      <div className="w-1 h-1 rounded-full bg-white/50 mx-1" />
                      <TrendingUp className="h-4 w-4 text-emerald-400" />
                      <span className="text-white font-medium">
                        {getRevenueIncrease()}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-white mb-1 line-clamp-1">
                      {project.title[locale as 'en' | 'fr' | 'ar']}
                    </h3>
                    <p className="text-slate-200 text-sm line-clamp-1">
                      {project.subtitle[locale as 'en' | 'fr' | 'ar']}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mt-2">
                  {project.services.slice(0, 3).map((service, i) => (
                    <span
                      key={i}
                      className="text-xs px-2 py-1 bg-white/20 backdrop-blur-sm text-white rounded-full border border-white/30"
                    >
                      {t(service)}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Project Info Card */}
            <CardContent className="p-6">
              <div className="space-y-4">
                <div className="flex flex-wrap gap-2">
                  <div className="flex items-center gap-1 text-sm text-slate-600 dark:text-slate-400">
                    <Building2 className="h-4 w-4" />
                    <span>{getIndustryLabel()}</span>
                  </div>
                  <div className="flex items-center gap-1 text-sm text-slate-600 dark:text-slate-400">
                    <MapPin className="h-4 w-4" />
                    <span>{getLocationLabel()}</span>
                  </div>
                </div>

                <p className="text-slate-600 dark:text-slate-300 line-clamp-3">
                  {project.overview[locale as 'en' | 'fr' | 'ar']}
                </p>

                <div className="pt-4 border-t border-slate-200 dark:border-slate-700">
                  <div className="flex flex-wrap gap-2 mb-3">
                    {project.team.slice(0, 2).map((member, i) => (
                      <div key={i} className="flex items-center gap-2 text-sm">
                        {member.avatar ? (
                          <Image
                            src={member.avatar}
                            alt={member.name}
                            width={24}
                            height={24}
                            className="rounded-full"
                          />
                        ) : (
                          <div className="w-6 h-6 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center text-blue-800 dark:text-blue-200 text-xs font-medium">
                            {member.name.charAt(0)}
                          </div>
                        )}
                        <span className="text-slate-700 dark:text-slate-300">
                          {member.name}
                        </span>
                      </div>
                    ))}
                  </div>

                  <Button
                    variant="outline"
                    className="w-full border-blue-500 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950/20 transition-colors"
                  >
                    {t("viewCaseStudy")} <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </div>
        ) : (
          // List View
          <div className="p-4">
            <div className="flex gap-4">
              {/* Image Thumbnail */}
              <div className="relative w-24 h-16 flex-shrink-0 rounded-lg overflow-hidden">
                <Image
                  src={project.media.hero}
                  alt={project.title[locale as 'en' | 'fr' | 'ar']}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-start mb-1">
                  <div>
                    <h3 className="font-bold text-lg text-slate-900 dark:text-white line-clamp-1">
                      {project.title[locale as 'en' | 'fr' | 'ar']}
                    </h3>
                    <p className="text-slate-600 dark:text-slate-300 text-sm line-clamp-1 mt-0.5">
                      {project.subtitle[locale as 'en' | 'fr' | 'ar']}
                    </p>
                  </div>
                  {isFeatured && (
                    <div className="flex-shrink-0 ml-2">
                      <div className="bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-200 text-xs font-medium px-2 py-1 rounded-md flex items-center gap-1">
                        <Star className="h-3 w-3 fill-current" />
                        {t("featured")}
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap gap-3 mt-2 text-sm">
                  <div className="flex items-center gap-1 text-slate-600 dark:text-slate-400">
                    <Building2 className="h-3 w-3" />
                    <span>{getIndustryLabel()}</span>
                  </div>
                  <div className="flex items-center gap-1 text-slate-600 dark:text-slate-400">
                    <MapPin className="h-3 w-3" />
                    <span>{getLocationLabel()}</span>
                  </div>
                  <div className="flex items-center gap-1 text-slate-600 dark:text-slate-400">
                    <Clock className="h-3 w-3" />
                    <span>{project.timeline.duration}</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mt-2">
                  {project.services.slice(0, 2).map((service, i) => (
                    <span
                      key={i}
                      className="text-xs px-2 py-0.5 bg-blue-50 dark:bg-blue-950/30 text-blue-700 dark:text-blue-300 rounded-full"
                    >
                      {t(service)}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </Card>
    </motion.div>
  );
}
