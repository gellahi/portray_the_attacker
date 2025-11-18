"use client";

import { ReactNode } from "react";
import { motion } from "framer-motion";

interface BookShellProps {
  children: ReactNode;
  isOpen?: boolean;
}

export default function BookShell({ children, isOpen = true }: BookShellProps) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-100 via-slate-200 to-slate-300 p-4">
      <motion.div
        initial={{ scale: 0.9, opacity: 0, rotateY: -15 }}
        animate={{ 
          scale: 1, 
          opacity: 1, 
          rotateY: isOpen ? 0 : -15 
        }}
        transition={{ 
          duration: 0.7, 
          ease: "easeOut" 
        }}
        className="relative w-full max-w-6xl bg-white shadow-2xl rounded-lg overflow-hidden"
        style={{
          perspective: "1500px",
          transformStyle: "preserve-3d"
        }}
      >
        {/* Book spine shadow effect */}
        <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-slate-300/50 to-transparent pointer-events-none z-10"></div>
        
        {/* Book content */}
        <div className="relative min-h-[600px] p-8 md:p-12">
          {children}
        </div>

        {/* Book edge decoration */}
        <div className="absolute right-0 top-0 bottom-0 w-1 bg-gradient-to-b from-slate-200 via-slate-300 to-slate-200"></div>
      </motion.div>
    </div>
  );
}
