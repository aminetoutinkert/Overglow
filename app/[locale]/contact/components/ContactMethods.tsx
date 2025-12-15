"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Clock,
  Phone,
  Mail,
  MessageSquare,
  Video,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  MapPin,
  AlertCircle,
  CheckCircle,
  Star,
} from "lucide-react";
import { responseTimes } from "@/lib/contact";
import { useTranslations, useLocale } from "next-intl";
import { useState, useEffect } from "react";

export default function ContactMethods() {
  const t = useTranslations("Contact");
  const locale = useLocale();
  const [currentTime, setCurrentTime] = useState(new Date());
  const [isBusinessHours, setIsBusinessHours] = useState(false);
  const [nextBusinessDay, setNextBusinessDay] = useState<Date | null>(null);

  // Update current time and check business hours
  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      setCurrentTime(now);

      // Check if it's business hours (Monday-Friday, 9 AM - 6 PM Morocco time)
      const day = now.getDay(); // 0 = Sunday, 6 = Saturday
      const hours = now.getHours();
      const isWeekday = day >= 1 && day <= 5; // Monday to Friday
      const isBusinessTime = hours >= 9 && hours < 18;

      setIsBusinessHours(isWeekday && isBusinessTime);

      // Calculate next business day if not currently business hours
      if (!isBusinessHours) {
        const nextDay = new Date(now);
        nextDay.setDate(now.getDate() + 1);

        // If weekend, jump to Monday
        if (nextDay.getDay() === 0) {
          // Sunday
          nextDay.setDate(nextDay.getDate() + 1); // Monday
        } else if (nextDay.getDay() === 6) {
          // Saturday
          nextDay.setDate(nextDay.getDate() + 2); // Monday
        }

        // Set time to 9 AM
        nextDay.setHours(9, 0, 0, 0);
        setNextBusinessDay(nextDay);
      }
    }, 60000); // Update every minute

    return () => clearInterval(timer);
  }, [isBusinessHours]);

  // Format date and time for display
  const formatDateTime = (date: Date) => {
    return new Intl.DateTimeFormat("fr-FR", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "Africa/Casablanca",
    }).format(date);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="grid grid-cols-1 lg:grid-cols-2 gap-8"
    >
      {/* Response Times */}
      <Card className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-950/20 dark:to-indigo-950/30 border border-blue-200 dark:border-blue-800">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-zinc-900 dark:text-white">
            <Clock className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            {t("responseTimesTitle")}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="text-center p-4 bg-blue-100 dark:bg-blue-950/30 rounded-lg">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Clock className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              <span className="text-lg font-bold text-zinc-900 dark:text-white">
                {currentTime.toLocaleTimeString("fr-FR", {
                  hour: "2-digit",
                  minute: "2-digit",
                  timeZone: "Africa/Casablanca",
                })}
              </span>
            </div>
            <p className="text-zinc-700 dark:text-zinc-300">
              {t("moroccoTime")}
            </p>
            <div className="mt-2 flex items-center justify-center gap-2">
              {isBusinessHours ? (
                <>
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                  <span className="text-green-700 dark:text-green-300 font-medium">
                    {t("businessHoursActive")}
                  </span>
                </>
              ) : (
                <>
                  <div className="w-3 h-3 rounded-full bg-amber-500" />
                  <span className="text-amber-700 dark:text-amber-300 font-medium">
                    {t("outsideBusinessHours")}
                  </span>
                </>
              )}
            </div>
          </div>

          <div className="space-y-4">
            {[
              {
                icon: Mail,
                title: t("formResponses"),
                time: responseTimes.form,
                status: "fast",
              },
              {
                icon: Mail,
                title: t("emailResponses"),
                time: responseTimes.email,
                status: "fast",
              },
              {
                icon: Phone,
                title: t("phoneResponses"),
                time: responseTimes.phone,
                status: isBusinessHours ? "active" : "inactive",
              },
            ].map((method, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex items-start gap-4 p-4 bg-white/80 dark:bg-zinc-900/50 backdrop-blur-md rounded-lg border border-white/10 dark:border-white/5 ring-1 ring-inset ring-white/5"
              >
                <div
                  className={`p-2 rounded-lg ${
                    method.status === "fast"
                      ? "bg-green-100 dark:bg-green-950/30 text-green-600 dark:text-green-400"
                      : method.status === "active"
                      ? "bg-blue-100 dark:bg-blue-950/30 text-blue-600 dark:text-blue-400"
                      : "bg-amber-100 dark:bg-amber-950/30 text-amber-600 dark:text-amber-400"
                  }`}
                >
                  <method.icon className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start mb-1">
                    <h4 className="font-medium text-zinc-900 dark:text-white">
                      {method.title}
                    </h4>
                    {method.status === "fast" && (
                      <span className="text-xs px-2 py-1 bg-green-100 dark:bg-green-950/30 text-green-700 dark:text-green-300 rounded-full">
                        {t("fastResponse")}
                      </span>
                    )}
                  </div>
                  <p className="text-zinc-600 dark:text-zinc-300">
                    {
                      method.time[
                        locale as keyof typeof method.time
                      ]
                    }
                  </p>
                  {method.status === "inactive" && nextBusinessDay && (
                    <p className="text-xs text-amber-600 dark:text-amber-400 mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" />
                      {t("nextBusinessHours", {
                        time: nextBusinessDay.toLocaleTimeString("fr-FR", {
                          hour: "2-digit",
                          minute: "2-digit",
                          timeZone: "Africa/Casablanca",
                        }),
                      })}
                    </p>
                  )}
                </div>
              </motion.div>
            ))}
          </div>

          <div className="pt-4 border-t border-blue-200 dark:border-blue-800">
            <div className="flex items-center gap-2 mb-3">
              <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
              <h4 className="font-bold text-zinc-900 dark:text-white">
                {t("responseGuaranteeTitle")}
              </h4>
            </div>
            <p className="text-zinc-600 dark:text-zinc-300">
              {t("responseGuaranteeDescription")}
            </p>
            <div className="mt-3 flex items-center gap-2 text-green-600 dark:text-green-400">
              <CheckCircle className="w-5 h-5" />
              <span className="font-medium">{t("responseGuaranteeNote")}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Contact Methods */}
      <Card className="bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-950/20 dark:to-orange-950/30 border border-amber-200 dark:border-amber-800">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-zinc-900 dark:text-white">
            <MessageSquare className="w-5 h-5 text-amber-600 dark:text-amber-400" />
            {t("contactMethodsTitle")}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            {[
              {
                icon: Phone,
                title: t("phoneTitle"),
                value: "+212 528-888888",
                description: t("phoneDescription"),
                action: () => window.open("tel:+212528888888"),
              },
              {
                icon: Mail,
                title: t("emailTitle"),
                value: "hello@agadir-agency.com",
                description: t("emailDescription"),
                action: () => window.open("mailto:hello@agadir-agency.com"),
              },
              {
                icon: Video,
                title: t("videoCallTitle"),
                value: t("calendlyBooking"),
                description: t("videoCallDescription"),
                action: () => window.open("https://calendly.com/agadir-agency"),
              },
              {
                icon: MessageSquare,
                title: t("liveChatTitle"),
                value: t("availableNow"),
                description: t("liveChatDescription"),
                action: () => {
                  // This would initialize a chat widget
                  alert(t("chatComingSoon"));
                },
              },
            ].map((method, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <Card className="h-full border border-white/10 dark:border-white/5 ring-1 ring-inset ring-white/5 hover:border-amber-300 dark:hover:border-amber-700 transition-all duration-300">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-center w-10 h-10 rounded-full bg-amber-100 dark:bg-amber-950/30 mb-3 mx-auto">
                      <method.icon className="w-5 h-5 text-amber-600 dark:text-amber-400" />
                    </div>
                    <h4 className="font-medium text-center text-zinc-900 dark:text-white mb-1">
                      {method.title}
                    </h4>
                    <p className="text-center text-amber-700 dark:text-amber-300 font-medium mb-2">
                      {method.value}
                    </p>
                    <p className="text-center text-sm text-zinc-600 dark:text-zinc-300 mb-3">
                      {method.description}
                    </p>
                    <Button
                      variant="outline"
                      className="w-full border-amber-300 text-amber-700 dark:text-amber-300 hover:bg-amber-50 dark:hover:bg-amber-950/20"
                      onClick={method.action}
                    >
                      {t("contactNow")}
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Social Media */}
          <div className="pt-4 border-t border-amber-200 dark:border-amber-800">
            <h4 className="font-bold text-zinc-900 dark:text-white mb-3 text-center">
              {t("followUsTitle")}
            </h4>
            <div className="flex justify-center gap-4">
              {[
                {
                  icon: Facebook,
                  color: "bg-blue-600 hover:bg-blue-700",
                  url: "https://facebook.com/agadir-agency",
                },
                {
                  icon: Instagram,
                  color: "bg-pink-600 hover:bg-pink-700",
                  url: "https://instagram.com/agadir-agency",
                },
                {
                  icon: Twitter,
                  color: "bg-sky-500 hover:bg-sky-600",
                  url: "https://twitter.com/agadir-agency",
                },
                {
                  icon: Linkedin,
                  color: "bg-blue-700 hover:bg-blue-800",
                  url: "https://linkedin.com/company/agadir-agency",
                },
              ].map((social, index) => (
                <motion.button
                  key={index}
                  whileHover={{ y: -3, scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => window.open(social.url, "_blank")}
                  className={`w-12 h-12 rounded-full flex items-center justify-center ${social.color} text-white transition-all duration-300 shadow-lg`}
                >
                  <social.icon className="w-6 h-6" />
                </motion.button>
              ))}
            </div>
            <p className="text-center text-sm text-zinc-600 dark:text-zinc-300 mt-3">
              {t("socialMediaDescription")}
            </p>
          </div>

          {/* Emergency Contact */}
          <div className="bg-gradient-to-r from-red-50 to-red-100 dark:from-red-950/20 dark:to-red-900/30 p-4 rounded-lg border border-red-200 dark:border-red-800">
            <div className="flex items-start gap-3">
              <div className="p-2 bg-red-100 rounded-full mt-1">
                <AlertCircle className="w-5 h-5 text-red-600" />
              </div>
              <div>
                <h4 className="font-bold text-zinc-900 dark:text-white">
                  {t("emergencyContactTitle")}
                </h4>
                <p className="text-sm text-zinc-700 dark:text-zinc-300 mb-2">
                  {t("emergencyContactDescription")}
                </p>
                <Button
                  variant="outline"
                  className="border-red-300 text-red-700 hover:bg-red-50"
                  onClick={() => window.open("tel:+212612345678")}
                >
                  <Phone className="w-4 h-4 mr-2" />
                  {t("emergencyContactButton")}
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
