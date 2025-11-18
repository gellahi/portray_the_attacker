"use client";

import { AttackerProfile } from "@/data/attackers";
import { motion } from "framer-motion";
import ArtifactCard from "./ArtifactCard";
import Timeline from "./Timeline";
import SimulationPanel from "./SimulationPanel";
import DefenderBox from "./DefenderBox";
import { useState } from "react";

interface AttackerPageProps {
  attacker: AttackerProfile;
  onBack: () => void;
}

export default function AttackerPage({ attacker, onBack }: AttackerPageProps) {
  const [showNarration, setShowNarration] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      transition={{ duration: 0.5 }}
      className="max-w-6xl mx-auto"
    >
      {/* Header */}
      <div className="mb-8">
        <button
          onClick={onBack}
          className="mb-4 flex items-center gap-2 text-slate-600 hover:text-slate-800 transition-colors focus:outline-none focus:ring-4 focus:ring-blue-400 focus:ring-offset-2 rounded px-2 py-1"
          aria-label="Back to table of contents"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          <span className="font-medium">Back to Contents</span>
        </button>

        <motion.h1
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-bold text-slate-800 mb-3"
        >
          {attacker.displayName}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="text-lg text-slate-600 italic mb-6"
        >
          {attacker.oneLineCue}
        </motion.p>

        <div className="flex gap-3">
          <button
            onClick={() => setShowNarration(true)}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors focus:outline-none focus:ring-4 focus:ring-blue-400 focus:ring-offset-2"
            aria-label="Open narration modal"
          >
            📖 Read Narration
          </button>
        </div>
      </div>

      {/* Key Characteristics Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="grid md:grid-cols-2 gap-6 mb-8"
      >
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-5">
          <h3 className="text-lg font-semibold text-blue-900 mb-2 flex items-center gap-2">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
              <path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" clipRule="evenodd" />
            </svg>
            Motive
          </h3>
          <p className="text-sm text-slate-700">{attacker.motive}</p>
        </div>

        <div className="bg-purple-50 border border-purple-200 rounded-lg p-5">
          <h3 className="text-lg font-semibold text-purple-900 mb-2 flex items-center gap-2">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M3 3a1 1 0 000 2v8a2 2 0 002 2h2.586l-1.293 1.293a1 1 0 101.414 1.414L10 15.414l2.293 2.293a1 1 0 001.414-1.414L12.414 15H15a2 2 0 002-2V5a1 1 0 100-2H3zm11.707 4.707a1 1 0 00-1.414-1.414L10 9.586 8.707 8.293a1 1 0 00-1.414 0l-2 2a1 1 0 101.414 1.414L8 10.414l1.293 1.293a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            Tactics
          </h3>
          <p className="text-sm text-slate-700">{attacker.tactics}</p>
        </div>

        <div className="bg-orange-50 border border-orange-200 rounded-lg p-5">
          <h3 className="text-lg font-semibold text-orange-900 mb-2 flex items-center gap-2">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M12.395 2.553a1 1 0 00-1.45-.385c-.345.23-.614.558-.822.88-.214.33-.403.713-.57 1.116-.334.804-.614 1.768-.84 2.734a31.365 31.365 0 00-.613 3.58 2.64 2.64 0 01-.945-1.067c-.328-.68-.398-1.534-.398-2.654A1 1 0 005.05 6.05 6.981 6.981 0 003 11a7 7 0 1011.95-4.95c-.592-.591-.98-.985-1.348-1.467-.363-.476-.724-1.063-1.207-2.03zM12.12 15.12A3 3 0 017 13s.879.5 2.5.5c0-1 .5-4 1.25-4.5.5 1 .786 1.293 1.371 1.879A2.99 2.99 0 0113 13a2.99 2.99 0 01-.879 2.121z" clipRule="evenodd" />
            </svg>
            Targets
          </h3>
          <p className="text-sm text-slate-700">{attacker.targets}</p>
        </div>

        <div className="bg-red-50 border border-red-200 rounded-lg p-5">
          <h3 className="text-lg font-semibold text-red-900 mb-2 flex items-center gap-2">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
            Impact
          </h3>
          <p className="text-sm text-slate-700">{attacker.impact}</p>
        </div>
      </motion.div>

      {/* Artifacts Section */}
      <section className="mb-8" aria-labelledby="artifacts-heading">
        <h2 id="artifacts-heading" className="text-2xl font-bold text-slate-800 mb-4">
          Mock Artifacts
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          {attacker.artifacts.map((artifact, index) => (
            <ArtifactCard key={index} artifact={artifact} index={index} />
          ))}
        </div>
      </section>

      {/* Timeline Section */}
      <section className="mb-8" aria-labelledby="timeline-heading">
        <h2 id="timeline-heading" className="text-2xl font-bold text-slate-800 mb-4">
          Attack Timeline
        </h2>
        <Timeline steps={attacker.timeline} />
      </section>

      {/* Simulation Panel */}
      <section className="mb-8" aria-labelledby="simulation-heading">
        <h2 id="simulation-heading" className="text-2xl font-bold text-slate-800 mb-4">
          Interactive Simulation
        </h2>
        <SimulationPanel config={attacker.simulationConfig} attackerId={attacker.id} />
      </section>

      {/* Defender Countermeasures */}
      <section className="mb-8" aria-labelledby="countermeasures-heading">
        <h2 id="countermeasures-heading" className="text-2xl font-bold text-slate-800 mb-4">
          Defense Strategy
        </h2>
        <DefenderBox countermeasures={attacker.defenderCountermeasures} />
      </section>

      {/* Narration Modal */}
      {showNarration && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4"
          onClick={() => setShowNarration(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="narration-title"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="bg-white rounded-lg shadow-2xl max-w-3xl w-full max-h-[80vh] overflow-auto p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-start mb-4">
              <h2 id="narration-title" className="text-3xl font-bold text-slate-800">
                Detailed Narration
              </h2>
              <button
                onClick={() => setShowNarration(false)}
                className="text-slate-400 hover:text-slate-600 focus:outline-none focus:ring-4 focus:ring-blue-400 rounded"
                aria-label="Close narration modal"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="prose prose-slate max-w-none">
              <p className="text-slate-700 leading-relaxed mb-6">
                {attacker.narration}
              </p>

              <div className="bg-slate-100 border-l-4 border-slate-600 p-6 rounded">
                <p className="text-lg font-semibold text-slate-800 italic">
                  "{attacker.declaration}"
                </p>
              </div>
            </div>

            <div className="mt-6 flex justify-end">
              <button
                onClick={() => setShowNarration(false)}
                className="px-6 py-2 bg-slate-600 text-white rounded-lg hover:bg-slate-700 transition-colors focus:outline-none focus:ring-4 focus:ring-slate-400 focus:ring-offset-2"
              >
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </motion.div>
  );
}
