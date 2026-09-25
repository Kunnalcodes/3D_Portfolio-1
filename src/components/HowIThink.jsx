import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { reasoningScenarios } from "../constants";
import { HelpCircle, ChevronRight, CheckCircle2, ShieldAlert, Timer } from "lucide-react";

const HowIThink = () => {
  const [activeScenarioId, setActiveScenarioId] = useState(reasoningScenarios[0].id);
  const activeScenario = reasoningScenarios.find((s) => s.id === activeScenarioId);

  return (
    <section className='max-w-7xl mx-auto px-6 sm:px-12 py-20 relative z-10'>
      {/* Header */}
      <div className='max-w-3xl mb-14'>
        <div className='inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono font-semibold uppercase tracking-wider mb-3'>
          <HelpCircle className='w-3.5 h-3.5' />
          <span>Engineering Reasoning</span>
        </div>
        <h2 className='text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight'>
          How I think when <span className='text-emerald-gradient'>production issues arise</span>.
        </h2>
        <p className='text-secondary text-base sm:text-lg mt-4 leading-relaxed'>
          Real engineering is not about blindly executing recipes; it is about applying systematic root-cause deduction, observable telemetry, and defensive decision-making.
        </p>
      </div>

      {/* Scenario Selector Pills */}
      <div className='flex flex-wrap gap-3 mb-8'>
        {reasoningScenarios.map((scen) => {
          const isActive = scen.id === activeScenarioId;
          const isVuln = scen.id.includes("vulnerability");
          const Icon = isVuln ? ShieldAlert : Timer;

          return (
            <button
              key={scen.id}
              onClick={() => setActiveScenarioId(scen.id)}
              className={`px-5 py-3 rounded-2xl border text-xs sm:text-sm font-semibold transition-all flex items-center gap-2.5 ${
                isActive
                  ? "bg-emerald-500/15 border-emerald-500 text-white shadow-emerald-sm"
                  : "bg-[#0D0F18]/70 border-white/10 text-gray-400 hover:text-white hover:border-white/20"
              }`}
            >
              <Icon className={`w-4 h-4 ${isActive ? "text-emerald-400" : "text-gray-500"}`} />
              <span className='line-clamp-1'>{scen.question}</span>
            </button>
          );
        })}
      </div>

      {/* Interactive Step-by-Step Breakdown */}
      <AnimatePresence mode='wait'>
        <motion.div
          key={activeScenario.id}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -15 }}
          transition={{ duration: 0.3 }}
          className='p-8 rounded-3xl obsidian-card border border-white/15 space-y-6'
        >
          <div className='p-4 rounded-2xl bg-[#06070B] border border-white/10'>
            <span className='text-xs font-mono text-emerald-400 uppercase tracking-wider block mb-1'>
              Engineering Problem Statement
            </span>
            <h3 className='text-lg sm:text-xl font-bold text-white'>
              "{activeScenario.question}"
            </h3>
          </div>

          <div className='grid grid-cols-1 md:grid-cols-5 gap-4 pt-2'>
            {activeScenario.steps.map((st, i) => (
              <div
                key={st.step}
                className='p-5 rounded-2xl bg-[#121522]/80 border border-white/5 hover:border-emerald-500/30 transition-all flex flex-col justify-between space-y-3'
              >
                <div>
                  <div className='flex items-center justify-between mb-2'>
                    <span className='text-xs font-mono font-bold text-emerald-400'>
                      Step {st.step}
                    </span>
                    <CheckCircle2 className='w-3.5 h-3.5 text-gray-500' />
                  </div>
                  <h4 className='text-sm font-bold text-white leading-snug'>
                    {st.title}
                  </h4>
                </div>
                <p className='text-xs text-gray-400 leading-relaxed font-sans'>
                  {st.detail}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </section>
  );
};

export default HowIThink;
