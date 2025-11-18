"use client";

import { TimelineStep } from "@/data/attackers";
import { motion } from "framer-motion";

interface TimelineProps {
  steps: TimelineStep[];
}

export default function Timeline({ steps }: TimelineProps) {
  return (
    <div className="space-y-6">
      {steps.map((step, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: index * 0.15, duration: 0.4 }}
          className="relative pl-8 pb-6 last:pb-0"
        >
          {/* Timeline connector */}
          {index < steps.length - 1 && (
            <div className="absolute left-[15px] top-8 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 to-blue-300"></div>
          )}
          
          {/* Timeline dot */}
          <div className="absolute left-0 top-1 w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center shadow-lg">
            <span className="text-white text-sm font-bold">{index + 1}</span>
          </div>
          
          {/* Timeline content */}
          <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 hover:bg-slate-100 transition-colors">
            <h3 className="text-lg font-semibold text-slate-800 mb-2">
              {step.phase}
            </h3>
            <p className="text-sm text-slate-700 leading-relaxed">
              {step.description}
            </p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
