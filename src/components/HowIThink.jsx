import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { reasoningScenarios } from "../constants";
import { CheckCircle2, ShieldAlert, Timer } from "lucide-react";

const HowIThink = () => {
  const [activeScenarioId, setActiveScenarioId] = useState(reasoningScenarios[0].id);
  const activeScenario = reasoningScenarios.find((s) => s.id === activeScenarioId);

  return (
    <section className='max-w-7xl mx-auto px-6 sm:px-12 py-24 relative z-10'>
      {/* Header */}
      <div className='max-w-3xl mb-14'>
        <p className='text-[11px] font-mono text-emerald-700 font-semibold uppercase tracking-[0.2em] mb-2.5'>
          Engineering Reasoning
        </p>
        <h2 className='text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight'>
          How I think when <span className='text-emerald-gradient'>production issues arise</span>.
        </h2>
        <p className='text-slate-600 text-base sm:text-lg mt-4 leading-relaxed'>
          Real engineering is not about blindly executing recipes; it is about applying systematic root-cause deduction, observable telemetry, and defensive decision-making.
        </p>
      </div>

      {/* Scenario Selector */}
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
                  ? "bg-pink-50 border-pink-400 text-slate-900 shadow-pink-sm"
                  : "bg-white border-slate-200 text-slate-600 hover:text-slate-900 hover:border-pink-200"
              }`}
            >
              <Icon className={`w-4 h-4 ${isActive ? "text-pink-600" : "text-slate-400"}`} />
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
          className='p-8 rounded-3xl obsidian-card border border-slate-200 space-y-6'
        >
          <div className='p-4 rounded-2xl bg-pink-50/60 border border-pink-100'>
            <span className='text-xs font-mono text-pink-600 uppercase tracking-wider block mb-1 font-semibold'>
              Engineering Problem Statement
            </span>
            <h3 className='text-lg sm:text-xl font-bold text-slate-900'>
              &ldquo;{activeScenario.question}&rdquo;
            </h3>
          </div>

          <div className='grid grid-cols-1 md:grid-cols-5 gap-4 pt-2'>
            {activeScenario.steps.map((st) => (
              <div
                key={st.step}
                className='p-5 rounded-2xl bg-white border border-slate-200/80 hover:border-emerald-300 transition-all flex flex-col justify-between space-y-3'
              >
                <div>
                  <div className='flex items-center justify-between mb-2'>
                    <span className='text-xs font-mono font-bold text-emerald-700'>
                      Step {st.step}
                    </span>
                    <CheckCircle2 className='w-3.5 h-3.5 text-pink-400' />
                  </div>
                  <h4 className='text-sm font-bold text-slate-900 leading-snug'>
                    {st.title}
                  </h4>
                </div>
                <p className='text-xs text-slate-600 leading-relaxed font-sans'>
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
