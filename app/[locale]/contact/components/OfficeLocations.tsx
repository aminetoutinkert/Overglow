"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  MapPin,
  Navigation,
  Phone,
  Mail,
  Clock,
  ChevronLeft,
  ChevronRight,
  Loader2,
  AlertTriangle,
} from "lucide-react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { officeLocations } from "@/lib/contact";
import { mapConfig, getMapStaticUrl } from "@/lib/maps";
import { useLocale, useTranslations } from "next-intl";
import { cn } from "@/lib/utils";

// Dynamic import for the map component to avoid SSR issues
const MapComponent = dynamic(() => import("@/components/map/MapComponent"), {
  ssr: false,
  loading: () => (
    <div className="h-[400px] bg-zinc-100 dark:bg-zinc-800 rounded-xl flex items-center justify-center">
      <Loader2 className="w-8 h-8 animate-spin text-zinc-400" />
    </div>
  ),
});

export default function OfficeLocations() {
  const locale = useLocale();
  const t = useTranslations("Contact");
  const [activeLocation, setActiveLocation] = useState(0);
  const [showMap, setShowMap] = useState(false);
  const [userLocation, setUserLocation] = useState<{
    lat: number;
    lng: number;
  } | null>(null);
  const [isLoadingLocation, setIsLoadingLocation] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Get user's location on mount
  useEffect(() => {
    const getLocation = async () => {
      setIsLoadingLocation(true);
      setError(null);

      try {
        if (!navigator.geolocation) {
          setError(t("locationServiceNotAvailable"));
          return;
        }

        const position = await new Promise<GeolocationPosition>(
          (resolve, reject) => {
            navigator.geolocation.getCurrentPosition(resolve, reject, {
              timeout: 10000,
              enableHighAccuracy: true,
            });
          }
        );

        setUserLocation({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        });
      } catch (err) {
        console.error("Error getting location:", err);
        setError(t("locationPermissionDenied"));
      } finally {
        setIsLoadingLocation(false);
      }
    };

    getLocation();
  }, [t]);

  const handlePrevLocation = () => {
    setActiveLocation((prev) =>
      prev === 0 ? officeLocations.length - 1 : prev - 1
    );
  };

  const handleNextLocation = () => {
    setActiveLocation((prev) =>
      prev === officeLocations.length - 1 ? 0 : prev + 1
    );
  };

  const handleGetDirections = () => {
    if (!userLocation) {
      setError(t("locationPermissionRequired"));
      return;
    }

    const currentLocation = officeLocations[activeLocation];
    const directionsUrl = `https://www.google.com/maps/dir/?api=1&origin=${userLocation.lat},${userLocation.lng}&destination=${currentLocation.coordinates.lat},${currentLocation.coordinates.lng}&travelmode=driving`;

    window.open(directionsUrl, "_blank");
  };

  const currentLocation = officeLocations[activeLocation];
  const staticMapUrl = getMapStaticUrl(currentLocation.coordinates, 14);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-zinc-900 dark:to-indigo-950/20 rounded-2xl p-6 md:p-8"
    >
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 mb-4 mx-auto">
          <MapPin className="w-6 h-6 text-white" />
        </div>
        <h2 className="text-2xl md:text-3xl font-bold text-zinc-900 dark:text-white mb-2">
          {t("ourOfficesTitle")}
        </h2>
        <p className="text-zinc-600 dark:text-zinc-300 max-w-md mx-auto">
          {t("ourOfficesDescription")}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Office Details */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-6"
        >
          <Card className="overflow-hidden bg-white/80 dark:bg-zinc-900/50 backdrop-blur-md border border-white/10 dark:border-white/5 ring-1 ring-inset ring-white/5">
            <div className="relative h-48">
              <Image
                src={currentLocation.image}
                alt={
                  currentLocation.name[
                    locale as keyof typeof currentLocation.name
                  ]
                }
                fill
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <h3 className="text-xl font-bold">
                  {
                    currentLocation.name[
                      locale as keyof typeof currentLocation.name
                    ]
                  }
                </h3>
                <p className="text-sm opacity-90">
                  {
                    currentLocation.address[
                      locale as keyof typeof currentLocation.address
                    ]
                  }
                </p>
              </div>
            </div>

            <CardContent className="p-6">
              <div className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-blue-100 dark:bg-blue-950/30 rounded-lg">
                      <Phone className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                    </div>
                    <div>
                      <p className="font-medium text-zinc-700 dark:text-zinc-300">
                        {t("phone")}
                      </p>
                      <p className="text-zinc-600 dark:text-zinc-400">
                        {currentLocation.phone}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-green-100 dark:bg-green-950/30 rounded-lg">
                      <Mail className="w-5 h-5 text-green-600 dark:text-green-400" />
                    </div>
                    <div>
                      <p className="font-medium text-zinc-700 dark:text-zinc-300">
                        {t("email")}
                      </p>
                      <p className="text-zinc-600 dark:text-zinc-400 break-words">
                        {currentLocation.email}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-amber-100 dark:bg-amber-950/30 rounded-lg">
                      <Clock className="w-5 h-5 text-amber-600 dark:text-amber-400" />
                    </div>
                    <div>
                      <p className="font-medium text-zinc-700 dark:text-zinc-300">
                        {t("officeHours")}
                      </p>
                      <p className="text-zinc-600 dark:text-zinc-400">
                        {
                          currentLocation.hours[
                            locale as keyof typeof currentLocation.hours
                          ]
                        }
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-zinc-200 dark:border-zinc-700">
                  <p className="font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                    {t("servicesOffered")}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {currentLocation.services.map((service, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-blue-50 dark:bg-blue-950/30 text-blue-700 dark:text-blue-300 rounded-full text-sm"
                      >
                        {service[locale as keyof typeof service]}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Office Navigation */}
          <div className="flex items-center justify-between">
            <Button
              variant="outline"
              onClick={handlePrevLocation}
              className="border-zinc-300 dark:border-zinc-600 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-800/50"
            >
              <ChevronLeft className="w-4 h-4 mr-1" />
              {t("previousOffice")}
            </Button>

            <div className="flex gap-2">
              {officeLocations.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveLocation(index)}
                  className={cn(
                    "w-3 h-3 rounded-full transition-all",
                    activeLocation === index
                      ? "bg-blue-600 w-6"
                      : "bg-zinc-300 dark:bg-zinc-600 hover:bg-zinc-400"
                  )}
                />
              ))}
            </div>

            <Button
              variant="outline"
              onClick={handleNextLocation}
              className="border-zinc-300 dark:border-zinc-600 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-800/50"
            >
              {t("nextOffice")}
              <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </div>

          {/* Directions Button */}
          <div className="space-y-3">
            {error && (
              <div className="p-3 bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-800 rounded-lg text-red-700 dark:text-red-300 text-sm">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 flex-shrink-0" />
                  <span>{error}</span>
                </div>
              </div>
            )}

            <Button
              onClick={handleGetDirections}
              disabled={isLoadingLocation || !userLocation}
              className="w-full bg-gradient-to-r from-emerald-500 to-teal-500 text-white py-6 text-lg font-medium hover:from-emerald-600 hover:to-teal-600 transition-all duration-300"
            >
              {isLoadingLocation ? (
                <div className="flex items-center justify-center gap-2">
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>{t("gettingLocation")}</span>
                </div>
              ) : userLocation ? (
                <div className="flex items-center justify-center gap-2">
                  <Navigation className="w-5 h-5" />
                  <span>{t("getDirections")}</span>
                  <span className="text-sm opacity-80">(Google Maps)</span>
                </div>
              ) : (
                <div className="flex items-center justify-center gap-2">
                  <AlertTriangle className="w-5 h-5" />
                  <span>{t("enableLocation")}</span>
                </div>
              )}
            </Button>

            <p className="text-sm text-zinc-500 dark:text-zinc-400 text-center">
              {t("locationUsageNotice")}
            </p>
          </div>
        </motion.div>

        {/* Interactive Map */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-6"
        >
          <Card className="h-[400px] overflow-hidden bg-white/80 dark:bg-zinc-900/50 backdrop-blur-md border border-white/10 dark:border-white/5 ring-1 ring-inset ring-white/5">
            <CardHeader className="p-4">
              <CardTitle className="text-lg font-semibold text-zinc-900 dark:text-white flex items-center gap-2">
                <MapPin className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                {t("officeLocationMap")}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0 h-[calc(400px-48px)]">
              <div className="relative h-full">
                <MapComponent
                  center={currentLocation.coordinates}
                  zoom={14}
                  markers={[
                    {
                      position: currentLocation.coordinates,
                      title:
                        currentLocation.name[
                          locale as keyof typeof currentLocation.name
                        ],
                      icon: mapConfig.markers.selected,
                    },
                    ...(userLocation
                      ? [
                          {
                            position: userLocation,
                            title: t("yourLocation"),
                            icon: mapConfig.markers.active,
                          },
                        ]
                      : []),
                  ]}
                  userLocation={userLocation}
                  className="h-full w-full"
                />
              </div>
            </CardContent>
          </Card>

          {/* Quick Access Buttons */}
          <div className="grid grid-cols-2 gap-4">
            {[
              {
                title: t("callOffice"),
                icon: Phone,
                action: () =>
                  window.open(
                    `tel:${currentLocation.phone.replace(/\s+/g, "")}`
                  ),
                color: "bg-blue-500 hover:bg-blue-600",
              },
              {
                title: t("emailOffice"),
                icon: Mail,
                action: () => window.open(`mailto:${currentLocation.email}`),
                color: "bg-green-500 hover:bg-green-600",
              },
              {
                title: t("openInMaps"),
                icon: MapPin,
                action: () =>
                  window.open(
                    `https://www.google.com/maps?q=${currentLocation.coordinates.lat},${currentLocation.coordinates.lng}`
                  ),
                color: "bg-amber-500 hover:bg-amber-600",
              },
              {
                title: t("shareLocation"),
                icon: Navigation,
                action: () => {
                  const shareData = {
                    title:
                      currentLocation.name[
                        locale as keyof typeof currentLocation.name
                      ],
                    text: currentLocation.address[
                      locale as keyof typeof currentLocation.address
                    ],
                    url: `https://www.google.com/maps?q=${currentLocation.coordinates.lat},${currentLocation.coordinates.lng}`,
                  };

                  if (navigator.share) {
                    navigator.share(shareData);
                  } else {
                    navigator.clipboard.writeText(shareData.url);
                    alert(t("locationCopied"));
                  }
                },
                color: "bg-purple-500 hover:bg-purple-600",
              },
            ].map((button, index) => (
              <motion.button
                key={index}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={button.action}
                className={cn(
                  "w-full p-4 rounded-xl text-white font-medium flex flex-col items-center justify-center gap-2 transition-all duration-300",
                  button.color
                )}
              >
                <button.icon className="w-6 h-6" />
                <span className="text-sm font-medium">{button.title}</span>
              </motion.button>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
