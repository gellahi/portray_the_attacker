"use client";

import { motion } from "framer-motion";

interface DefenderBoxProps {
  countermeasures: string[];
}

export default function DefenderBox({ countermeasures }: DefenderBoxProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, delay: 0.2 }}
      className="bg-linear-to-br from-green-50 to-emerald-50 border-2 border-green-300 rounded-lg p-6 shadow-lg"
    >
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
          </svg>
        </div>
        <h3 className="text-2xl font-bold text-green-900">
          Defender's Countermeasures
        </h3>
      </div>
      
      <ul className="space-y-3" role="list">
        {countermeasures.map((measure, index) => (
          <motion.li
            key={index}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 + index * 0.1, duration: 0.3 }}
            className="flex items-start gap-3 p-3 bg-white/70 rounded-lg border border-green-200"
          >
            <svg className="w-5 h-5 text-green-600 shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span className="text-sm text-slate-800 leading-relaxed flex-1">
              {measure}
            </span>
          </motion.li>
        ))}
      </ul>
      
      <div className="mt-4 p-3 bg-green-100 border border-green-300 rounded text-xs text-green-900">
        <strong>Note:</strong> These countermeasures are educational recommendations and should be adapted to specific organizational contexts with professional security guidance.
      </div>
    </motion.div>
  );
}
