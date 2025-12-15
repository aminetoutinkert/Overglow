"use client";

import { useTranslations } from "next-intl";
import { MessageSquare, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";

export default function ContactCTA() {
  const t = useTranslations("Contact");

  const scrollToForm = () => {
    const element = document.querySelector("form");
    element?.scrollIntoView({ behavior: "smooth" });
  };

  const openChat = () => {
    const button = document.querySelector(
      ".fixed.bottom-6.right-6"
    ) as HTMLButtonElement;
    if (button) button.click();
  };

  return (
    <section className="bg-white dark:bg-zinc-900 border-t border-white/10 dark:border-white/10 py-16">
      <div className="container mx-auto px-4 text-center">
        <div className="inline-flex items-center justify-center gap-2 mb-6">
          <ShieldCheck className="w-8 h-8 text-green-500" />
          <span className="font-bold text-xl text-zinc-900 dark:text-white">
            {t("guarantee")}
          </span>
        </div>

        <h2 className="text-3xl md:text-4xl font-bold text-zinc-900 dark:text-white mb-6 tracking-tight">
          {t("ctaTitle")}
        </h2>
        <p className="max-w-2xl mx-auto text-lg text-zinc-600 dark:text-zinc-300 mb-8">
          {t("ctaDescription")}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <motion.button
            onClick={scrollToForm}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring" as const, stiffness: 400, damping: 17 }}
            className="px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-bold text-lg shadow-[0_0_20px_rgba(99,102,241,0.3)] hover:shadow-[0_0_30px_rgba(99,102,241,0.5)] transition-shadow duration-300"
          >
            {t("ctaPrimaryButton")}
          </motion.button>
          <motion.button
            onClick={openChat}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring" as const, stiffness: 400, damping: 17 }}
            className="px-8 py-4 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white border border-white/10 dark:border-white/10 ring-1 ring-inset ring-white/5 rounded-xl font-bold text-lg hover:bg-zinc-50 dark:hover:bg-zinc-700 transition-all duration-300 flex items-center gap-2"
          >
            <MessageSquare className="w-5 h-5" />
            {t("ctaSecondaryButton")}
          </motion.button>
        </div>
      </div>
    </section>
  );
}
