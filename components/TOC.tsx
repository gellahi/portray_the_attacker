"use client";

import { motion } from "framer-motion";
import { attackers } from "@/data/attackers";

interface TOCProps {
  onSelectAttacker: (id: string) => void;
}

export default function TOC({ onSelectAttacker }: TOCProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { 
      opacity: 1, 
      x: 0,
      transition: { duration: 0.4 }
    }
  };

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="max-w-3xl mx-auto"
    >
      <motion.h1 
        variants={itemVariants}
        className="text-4xl md:text-5xl font-bold text-slate-800 mb-4 text-center"
      >
        Portray The Attacker
      </motion.h1>
      
      <motion.p 
        variants={itemVariants}
        className="text-lg text-slate-600 mb-12 text-center"
      >
        An educational exploration of threat actor profiles, tactics, and defenses
      </motion.p>

      <motion.div variants={itemVariants}>
        <h2 className="text-2xl font-semibold text-slate-700 mb-6 border-b-2 border-slate-300 pb-2">
          Table of Contents
        </h2>
      </motion.div>

      <nav aria-label="Attacker profiles navigation">
        <ul className="space-y-3">
          {attackers.map((attacker, index) => (
            <motion.li
              key={attacker.id}
              variants={itemVariants}
            >
              <button
                onClick={() => onSelectAttacker(attacker.id)}
                className="w-full text-left p-4 rounded-lg bg-slate-50 hover:bg-slate-100 border border-slate-200 transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-blue-400 focus:ring-offset-2 group"
                aria-label={`View ${attacker.displayName} profile`}
              >
                <div className="flex items-start gap-4">
                  <span className="text-2xl font-bold text-slate-400 group-hover:text-blue-500 transition-colors">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-slate-800 group-hover:text-blue-600 transition-colors mb-1">
                      {attacker.displayName}
                    </h3>
                    <p className="text-sm text-slate-600 line-clamp-2">
                      {attacker.oneLineCue}
                    </p>
                  </div>
                  <svg 
                    className="w-6 h-6 text-slate-400 group-hover:text-blue-500 group-hover:translate-x-1 transition-all" 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </button>
            </motion.li>
          ))}
        </ul>
      </nav>

      <motion.div 
        variants={itemVariants}
        className="mt-12 p-6 bg-blue-50 border border-blue-200 rounded-lg"
      >
        <h3 className="text-lg font-semibold text-blue-900 mb-2">
          📚 Educational Purpose
        </h3>
        <p className="text-sm text-blue-800">
          All content is fictional and for educational demonstration only. No real attacks, tools, or exploitation methods are described. Images are placeholders requiring AI generation.
        </p>
      </motion.div>
    </motion.div>
  );
}
