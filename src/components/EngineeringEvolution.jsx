import React from "react";
import { motion } from "framer-motion";
import { evolutionPhases } from "../constants";

const EngineeringEvolution = () => {
  return (
    <section className='max-w-7xl mx-auto px-6 sm:px-12 py-24 relative z-10'>
      {/* Header */}
      <div className='max-w-3xl mb-14'>
        <p className='text-[11px] font-mono text-pink-600 font-semibold uppercase tracking-[0.2em] mb-2.5'>
          Capability Progression
        </p>
        <h2 className='text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight'>
          How I started building <span className='text-pink-400'>→</span> <span className='text-emerald-gradient'>how I build now</span>.
        </h2>
        <p className='text-slate-600 text-base sm:text-lg mt-4 leading-relaxed'>
          A progressive expansion of engineering depth from frontend interfaces to distributed application layers, generative AI services, security validation, and production resilience.
        </p>
      </div>

      {/* Grid Timeline */}
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative'>
        {evolutionPhases.map((phase, index) => (
          <motion.div
            key={phase.phase}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.4, delay: index * 0.08 }}
            className='p-6 rounded-2xl obsidian-card border border-slate-200/80 hover:border-emerald-300 transition-all flex flex-col justify-between group'
          >
            <div>
              <div className='flex items-center justify-between mb-4'>
                <span className='text-xs font-mono font-semibold text-emerald-700'>
                  {phase.phase}
                </span>
                <span className='text-xs font-mono text-slate-400'>0{index + 1}/06</span>
              </div>

              <h3 className='text-xl font-bold text-slate-900 mb-2 group-hover:text-pink-600 transition-colors'>
                {phase.title}
              </h3>

              <p className='text-slate-600 text-xs sm:text-sm leading-relaxed mb-5'>
                {phase.focus}
              </p>
            </div>

            <div className='pt-4 border-t border-slate-100 flex flex-wrap gap-1.5'>
              {phase.technologies.map((t) => (
                <span
                  key={t}
                  className='text-[11px] font-mono px-2.5 py-0.5 rounded bg-emerald-50/70 text-emerald-800 border border-emerald-100'
                >
                  {t}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default EngineeringEvolution;
