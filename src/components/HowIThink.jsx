import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { reasoningScenarios } from "../constants";
import { CheckCircle2, ShieldAlert, Timer, ArrowRight } from "lucide-react";

const HowIThink = () => {
  const [activeScenarioId, setActiveScenarioId] = useState(reasoningScenarios[0].id);
  const activeScenario = reasoningScenarios.find((s) => s.id === activeScenarioId);

  return (
    <section className='max-w-7xl mx-auto px-6 sm:px-12 py-24 relative z-10'>
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.5 }}
        className='max-w-3xl mb-14'
      >
        <p className='text-[11px] font-mono text-emerald-400 font-semibold uppercase tracking-[0.22em] mb-2.5'>
          Engineering Reasoning
        </p>
        <h2 className='text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight'>
          How I think when <span className='text-brand-gradient'>production issues arise</span>.
        </h2>
        <p className='text-slate-400 text-base sm:text-lg mt-4 leading-relaxed'>
          Real engineering is not about blindly executing recipes; it is about applying systematic root-cause deduction, observable telemetry, and defensive decision-making.
        </p>
      </motion.div>

      {/* Scenario Selector */}
      <div className='flex flex-wrap gap-3 mb-8'>
        {reasoningScenarios.map((scen) => {
          const isActive = scen.id === activeScenarioId;
          const isVuln = scen.id.includes("vulnerability");
          const Icon = isVuln ? ShieldAlert : Timer;

          return (
            <motion.button
              key={scen.id}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setActiveScenarioId(scen.id)}
              className={`px-5 py-3 rounded-2xl border text-xs sm:text-sm font-semibold transition-all flex items-center gap-2.5 ${
                isActive
                  ? "bg-emerald-500/15 border-emerald-400/70 text-white shadow-emerald-sm"
                  : "bg-[#0D101B] border-white/10 text-slate-400 hover:text-white hover:border-white/25"
              }`}
            >
              <Icon className={`w-4 h-4 ${isActive ? "text-emerald-400" : "text-slate-500"}`} />
              <span className='line-clamp-1'>{scen.question}</span>
            </motion.button>
          );
        })}
      </div>

      {/* Interactive Step-by-Step Diagnostic Story */}
      <AnimatePresence mode='wait'>
        <motion.div
          key={activeScenario.id}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.3 }}
          className='p-8 rounded-3xl obsidian-card border border-white/10 space-y-6'
        >
          <div className='p-4 rounded-2xl bg-[#06070B] border border-white/10'>
            <span className='text-xs font-mono text-emerald-400 uppercase tracking-wider block mb-1 font-semibold'>
              Engineering Problem Statement
            </span>
            <h3 className='text-lg sm:text-xl font-bold text-white'>
              &ldquo;{activeScenario.question}&rdquo;
            </h3>
          </div>

          {/* Connected 1 -> 5 Sequence */}
          <div className='relative pt-2'>
            <div className='grid grid-cols-1 md:grid-cols-5 gap-4'>
              {activeScenario.steps.map((st, idx) => (
                <motion.div
                  key={st.step}
                  initial={{ opacity: 0, x: -16, y: 12 }}
                  animate={{ opacity: 1, x: 0, y: 0 }}
                  transition={{
                    type: "spring",
                    stiffness: 120,
                    damping: 18,
                    delay: idx * 0.1,
                  }}
                  whileHover={{ y: -4 }}
                  className='relative p-5 rounded-2xl bg-[#111422]/90 border border-white/10 hover:border-emerald-400/50 transition-colors flex flex-col justify-between space-y-3 group'
                >
                  <div>
                    <div className='flex items-center justify-between mb-2'>
                      <span className='text-xs font-mono font-bold text-emerald-400'>
                        Step {st.step}
                      </span>
                      {idx < activeScenario.steps.length - 1 ? (
                        <ArrowRight className='w-3.5 h-3.5 text-slate-500 hidden md:block group-hover:text-emerald-400 group-hover:translate-x-0.5 transition-all' />
                      ) : (
                        <CheckCircle2 className='w-3.5 h-3.5 text-emerald-400' />
                      )}
                    </div>
                    <h4 className='text-sm font-bold text-white leading-snug group-hover:text-emerald-300 transition-colors'>
                      {st.title}
                    </h4>
                  </div>
                  <p className='text-xs text-slate-400 leading-relaxed font-sans'>
                    {st.detail}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </section>
  );
};

export default HowIThink;
