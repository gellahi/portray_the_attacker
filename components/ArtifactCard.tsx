"use client";

import { Artifact } from "@/data/attackers";
import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";

interface ArtifactCardProps {
  artifact: Artifact;
  index: number;
}

export default function ArtifactCard({ artifact, index }: ArtifactCardProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.4 }}
      className="bg-white border border-slate-300 rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300"
    >
      <div className="relative h-48 bg-linear-to-br from-slate-100 to-slate-200 flex items-center justify-center">
        {!imageError ? (
          <Image
            src={artifact.imagePath}
            alt={artifact.imageAlt}
            fill
            className="object-cover"
            onError={() => setImageError(true)}
            unoptimized
          />
        ) : (
          <div className="text-center p-4">
            <div className="w-16 h-16 mx-auto mb-3 bg-slate-300 rounded-full flex items-center justify-center">
              <svg className="w-8 h-8 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <p className="text-xs text-slate-500 font-mono">
              {artifact.imagePath}
            </p>
          </div>
        )}
      </div>

      <div className="p-4">
        <h3 className="text-lg font-semibold text-slate-800 mb-2">
          {artifact.title}
        </h3>
        <p className="text-sm text-slate-600">{artifact.description}</p>
      </div>
    </motion.div>
  );
}
