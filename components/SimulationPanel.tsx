"use client";

import { SimulationConfig } from "@/data/attackers";
import { motion } from "framer-motion";
import { useState } from "react";

interface SimulationPanelProps {
  config: SimulationConfig;
  attackerId: string;
}

export default function SimulationPanel({ config, attackerId }: SimulationPanelProps) {
  const [isRunning, setIsRunning] = useState(false);

  const startSimulation = () => {
    setIsRunning(true);
    setTimeout(() => setIsRunning(false), 3000);
  };

  const renderSimulation = () => {
    switch (config.type) {
      case "banner-takeover":
        return (
          <div className="relative h-48 bg-slate-100 border border-slate-300 rounded overflow-hidden">
            <div className="absolute inset-0 flex items-center justify-center text-slate-400">
              Original Website Content
            </div>
            {isRunning && (
              <motion.div
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ duration: 2, ease: "easeOut" }}
                className="absolute inset-0 bg-red-600 flex items-center justify-center text-white text-2xl font-bold"
              >
                [PROTEST MESSAGE]
              </motion.div>
            )}
          </div>
        );
      
      case "ransomware-encryption":
        return (
          <div className="space-y-2">
            {["Document1.pdf", "Photo.jpg", "Spreadsheet.xlsx", "Report.docx"].map((file, i) => (
              <motion.div
                key={file}
                className="flex items-center gap-3 p-3 bg-slate-100 rounded border border-slate-300"
              >
                <span className="text-sm flex-1">{file}</span>
                {isRunning && (
                  <motion.span
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.4, duration: 0.3 }}
                    className="text-xs font-bold text-red-600"
                  >
                    ENCRYPTED
                  </motion.span>
                )}
              </motion.div>
            ))}
          </div>
        );
      
      case "data-exfiltration":
        return (
          <div className="relative h-48 bg-slate-100 border border-slate-300 rounded overflow-hidden p-4">
            <div className="text-sm text-slate-600 mb-2">File Transfer Monitor</div>
            {isRunning && (
              <motion.div
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 2.5, ease: "linear" }}
                className="h-4 bg-blue-500 rounded-full"
              />
            )}
            {isRunning && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                className="mt-2 text-xs text-slate-700"
              >
                Transferring: confidential_data.zip → USB Drive
              </motion.div>
            )}
          </div>
        );
      
      case "infrastructure-disruption":
        return (
          <div className="grid grid-cols-3 gap-2">
            {[1, 2, 3, 4, 5, 6].map((zone) => (
              <motion.div
                key={zone}
                className="h-16 bg-green-500 rounded flex items-center justify-center text-white text-xs font-bold"
                animate={isRunning ? {
                  backgroundColor: ["#22c55e", "#ef4444", "#22c55e"],
                  transition: { duration: 2, delay: zone * 0.2 }
                } : {}}
              >
                Zone {zone}
              </motion.div>
            ))}
          </div>
        );
      
      case "port-scanning":
        return (
          <div className="font-mono text-xs space-y-1 bg-black text-green-400 p-4 rounded h-48 overflow-auto">
            {isRunning ? (
              <>
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
                  Scanning 192.168.1.100...
                </motion.div>
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
                  Port 22: OPEN (SSH)
                </motion.div>
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}>
                  Port 80: OPEN (HTTP)
                </motion.div>
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1 }}>
                  Port 443: OPEN (HTTPS)
                </motion.div>
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4 }}>
                  Port 3306: OPEN (MySQL)
                </motion.div>
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.7 }}>
                  Scan complete.
                </motion.div>
              </>
            ) : (
              <div className="text-slate-500">Ready to scan...</div>
            )}
          </div>
        );
      
      case "apt-timeline":
        return (
          <div className="relative h-48 bg-slate-900 rounded p-4 overflow-hidden">
            <div className="text-green-400 text-xs font-mono mb-3">APT Activity Timeline</div>
            <div className="relative h-2 bg-slate-700 rounded-full">
              {isRunning && (
                <>
                  <motion.div
                    initial={{ left: "0%" }}
                    animate={{ left: "30%" }}
                    transition={{ duration: 1 }}
                    className="absolute top-0 w-2 h-2 bg-yellow-500 rounded-full"
                  />
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.5 }}
                    className="absolute top-4 left-[30%] text-xs text-yellow-400"
                  >
                    Exfiltration Event
                  </motion.div>
                </>
              )}
            </div>
          </div>
        );
      
      default:
        return (
          <div className="h-48 bg-slate-100 rounded flex items-center justify-center text-slate-500">
            Simulation: {config.type}
          </div>
        );
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.3 }}
      className="bg-white border-2 border-purple-300 rounded-lg p-6 shadow-lg"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-purple-500 rounded-full flex items-center justify-center">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div>
            <h3 className="text-xl font-bold text-slate-800">
              Interactive Simulation
            </h3>
            <p className="text-sm text-slate-600">
              {config.description}
            </p>
          </div>
        </div>
        
        <button
          onClick={startSimulation}
          disabled={isRunning}
          className="px-6 py-2 bg-purple-600 text-white rounded-lg font-medium hover:bg-purple-700 disabled:bg-slate-400 disabled:cursor-not-allowed transition-colors focus:outline-none focus:ring-4 focus:ring-purple-400 focus:ring-offset-2"
          aria-label="Run simulation"
        >
          {isRunning ? "Running..." : "Run"}
        </button>
      </div>
      
      <div className="mt-4">
        {renderSimulation()}
      </div>
      
      <div className="mt-4 p-3 bg-purple-50 border border-purple-200 rounded text-xs text-purple-900">
        <strong>⚠️ Educational Only:</strong> This is a harmless visual animation for demonstration purposes. No actual attacks or exploits are executed.
      </div>
    </motion.div>
  );
}
