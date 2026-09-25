import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { architecturePatterns } from "../constants";
import { Network, CheckCircle, AlertTriangle, Lightbulb, Code2, ArrowRight } from "lucide-react";

const ArchitectureLab = () => {
  const [selectedPattern, setSelectedPattern] = useState(architecturePatterns[2]); // Default to API-Driven

  return (
    <section id='engineering' className='max-w-7xl mx-auto px-6 sm:px-12 py-20 relative z-10'>
      {/* Section Header */}
      <div className='max-w-3xl mb-14'>
        <div className='inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-mono font-semibold uppercase tracking-wider mb-3'>
          <Network className='w-3.5 h-3.5' />
          <span>Signature Architecture Lab</span>
        </div>
        <h2 className='text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight'>
          Architecture is where software <span className='text-emerald-gradient'>becomes engineering</span>.
        </h2>
        <p className='text-secondary text-base sm:text-lg mt-4 leading-relaxed'>
          Every system demands an intentional architectural model. Here is how I evaluate structural patterns—understanding their trade-offs, scalability limits, and real-world applicability.
        </p>
      </div>

      {/* Interactive Pattern Selector Tabs */}
      <div className='grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 mb-8'>
        {architecturePatterns.map((pat) => {
          const isActive = selectedPattern.id === pat.id;
          return (
            <button
              key={pat.id}
              onClick={() => setSelectedPattern(pat)}
              className={`p-3 rounded-xl text-left border transition-all ${
                isActive
                  ? "bg-emerald-500/10 border-emerald-500/50 shadow-emerald-sm text-white"
                  : "bg-[#0D0F18]/80 border-white/5 text-gray-400 hover:text-white hover:border-white/20"
              }`}
            >
              <div className='text-[10px] font-mono text-gray-500 mb-1'>{pat.number}</div>
              <div className='text-xs font-bold truncate'>{pat.name}</div>
            </button>
          );
        })}
      </div>

      {/* Pattern Detailed Inspection Box */}
      <AnimatePresence mode='wait'>
        <motion.div
          key={selectedPattern.id}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -15 }}
          transition={{ duration: 0.3 }}
          className='p-8 rounded-3xl obsidian-card border border-white/15 space-y-8'
        >
          {/* Title & Flow */}
          <div className='flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-white/10'>
            <div>
              <span className='text-xs font-mono text-emerald-400 font-semibold uppercase tracking-wider'>
                Pattern {selectedPattern.number}
              </span>
              <h3 className='text-2xl sm:text-3xl font-black text-white mt-1'>
                {selectedPattern.name}
              </h3>
            </div>

            <div className='flex items-center gap-2 flex-wrap'>
              {selectedPattern.flow.map((step, idx) => (
                <React.Fragment key={step}>
                  <span className='px-3 py-1 rounded-md bg-white/5 border border-white/10 text-xs font-mono text-gray-300'>
                    {step}
                  </span>
                  {idx < selectedPattern.flow.length - 1 && (
                    <span className='text-gray-500 font-mono text-xs'>→</span>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* Diagram & Trade-offs Grid */}
          <div className='grid grid-cols-1 lg:grid-cols-12 gap-8 items-start'>
            {/* Diagram Panel */}
            <div className='lg:col-span-6 p-6 rounded-2xl bg-[#06070B] border border-white/10 font-mono'>
              <div className='flex items-center justify-between pb-3 mb-4 border-b border-white/5 text-xs text-gray-500'>
                <span>System Flow Representation</span>
                <span className='text-emerald-400 font-bold'>ASCII Diagram</span>
              </div>
              <pre className='text-xs sm:text-sm text-emerald-300 overflow-x-auto leading-relaxed whitespace-pre font-mono'>
                {selectedPattern.diagram}
              </pre>
            </div>

            {/* Analysis Panel */}
            <div className='lg:col-span-6 space-y-5 text-sm'>
              {/* When to use */}
              <div className='p-4 rounded-xl bg-white/5 border border-white/5'>
                <div className='flex items-center gap-2 text-xs font-mono font-semibold text-emerald-400 mb-1.5'>
                  <Lightbulb className='w-4 h-4' />
                  <span>When to Use</span>
                </div>
                <p className='text-gray-300 leading-relaxed text-xs sm:text-sm'>
                  {selectedPattern.whenToUse}
                </p>
              </div>

              {/* Problem Solved */}
              <div className='p-4 rounded-xl bg-white/5 border border-white/5'>
                <div className='flex items-center gap-2 text-xs font-mono font-semibold text-blue-400 mb-1.5'>
                  <CheckCircle className='w-4 h-4' />
                  <span>Problem Solved</span>
                </div>
                <p className='text-gray-300 leading-relaxed text-xs sm:text-sm'>
                  {selectedPattern.problemSolved}
                </p>
              </div>

              {/* Trade-offs */}
              <div className='p-4 rounded-xl bg-white/5 border border-white/5'>
                <div className='flex items-center gap-2 text-xs font-mono font-semibold text-amber-400 mb-1.5'>
                  <AlertTriangle className='w-4 h-4' />
                  <span>Architectural Trade-offs</span>
                </div>
                <p className='text-gray-300 leading-relaxed text-xs sm:text-sm'>
                  {selectedPattern.tradeoffs}
                </p>
              </div>

              {/* Concrete Example */}
              <div className='p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-between'>
                <span className='text-xs font-mono text-gray-400'>Implemented In:</span>
                <strong className='text-xs font-mono text-emerald-400'>{selectedPattern.exampleProject}</strong>
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </section>
  );
};

export default ArchitectureLab;
