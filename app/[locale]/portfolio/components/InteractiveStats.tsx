"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  BarChart3,
  PieChart,
  TrendingUp,
  Star,
  Users,
  Building2,
  Globe,
  FileText,
  DollarSign,
  MapPin
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useTranslations } from "next-intl";
import { ProjectIndustry, ProjectLocation } from "@/lib/portfolio";
import { cn } from "@/lib/utils";

interface InteractiveStatsProps {
  statsData: any;
}

export function InteractiveStats({ statsData }: InteractiveStatsProps) {
  const t = useTranslations("portfolio");
  const [activeChart, setActiveChart] = useState<
    "overview" | "industries" | "locations"
  >("overview");

  if (!statsData) {
    return (
      <Card className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border border-slate-200 dark:border-slate-700">
        <CardContent className="p-6">
          <div className="space-y-4">
            <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded w-1/3 animate-pulse" />
            <div className="grid grid-cols-2 gap-4">
              {[...Array(4)].map((_, i) => (
                <div
                  key={i}
                  className="h-16 bg-slate-100 dark:bg-slate-700 rounded-lg animate-pulse"
                />
              ))}
            </div>
            <div className="h-40 bg-slate-100 dark:bg-slate-700 rounded-lg animate-pulse" />
          </div>
        </CardContent>
      </Card>
    );
  }

  // Get top industries and locations
  const topIndustries = Object.entries(statsData.industries || {})
    .sort(([, a], [, b]) => (b as number) - (a as number))
    .slice(0, 3)
    .map(([industry, count]) => ({
      industry: industry as ProjectIndustry,
      count: count as number,
      percentage: Math.round(
        ((count as number) / statsData.totalProjects) * 100
      ),
    }));

  const topLocations = Object.entries(statsData.locations || {})
    .sort(([, a], [, b]) => (b as number) - (a as number))
    .slice(0, 3)
    .map(([location, count]) => ({
      location: location as ProjectLocation,
      count: count as number,
      percentage: Math.round(
        ((count as number) / statsData.totalProjects) * 100
      ),
    }));

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      {/* Chart Navigation */}
      <div className="flex gap-2 mb-4">
        {[
          { id: "overview", icon: BarChart3, label: t("statsOverview") },
          { id: "industries", icon: Building2, label: t("byIndustry") },
          { id: "locations", icon: MapPin, label: t("byLocation") },
        ].map((tab) => (
          <Button
            key={tab.id}
            variant={activeChart === tab.id ? "default" : "outline"}
            className={`
              flex-1 justify-start gap-2 
              ${
                activeChart === tab.id
                  ? "bg-blue-600 hover:bg-blue-700 text-white"
                  : "border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/50"
              }
            `}
            onClick={() => setActiveChart(tab.id as typeof activeChart)}
          >
            <tab.icon className="h-4 w-4" />
            <span className="hidden md:inline">{tab.label}</span>
          </Button>
        ))}
      </div>

      {/* Stats Cards */}
      <div
        className={cn(
          "grid grid-cols-2 gap-4 mb-6",
          activeChart === "overview" ? "grid-cols-2" : "hidden"
        )}
      >
        {[
          {
            label: t("totalProjects"),
            value: statsData.totalProjects,
            icon: FileText,
            color: "text-blue-600 dark:text-blue-400",
          },
          {
            label: t("avgRating"),
            value: statsData.avgRating.toFixed(1),
            icon: Star,
            color: "text-yellow-500",
          },
          {
            label: t("totalBudget"),
            value: `${(statsData.totalBudget / 1000000).toFixed(1)}M MAD`,
            icon: DollarSign,
            color: "text-emerald-600 dark:text-emerald-400",
          },
          {
            label: t("avgRevenueIncrease"),
            value: `+${Math.round(
              statsData.totalRevenue / statsData.totalProjects
            )}%`,
            icon: TrendingUp,
            color: "text-rose-600 dark:text-rose-400",
          },
        ].map((stat, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className="bg-gradient-to-br from-white to-blue-50 dark:from-slate-800 dark:to-blue-950/20 border border-slate-200 dark:border-slate-700">
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <stat.icon className={`h-5 w-5 ${stat.color}`} />
                  <span className={`font-bold text-2xl ${stat.color}`}>
                    {stat.value}
                  </span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300">
                  {stat.label}
                </p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Industries Chart */}
      <div
        className={cn(
          "space-y-4",
          activeChart === "industries" ? "block" : "hidden"
        )}
      >
        <h4 className="font-semibold text-slate-900 dark:text-white flex items-center gap-2">
          <Building2 className="h-5 w-5 text-blue-600 dark:text-blue-400" />
          {t("projectDistributionByIndustry")}
        </h4>

        <div className="space-y-3">
          {topIndustries.map((industry, index) => (
            <motion.div
              key={industry.industry}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="flex justify-between mb-1">
                <span className="text-sm font-medium text-slate-700 dark:text-slate-300 capitalize">
                  {industry.industry.replace("-", " ")}
                </span>
                <span className="text-sm text-slate-600 dark:text-slate-400">
                  {industry.percentage}%
                </span>
              </div>

              <div className="h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${industry.percentage}%` }}
                  transition={{ delay: index * 0.2, duration: 0.5 }}
                  className="h-full bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full"
                />
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-2 flex flex-wrap gap-2">
          {[
            { label: t("tourism"), value: 35, color: "bg-blue-500" },
            { label: t("ecommerce"), value: 25, color: "bg-emerald-500" },
            { label: t("localBusinesses"), value: 40, color: "bg-purple-500" },
          ].map((stat) => (
            <div key={stat.label} className="flex items-center gap-1 text-xs">
              <div className={`w-2 h-2 rounded-full ${stat.color}`} />
              <span>
                {stat.label}: {stat.value}%
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Locations Chart */}
      <div
        className={cn(
          "space-y-4",
          activeChart === "locations" ? "block" : "hidden"
        )}
      >
        <h4 className="font-semibold text-slate-900 dark:text-white flex items-center gap-2">
          <MapPin className="h-5 w-5 text-blue-600 dark:text-blue-400" />
          {t("projectDistributionByLocation")}
        </h4>

        <div className="space-y-3">
          {topLocations.map((location, index) => (
            <motion.div
              key={location.location}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="flex justify-between mb-1">
                <span className="text-sm font-medium text-slate-700 dark:text-slate-300 capitalize">
                  {location.location.replace("-", " ")}
                </span>
                <span className="text-sm text-slate-600 dark:text-slate-400">
                  {location.percentage}%
                </span>
              </div>

              <div className="h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${location.percentage}%` }}
                  transition={{ delay: index * 0.2, duration: 0.5 }}
                  className="h-full bg-gradient-to-r from-amber-500 to-orange-600 rounded-full"
                />
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-2 grid grid-cols-2 gap-3">
          {[
            { label: t("northernMorocco"), value: "15 projects" },
            { label: t("centralMorocco"), value: "22 projects" },
            { label: t("southernMorocco"), value: "18 projects" },
            { label: t("coastalRegions"), value: "25 projects" },
          ].map((region) => (
            <div key={region.label} className="text-sm">
              <p className="text-slate-500 dark:text-slate-400">
                {region.label}
              </p>
              <p className="font-medium text-slate-900 dark:text-white">
                {region.value}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Insights */}
      <Card className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950/20 dark:to-emerald-950/30 border border-green-200 dark:border-green-800">
        <CardContent className="p-4">
          <div className="flex items-start gap-3">
            <div className="mt-1">
              <Star className="h-5 w-5 text-green-600 dark:text-green-400" />
            </div>
            <div>
              <h4 className="font-semibold text-slate-900 dark:text-white mb-1">
                {t("keyInsights")}
              </h4>
              <ul className="list-disc list-inside text-sm space-y-1 text-slate-700 dark:text-slate-300">
                <li>{t("insight1")}</li>
                <li>{t("insight2")}</li>
                <li>{t("insight3")}</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Action Button */}
      <Button
        variant="outline"
        className="w-full border-dashed border-2 border-blue-500 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950/20"
        onClick={() => {
          // This would typically open a modal or redirect to a detailed analytics page
          alert(t("detailedAnalyticsComingSoon"));
        }}
      >
        <PieChart className="h-4 w-4 mr-2" />
        {t("viewDetailedAnalytics")}
      </Button>
    </motion.div>
  );
}
