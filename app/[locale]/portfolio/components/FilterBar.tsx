"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Filter,
  Building2,
  MapPin,
  Tag,
  ChevronDown,
  ChevronUp,
  X,
  Plus,
  Minus,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useTranslations } from "next-intl";

import { ProjectIndustry, ProjectLocation, ProjectService } from "@/lib/portfolio";

interface FilterOption {
  id: string;
  label: string;
  count?: number;
}

interface FilterBarProps {
  industries: FilterOption[];
  locations: FilterOption[];
  services: FilterOption[];
  selectedIndustry: ProjectIndustry | null;
  selectedLocation: ProjectLocation | null;
  selectedServices: ProjectService[];
  onIndustryChange: (industry: ProjectIndustry | null) => void;
  onLocationChange: (location: ProjectLocation | null) => void;
  onServiceChange: (services: ProjectService[]) => void;
}

export function FilterBar({
  industries,
  locations,
  services,
  selectedIndustry,
  selectedLocation,
  selectedServices,
  onIndustryChange,
  onLocationChange,
  onServiceChange,
}: FilterBarProps) {
  const t = useTranslations("portfolio");
  const [expandedSections, setExpandedSections] = useState<
    Record<string, boolean>
  >({
    industry: true,
    location: true,
    services: true,
  });

  const toggleSection = (section: string) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  const handleServiceToggle = (service: string) => {
    if (selectedServices.includes(service as ProjectService)) {
      onServiceChange(selectedServices.filter((s) => s !== service));
    } else {
      onServiceChange([...selectedServices, service as ProjectService]);
    }
  };



  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      {/* Quick Filters */}
      <Card className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border border-slate-200 dark:border-slate-700">
        <CardContent className="p-4">
          <div className="flex items-center gap-2 mb-4">
            <Filter className="h-5 w-5 text-blue-600 dark:text-blue-400" />
            <h3 className="font-semibold text-slate-900 dark:text-white">
              {t("quickFilters")}
            </h3>
          </div>

          <div className="flex flex-wrap gap-2">
            {[
              { label: t("featuredOnly"), value: "featured" },
              { label: t("recentProjects"), value: "recent" },
              { label: t("highImpact"), value: "high-impact" },
            ].map((filter) => (
              <Badge
                key={filter.value}
                variant="secondary"
                className={`
                  cursor-pointer transition-all duration-200
                  hover:bg-blue-100 dark:hover:bg-blue-950/30
                  ${
                    filter.value === "featured"
                      ? "bg-blue-50 dark:bg-blue-950/30"
                      : ""
                  }
                `}
                onClick={() => {
                  // In a real app, this would apply the filter
                  console.log("Applying filter:", filter.value);
                }}
              >
                {filter.label}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Industry Filter */}
      <Card className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border border-slate-200 dark:border-slate-700 overflow-hidden">
        <button
          onClick={() => toggleSection("industry")}
          className="w-full flex items-center justify-between p-4 bg-blue-50 dark:bg-blue-950/20 hover:bg-blue-100 dark:hover:bg-blue-950/30 transition-colors"
        >
          <div className="flex items-center gap-2">
            <Building2 className="h-5 w-5 text-blue-600 dark:text-blue-400" />
            <h3 className="font-semibold text-slate-900 dark:text-white">
              {t("filterByIndustry")}
            </h3>
          </div>
          {expandedSections.industry ? (
            <ChevronUp className="h-5 w-5 text-slate-500" />
          ) : (
            <ChevronDown className="h-5 w-5 text-slate-500" />
          )}
        </button>

        <motion.div
          initial={false}
          animate={{
            height: expandedSections.industry ? "auto" : 0,
            opacity: expandedSections.industry ? 1 : 0,
          }}
          transition={{ duration: 0.3 }}
          className="overflow-hidden"
        >
          <CardContent className="p-4 pt-0">
            <div className="space-y-2 max-h-60 overflow-y-auto pr-2">
              {industries.map((industry) => {
                const isActive = selectedIndustry === industry.id;
                return (
                  <motion.button
                    key={industry.id}
                    whileHover={{ x: 5 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() =>
                      onIndustryChange(isActive ? null : (industry.id as ProjectIndustry))
                    }
                    className={`
                      w-full text-left p-3 rounded-lg transition-all duration-200
                      ${
                        isActive
                          ? "bg-blue-600 text-white shadow-md"
                          : "bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700/50"
                      }
                    `}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-medium">{industry.label}</span>
                      {industry.count && (
                        <span
                          className={`text-sm ${
                            isActive
                              ? "text-blue-200"
                              : "text-slate-500 dark:text-slate-400"
                          }`}
                        >
                          {industry.count}
                        </span>
                      )}
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </CardContent>
        </motion.div>
      </Card>

      {/* Location Filter */}
      <Card className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border border-slate-200 dark:border-slate-700 overflow-hidden">
        <button
          onClick={() => toggleSection("location")}
          className="w-full flex items-center justify-between p-4 bg-blue-50 dark:bg-blue-950/20 hover:bg-blue-100 dark:hover:bg-blue-950/30 transition-colors"
        >
          <div className="flex items-center gap-2">
            <MapPin className="h-5 w-5 text-blue-600 dark:text-blue-400" />
            <h3 className="font-semibold text-slate-900 dark:text-white">
              {t("filterByLocation")}
            </h3>
          </div>
          {expandedSections.location ? (
            <ChevronUp className="h-5 w-5 text-slate-500" />
          ) : (
            <ChevronDown className="h-5 w-5 text-slate-500" />
          )}
        </button>

        <motion.div
          initial={false}
          animate={{
            height: expandedSections.location ? "auto" : 0,
            opacity: expandedSections.location ? 1 : 0,
          }}
          transition={{ duration: 0.3 }}
          className="overflow-hidden"
        >
          <CardContent className="p-4 pt-0">
            <div className="space-y-2 max-h-60 overflow-y-auto pr-2">
              {locations.map((location) => {
                const isActive = selectedLocation === location.id;
                return (
                  <motion.button
                    key={location.id}
                    whileHover={{ x: 5 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() =>
                      onLocationChange(isActive ? null : (location.id as ProjectLocation))
                    }
                    className={`
                      w-full text-left p-3 rounded-lg transition-all duration-200
                      ${
                        isActive
                          ? "bg-blue-600 text-white shadow-md"
                          : "bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700/50"
                      }
                    `}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-medium">{location.label}</span>
                      {location.count && (
                        <span
                          className={`text-sm ${
                            isActive
                              ? "text-blue-200"
                              : "text-slate-500 dark:text-slate-400"
                          }`}
                        >
                          {location.count}
                        </span>
                      )}
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </CardContent>
        </motion.div>
      </Card>

      {/* Services Filter */}
      <Card className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border border-slate-200 dark:border-slate-700 overflow-hidden">
        <button
          onClick={() => toggleSection("services")}
          className="w-full flex items-center justify-between p-4 bg-blue-50 dark:bg-blue-950/20 hover:bg-blue-100 dark:hover:bg-blue-950/30 transition-colors"
        >
          <div className="flex items-center gap-2">
            <Tag className="h-5 w-5 text-blue-600 dark:text-blue-400" />
            <h3 className="font-semibold text-slate-900 dark:text-white">
              {t("filterByServices")}
            </h3>
          </div>
          {expandedSections.services ? (
            <ChevronUp className="h-5 w-5 text-slate-500" />
          ) : (
            <ChevronDown className="h-5 w-5 text-slate-500" />
          )}
        </button>

        <motion.div
          initial={false}
          animate={{
            height: expandedSections.services ? "auto" : 0,
            opacity: expandedSections.services ? 1 : 0,
          }}
          transition={{ duration: 0.3 }}
          className="overflow-hidden"
        >
          <CardContent className="p-4 pt-0">
            <div className="space-y-3">
              <div className="flex flex-wrap gap-2 mb-4">
                {selectedServices.map((service) => {
                  const serviceObj = services.find((s) => s.id === service);
                  if (!serviceObj) return null;

                  return (
                    <Badge
                      key={service}
                      variant="secondary"
                      className="bg-blue-100 dark:bg-blue-950/30 text-blue-800 dark:text-blue-300 px-3 py-1"
                    >
                      <span className="mr-2">{serviceObj.label}</span>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleServiceToggle(service);
                        }}
                        className="hover:text-blue-600 dark:hover:text-blue-400"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </Badge>
                  );
                })}
                {selectedServices.length === 0 && (
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    {t("noServicesSelected")}
                  </p>
                )}
              </div>

              <div className="space-y-2 max-h-60 overflow-y-auto pr-2">
                {services.map((service) => {
                  const isActive = selectedServices.includes(service.id as ProjectService);
                  return (
                    <motion.button
                      key={service.id}
                      whileHover={{ x: 5 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleServiceToggle(service.id as ProjectService)}
                      className={`
                        w-full text-left p-3 rounded-lg transition-all duration-200
                        ${
                          isActive
                            ? "bg-blue-100 dark:bg-blue-950/30 border border-blue-300 dark:border-blue-700"
                            : "bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700/50"
                        }
                      `}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-medium">{service.label}</span>
                        <div className="flex items-center gap-2">
                          {service.count && (
                            <span className="text-sm text-slate-500 dark:text-slate-400">
                              {service.count}
                            </span>
                          )}
                          <div className="w-5 h-5 rounded-full border-2 flex items-center justify-center">
                            {isActive && (
                              <div className="w-2 h-2 rounded-full bg-blue-600" />
                            )}
                          </div>
                        </div>
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </CardContent>
        </motion.div>
      </Card>

      {/* Advanced Filters */}
      <Card className="bg-gradient-to-br from-purple-50 to-indigo-50 dark:from-purple-950/20 dark:to-indigo-950/30 border border-purple-200 dark:border-purple-800">
        <CardContent className="p-4">
          <div className="flex items-center gap-2 mb-3">
            <Filter className="h-5 w-5 text-purple-600 dark:text-purple-400" />
            <h3 className="font-semibold text-slate-900 dark:text-white">
              {t("advancedFilters")}
            </h3>
          </div>

          <div className="space-y-3">
            {[
              { label: t("minBudget"), type: "budget", min: 0, max: 500000 },
              {
                label: t("projectDuration"),
                type: "duration",
                min: 1,
                max: 24,
              },
            ].map((filter) => (
              <div key={filter.type}>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                  {filter.label}
                </label>
                <div className="flex items-center gap-3">
                  <input
                    type="range"
                    min={filter.min}
                    max={filter.max}
                    step={filter.type === "budget" ? 50000 : 1}
                    className="flex-1 h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer"
                  />
                  <span className="text-sm font-medium text-slate-700 dark:text-slate-300 min-w-[80px] text-right">
                    {filter.type === "budget" ? "100,000 MAD" : "6 months"}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
