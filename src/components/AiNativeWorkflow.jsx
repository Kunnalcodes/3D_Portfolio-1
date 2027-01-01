import React from "react";
import { motion } from "framer-motion";
import { aiNativeWorkflow } from "../constants";

const AiNativeWorkflow = () => {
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
        <p className='text-[11px] font-mono text-violet-400 font-semibold uppercase tracking-[0.22em] mb-2.5'>
          Applied Intelligence
        </p>
        <h2 className='text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight'>
          AI isn&apos;t a feature. <span className='text-brand-gradient'>It&apos;s part of how I build</span>.
        </h2>
        <p className='text-slate-400 text-base sm:text-lg mt-4 leading-relaxed'>
          AI does not replace engineering judgment; it amplifies it. Here is how intelligence is woven into every stage of my software lifecycle from scoping to production deployment.
        </p>
      </motion.div>

      {/* Animated Pipeline Connector */}
      <div className='hidden lg:block relative mb-6 px-4'>
        <div className='h-[2px] w-full bg-white/10 rounded-full overflow-hidden'>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className='h-full w-full bg-gradient-to-r from-violet-500 to-emerald-400 origin-left'
          />
        </div>
      </div>

      {/* Flow Cards */}
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6'>
        {aiNativeWorkflow.map((item, idx) => (
          <motion.div
            key={item.step}
            initial={{ opacity: 0, x: -16, y: 16 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{
              type: "spring",
              stiffness: 115,
              damping: 18,
              delay: idx * 0.1,
            }}
            whileHover={{ y: -5 }}
            className='p-6 rounded-2xl obsidian-card border border-white/10 hover:border-violet-400/50 transition-colors flex flex-col justify-between group'
          >
            <div>
              <div className='flex items-center justify-between mb-3'>
                <span className='text-xs font-mono font-semibold text-violet-400'>
                  Step {item.step}
                </span>
                <span className='w-2 h-2 rounded-full bg-emerald-400/70 group-hover:bg-violet-400 transition-colors' />
              </div>
              <h3 className='text-base font-bold text-white mb-2 group-hover:text-emerald-300 transition-colors'>
                {item.name}
              </h3>
              <p className='text-xs sm:text-sm text-slate-400 leading-relaxed'>
                {item.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default AiNativeWorkflow;
