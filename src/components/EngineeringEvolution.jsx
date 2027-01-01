import React from "react";
import { motion } from "framer-motion";
import { evolutionPhases } from "../constants";

const EngineeringEvolution = () => {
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
        <p className='text-[11px] font-mono text-pink-600 font-semibold uppercase tracking-[0.2em] mb-2.5'>
          Capability Progression
        </p>
        <h2 className='text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight'>
          How I started building <span className='text-pink-400'>→</span> <span className='text-brand-gradient'>how I build now</span>.
        </h2>
        <p className='text-slate-600 text-base sm:text-lg mt-4 leading-relaxed'>
          A progressive expansion of engineering depth from frontend interfaces to distributed application layers, generative AI services, security validation, and production resilience.
        </p>
      </motion.div>

      {/* Animated Progression Rail */}
      <div className='hidden lg:block relative mb-6 px-4'>
        <div className='h-[2px] w-full bg-violet-100 rounded-full overflow-hidden'>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 1.0, ease: "easeOut" }}
            className='h-full w-full bg-gradient-to-r from-pink-500 via-fuchsia-500 to-violet-600 origin-left'
          />
        </div>
      </div>

      {/* Sequential Story Grid Timeline */}
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative'>
        {evolutionPhases.map((phase, index) => (
          <motion.div
            key={phase.phase}
            initial={{ opacity: 0, x: -20, y: 18 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{
              type: "spring",
              stiffness: 110,
              damping: 18,
              delay: index * 0.11,
            }}
            whileHover={{ y: -5 }}
            className='relative p-6 rounded-2xl obsidian-card border border-slate-200/80 hover:border-violet-300 transition-colors flex flex-col justify-between group'
          >
            <div>
              <div className='flex items-center justify-between mb-4'>
                <div className='flex items-center gap-2'>
                  <span className='w-2 h-2 rounded-full bg-gradient-to-r from-pink-500 to-violet-600' />
                  <span className='text-xs font-mono font-semibold text-violet-700'>
                    {phase.phase}
                  </span>
                </div>
                <span className='text-xs font-mono text-slate-400 group-hover:text-pink-600 transition-colors'>
                  0{index + 1}/06
                </span>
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
                  className='text-[11px] font-mono px-2.5 py-0.5 rounded bg-violet-50/80 text-violet-800 border border-violet-100'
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
