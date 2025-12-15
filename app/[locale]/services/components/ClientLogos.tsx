'use client';

import { motion } from 'framer-motion';

const CLIENTS = [
  "Banque Populaire",
  "Wafa Assurance",
  "Souss Agri Export",
  "TransSud Distribution",
  "Atlas Beach Resort",
  "Groupe Scolaire Excellence",
  "Coopérative Artisanale Souss",
  "BatiSud Construction",
  "Atlantique Pêche",
  "Cabinet Bennani",
  "Agadir Immo Prestige",
];

export function ClientLogos() {
  return (
    <section className="py-16 bg-zinc-50 dark:bg-zinc-900/30 border-y border-zinc-200 dark:border-zinc-800 overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 mb-10 text-center">
        <h3 className="text-sm font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-[0.2em]">
          Ils nous font confiance
        </h3>
      </div>
      
      <div className="flex relative items-center overflow-hidden">
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-zinc-50 to-transparent dark:from-zinc-950 z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-zinc-50 to-transparent dark:from-zinc-950 z-10" />
        
        <motion.div 
          className="flex whitespace-nowrap"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            repeat: Infinity,
            duration: 30,
            ease: "linear",
          }}
          style={{ width: "fit-content" }}
        >
          {[...CLIENTS, ...CLIENTS].map((client, index) => (
            <div 
              key={index} 
              className="mx-8 md:mx-12 text-xl md:text-2xl font-bold text-zinc-300 dark:text-zinc-700 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors cursor-default whitespace-nowrap"
            >
              {client}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
