"use client";

import { motion } from "framer-motion";
import { MapPin, Clock, Star } from "lucide-react";

interface HeroStatsProps {
  location: string;
  hours: string;
  hoursValue: string;
  rating: string;
}

export default function HeroStats({ location, hours, hoursValue, rating }: HeroStatsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "spring" as const, damping: 25, stiffness: 200, delay: 0 }}
        whileHover={{ scale: 1.02, y: -2 }}
        className="bg-white/50 dark:bg-zinc-900/50 backdrop-blur-md p-4 rounded-2xl border border-white/10 dark:border-white/5 ring-1 ring-inset ring-white/5 flex items-center justify-center gap-4 cursor-pointer"
      >
        <div className="p-3 bg-blue-100 dark:bg-blue-900/40 rounded-xl">
          <MapPin className="w-6 h-6 text-blue-600 dark:text-blue-400" />
        </div>
        <div className="text-left">
          <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
            {location}
          </p>
          <p className="font-bold text-zinc-900 dark:text-white">
            Agadir, Morocco
          </p>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "spring" as const, damping: 25, stiffness: 200, delay: 0.1 }}
        whileHover={{ scale: 1.02, y: -2 }}
        className="bg-white/50 dark:bg-zinc-900/50 backdrop-blur-md p-4 rounded-2xl border border-white/10 dark:border-white/5 ring-1 ring-inset ring-white/5 flex items-center justify-center gap-4 cursor-pointer"
      >
        <div className="p-3 bg-indigo-100 dark:bg-indigo-900/40 rounded-xl">
          <Clock className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
        </div>
        <div className="text-left">
          <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
            {hours}
          </p>
          <p className="font-bold text-zinc-900 dark:text-white">
            {hoursValue}
          </p>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "spring" as const, damping: 25, stiffness: 200, delay: 0.2 }}
        whileHover={{ scale: 1.02, y: -2 }}
        className="bg-white/50 dark:bg-zinc-900/50 backdrop-blur-md p-4 rounded-2xl border border-white/10 dark:border-white/5 ring-1 ring-inset ring-white/5 flex items-center justify-center gap-4 cursor-pointer"
      >
        <div className="p-3 bg-amber-100 dark:bg-amber-900/40 rounded-xl">
          <Star className="w-6 h-6 text-amber-600 dark:text-amber-400 fill-amber-600 dark:fill-amber-400" />
        </div>
        <div className="text-left">
          <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
            {rating}
          </p>
          <div className="flex items-center gap-1">
            <span className="font-bold text-zinc-900 dark:text-white">
              4.9/5
            </span>
            <div className="flex text-amber-500 text-xs">★★★★★</div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
