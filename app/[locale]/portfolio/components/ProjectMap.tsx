"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { MapPin, ArrowRight, Loader2 } from "lucide-react";
import dynamic from "next/dynamic";
import { Button } from "@/components/ui/button";
import { CaseStudy } from "@/lib/portfolio";
import { cn } from "@/lib/utils";

// Dynamic import for the map component to avoid SSR issues
const MapComponent = dynamic(() => import("@/components/map/MapComponent").then(mod => mod.default || mod), {
  ssr: false,
  loading: () => (
    <div className="h-[500px] bg-slate-100 dark:bg-slate-800 rounded-xl flex items-center justify-center">
      <Loader2 className="w-8 h-8 animate-spin text-slate-400" />
    </div>
  ),
});

interface ProjectMapProps {
  projects: CaseStudy[];
  onProjectClick: (project: CaseStudy) => void;
}

export function ProjectMap({ projects, onProjectClick }: ProjectMapProps) {
  const [selectedProject, setSelectedProject] = useState<CaseStudy | null>(
    null
  );
  const [mapCenter, setMapCenter] = useState({ lat: 31.7917, lng: -7.0926 }); // Morocco center
  const [zoom, setZoom] = useState(6);
  const [isLoading, setIsLoading] = useState(true);
  const [userLocation, setUserLocation] = useState<{
    lat: number;
    lng: number;
  } | null>(null);

  // Get user location and calculate map center
  useEffect(() => {
    const getLocation = async () => {
      try {
        if (navigator.geolocation) {
          const position = await new Promise<GeolocationPosition>((resolve) => {
            navigator.geolocation.getCurrentPosition(resolve, (error) => {
              console.error("Geolocation error:", error);
              resolve({
                coords: {
                  latitude: 31.7917,
                  longitude: -7.0926,
                },
              } as any);
            });
          });

          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          });

          // Center map on user location if available
          setMapCenter({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          });
          setZoom(12);
        }
      } catch (error) {
        console.error("Error getting location:", error);
      } finally {
        setIsLoading(false);
      }
    };

    getLocation();
  }, []);

  // Get coordinates for each project location
  const getProjectCoordinates = (location: string) => {
    const locationsMap: Record<string, { lat: number; lng: number }> = {
      agadir: { lat: 30.427753, lng: -9.598107 },
      marrakech: { lat: 31.629472, lng: -7.981084 },
      casablanca: { lat: 33.57311, lng: -7.589843 },
      rabat: { lat: 34.020882, lng: -6.84284 },
      dakhla: { lat: 23.7051, lng: -15.9478 },
      oujda: { lat: 34.680536, lng: -1.90959 },
      tangier: { lat: 35.759465, lng: -5.833954 },
      other: { lat: 31.7917, lng: -7.0926 },
    };

    return locationsMap[location] || locationsMap["other"];
  };

  // Prepare markers for the map
  const markers = projects.map((project) => {
    const coords = getProjectCoordinates(project.location);
    return {
      id: project.id,
      position: coords,
      title: project.title.en,
      description: project.subtitle.en,
      projectData: project,
      icon:
        selectedProject?.id === project.id
          ? "/maps/marker-selected.png"
          : "/maps/marker-default.png",
      size: selectedProject?.id === project.id ? [50, 60] : [40, 50],
      anchor: selectedProject?.id === project.id ? [25, 60] : [20, 50],
    };
  });

  // Handle marker click
  const handleMarkerClick = (project: CaseStudy) => {
    setSelectedProject(project);
    const coords = getProjectCoordinates(project.location);
    setMapCenter(coords);
    setZoom(14);
  };

  return (
    <div className="h-[500px] relative">
      {isLoading ? (
        <div className="absolute inset-0 flex items-center justify-center bg-slate-50 dark:bg-slate-800 rounded-xl">
          <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
        </div>
      ) : (
        <MapComponent
          center={mapCenter}
          zoom={zoom}
          markers={markers}
          onMarkerClick={(projectId: string) => {
            const project = projects.find((p) => p.id === projectId);
            if (project) {
              handleMarkerClick(project);
            }
          }}
          userLocation={userLocation}
          className="h-full w-full rounded-xl"
        />
      )}

      {/* Selected Project Panel */}
      {selectedProject && (
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="absolute right-4 top-4 w-80 max-h-[calc(100%-2rem)] bg-white dark:bg-slate-800 rounded-xl shadow-lg overflow-hidden border border-slate-200 dark:border-slate-700 z-10"
        >
          <div className="p-4 bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-bold text-lg">
                  {selectedProject.title.en}
                </h3>
                <p className="text-blue-100 text-sm mt-1">
                  {selectedProject.subtitle.en}
                </p>
              </div>
              <Button
                variant="ghost"
                size="icon"
                className="text-white hover:bg-white/20"
                onClick={() => setSelectedProject(null)}
              >
                ✕
              </Button>
            </div>
          </div>

          <div className="p-4 overflow-y-auto max-h-[300px]">
            <div className="space-y-4">
              <div>
                <p className="text-slate-700 dark:text-slate-300 text-sm mb-2">
                  {selectedProject.overview.en.substring(0, 150)}...
                </p>

                <div className="flex flex-wrap gap-2 mt-3">
                  {selectedProject.services.map((service, index) => (
                    <span
                      key={index}
                      className="text-xs px-2 py-1 bg-blue-100 dark:bg-blue-950/30 text-blue-800 dark:text-blue-300 rounded-full"
                    >
                      {service.replace("-", " ")}
                    </span>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {[
                  {
                    label: "Budget",
                    value: `${selectedProject.budget?.amount.toLocaleString()} ${
                      selectedProject.budget?.currency
                    }`,
                  },
                  {
                    label: "Timeline",
                    value: selectedProject.timeline.duration,
                  },
                  {
                    label: "Industry",
                    value: selectedProject.industry.replace("-", " "),
                  },
                  {
                    label: "Location",
                    value: selectedProject.location.replace("-", " "),
                  },
                ].map((stat, index) => (
                  <div key={index} className="text-sm">
                    <p className="text-slate-500 dark:text-slate-400">
                      {stat.label}
                    </p>
                    <p className="font-medium text-slate-900 dark:text-white">
                      {stat.value}
                    </p>
                  </div>
                ))}
              </div>

              <div className="pt-3 border-t border-slate-200 dark:border-slate-700">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                    {
                      selectedProject.metrics.find((m) =>
                        m.label.en.toLowerCase().includes("satisfaction")
                      )?.label.en
                    }
                  </span>
                  <span className="font-bold text-blue-600 dark:text-blue-400">
                    {
                      selectedProject.metrics.find((m) =>
                        m.label.en.toLowerCase().includes("satisfaction")
                      )?.value
                    }
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                    {
                      selectedProject.metrics.find(
                        (m) =>
                          m.label.en.toLowerCase().includes("revenue") ||
                          m.label.en.toLowerCase().includes("income")
                      )?.label.en
                    }
                  </span>
                  <span className="font-bold text-emerald-600 dark:text-emerald-400">
                    {
                      selectedProject.metrics.find(
                        (m) =>
                          m.label.en.toLowerCase().includes("revenue") ||
                          m.label.en.toLowerCase().includes("income")
                      )?.value
                    }
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="p-4 border-t border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-700/50">
            <Button
              onClick={() => onProjectClick(selectedProject)}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium"
            >
              View Case Study <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </motion.div>
      )}

      {/* Location Disclaimer */}
      {!userLocation && (
        <div className="absolute bottom-4 left-4 right-4 bg-white/90 dark:bg-slate-800/90 backdrop-blur-sm p-3 rounded-lg border border-slate-200 dark:border-slate-700 z-10">
          <div className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
            <MapPin className="h-4 w-4 text-blue-500" />
            <span>
              Enable location services to see projects near you. We only use
              your location for this map and won't store it.
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
