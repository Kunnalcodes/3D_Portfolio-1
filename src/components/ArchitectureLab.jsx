import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { architecturePatterns } from "../constants";
import { CheckCircle, AlertTriangle, Lightbulb } from "lucide-react";

const ArchitectureLab = () => {
  const [selectedPattern, setSelectedPattern] = useState(architecturePatterns[2]);

  return (
    <section id='engineering' className='max-w-7xl mx-auto px-6 sm:px-12 py-24 relative z-10'>
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.5 }}
        className='max-w-3xl mb-14'
      >
        <p className='text-[11px] font-mono text-violet-700 font-semibold uppercase tracking-[0.2em] mb-2.5'>
          Signature Architecture Lab
        </p>
        <h2 className='text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight'>
          Architecture is where software <span className='text-brand-gradient'>becomes engineering</span>.
        </h2>
        <p className='text-slate-600 text-base sm:text-lg mt-4 leading-relaxed'>
          Every system demands an intentional architectural model. Here is how I evaluate structural patterns, understanding their trade-offs, scalability limits, and real-world applicability.
        </p>
      </motion.div>

      {/* Interactive Pattern Selector Tabs */}
      <div className='grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 mb-8'>
        {architecturePatterns.map((pat, idx) => {
          const isActive = selectedPattern.id === pat.id;
          return (
            <motion.button
              key={pat.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              whileHover={{ y: -2 }}
              onClick={() => setSelectedPattern(pat)}
              className={`p-3.5 rounded-xl text-left border transition-all ${
                isActive
                  ? "bg-pink-50 border-pink-400 shadow-pink-sm text-slate-900"
                  : "bg-white border-slate-200 text-slate-600 hover:text-slate-900 hover:border-violet-200"
              }`}
            >
              <div className={`text-[10px] font-mono mb-1 ${isActive ? "text-pink-600 font-semibold" : "text-slate-400"}`}>
                {pat.number}
              </div>
              <div className='text-xs font-bold truncate'>{pat.name}</div>
            </motion.button>
          );
        })}
      </div>

      {/* Pattern Detailed Inspection Box */}
      <AnimatePresence mode='wait'>
        <motion.div
          key={selectedPattern.id}
          initial={{ opacity: 0, y: 18, scale: 0.99 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -12, scale: 0.99 }}
          transition={{ type: "spring", stiffness: 130, damping: 20 }}
          className='p-8 rounded-3xl obsidian-card border border-slate-200 space-y-8'
        >
          {/* Title & Flow */}
          <div className='flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-slate-100'>
            <div>
              <span className='text-xs font-mono text-pink-600 font-semibold uppercase tracking-wider'>
                Pattern {selectedPattern.number}
              </span>
              <h3 className='text-2xl sm:text-3xl font-black text-slate-900 mt-1'>
                {selectedPattern.name}
              </h3>
            </div>

            <div className='flex items-center gap-2 flex-wrap'>
              {selectedPattern.flow.map((step, idx) => (
                <React.Fragment key={step}>
                  <motion.span
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: idx * 0.08 }}
                    className='px-3 py-1 rounded-md bg-violet-50 border border-violet-200/70 text-xs font-mono text-violet-800'
                  >
                    {step}
                  </motion.span>
                  {idx < selectedPattern.flow.length - 1 && (
                    <span className='text-pink-400 font-mono text-xs'>→</span>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* Diagram & Trade-offs Grid */}
          <div className='grid grid-cols-1 lg:grid-cols-12 gap-8 items-start'>
            {/* Diagram Panel */}
            <div className='lg:col-span-6 p-6 rounded-2xl bg-slate-900 border border-slate-800 font-mono shadow-inner'>
              <div className='flex items-center justify-between pb-3 mb-4 border-b border-slate-800 text-xs text-slate-400'>
                <span>System Flow Representation</span>
                <span className='text-violet-400 font-bold'>Topology</span>
              </div>
              <pre className='text-xs sm:text-sm text-pink-200 overflow-x-auto leading-relaxed whitespace-pre font-mono'>
                {selectedPattern.diagram}
              </pre>
            </div>

            {/* Analysis Panel */}
            <div className='lg:col-span-6 space-y-4 text-sm'>
              <motion.div
                initial={{ opacity: 0, x: 14 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.35, delay: 0.05 }}
                className='p-4 rounded-xl bg-violet-50/70 border border-violet-100'
              >
                <div className='flex items-center gap-2 text-xs font-mono font-semibold text-violet-700 mb-1.5'>
                  <Lightbulb className='w-4 h-4' />
                  <span>When to Use</span>
                </div>
                <p className='text-slate-700 leading-relaxed text-xs sm:text-sm'>
                  {selectedPattern.whenToUse}
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 14 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.35, delay: 0.12 }}
                className='p-4 rounded-xl bg-pink-50/70 border border-pink-100'
              >
                <div className='flex items-center gap-2 text-xs font-mono font-semibold text-pink-700 mb-1.5'>
                  <CheckCircle className='w-4 h-4' />
                  <span>Problem Solved</span>
                </div>
                <p className='text-slate-700 leading-relaxed text-xs sm:text-sm'>
                  {selectedPattern.problemSolved}
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 14 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.35, delay: 0.19 }}
                className='p-4 rounded-xl bg-slate-50 border border-slate-200/80'
              >
                <div className='flex items-center gap-2 text-xs font-mono font-semibold text-slate-700 mb-1.5'>
                  <AlertTriangle className='w-4 h-4 text-pink-600' />
                  <span>Architectural Trade-offs</span>
                </div>
                <p className='text-slate-600 leading-relaxed text-xs sm:text-sm'>
                  {selectedPattern.tradeoffs}
                </p>
              </motion.div>

              <div className='p-3.5 rounded-xl bg-violet-50 border border-violet-200 flex items-center justify-between'>
                <span className='text-xs font-mono text-slate-600'>Implemented In:</span>
                <strong className='text-xs font-mono text-violet-800'>{selectedPattern.exampleProject}</strong>
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </section>
  );
};

export default ArchitectureLab;
