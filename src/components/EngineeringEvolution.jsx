import React from "react";
import { motion } from "framer-motion";
import { evolutionPhases } from "../constants";
import { ArrowRight, CheckCircle2, GitCommit } from "lucide-react";

const EngineeringEvolution = () => {
  return (
    <section className='max-w-7xl mx-auto px-6 sm:px-12 py-20 relative z-10'>
      {/* Header */}
      <div className='max-w-3xl mb-14'>
        <div className='inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-xs font-mono font-semibold uppercase tracking-wider mb-3'>
          <span>Capability Progression</span>
        </div>
        <h2 className='text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight'>
          How I started building <span className='text-gray-500'>→</span> <span className='text-emerald-gradient'>how I build now</span>.
        </h2>
        <p className='text-secondary text-base sm:text-lg mt-4 leading-relaxed'>
          A progressive expansion of engineering depth—from frontend interfaces to distributed application layers, generative AI services, security validation, and production resilience.
        </p>
      </div>

      {/* Grid Timeline */}
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative'>
        {evolutionPhases.map((phase, index) => (
          <motion.div
            key={phase.phase}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.08 }}
            className='p-6 rounded-2xl obsidian-card border border-white/10 hover:border-emerald-500/40 transition-all flex flex-col justify-between group'
          >
            <div>
              <div className='flex items-center justify-between mb-4'>
                <span className='px-2.5 py-1 rounded bg-white/5 border border-white/10 text-xs font-mono font-semibold text-emerald-400'>
                  {phase.phase}
                </span>
                <span className='text-xs font-mono text-gray-500'>0{index + 1}/06</span>
              </div>

              <h3 className='text-xl font-bold text-white mb-2 group-hover:text-emerald-400 transition-colors'>
                {phase.title}
              </h3>

              <p className='text-gray-400 text-xs sm:text-sm leading-relaxed mb-5'>
                {phase.focus}
              </p>
            </div>

            <div className='pt-4 border-t border-white/10 flex flex-wrap gap-1.5'>
              {phase.technologies.map((t) => (
                <span
                  key={t}
                  className='text-[11px] font-mono px-2 py-0.5 rounded bg-[#161B2C] text-gray-300 border border-white/5'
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
