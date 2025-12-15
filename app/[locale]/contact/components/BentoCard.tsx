"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface BentoCardProps {
  children: ReactNode;
  className?: string;
  featured?: boolean;
}

export default function BentoCard({ children, className = "", featured = false }: BentoCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring" as const, damping: 25, stiffness: 200 }}
      whileHover={{ y: -4 }}
      className={`
        relative overflow-hidden
        ${featured ? "lg:col-span-8" : ""}
        ${className}
      `}
    >
      {children}
    </motion.div>
  );
}
