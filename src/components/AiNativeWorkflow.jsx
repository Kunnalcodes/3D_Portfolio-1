import React from "react";
import { motion } from "framer-motion";
import { aiNativeWorkflow } from "../constants";

const AiNativeWorkflow = () => {
  return (
    <section className='max-w-7xl mx-auto px-6 sm:px-12 py-24 relative z-10'>
      {/* Header */}
      <div className='max-w-3xl mb-14'>
        <p className='text-[11px] font-mono text-pink-600 font-semibold uppercase tracking-[0.2em] mb-2.5'>
          Applied Intelligence
        </p>
        <h2 className='text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight'>
          AI isn&apos;t a feature. <span className='text-emerald-gradient'>It&apos;s part of how I build</span>.
        </h2>
        <p className='text-slate-600 text-base sm:text-lg mt-4 leading-relaxed'>
          AI does not replace engineering judgment; it amplifies it. Here is how intelligence is woven into every stage of my software lifecycle from scoping to production deployment.
        </p>
      </div>

      {/* Flow Cards */}
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6'>
        {aiNativeWorkflow.map((item, idx) => (
          <motion.div
            key={item.step}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.3, delay: idx * 0.07 }}
            className='p-6 rounded-2xl obsidian-card border border-slate-200/80 hover:border-pink-300 transition-all flex flex-col justify-between'
          >
            <div>
              <span className='text-xs font-mono font-semibold text-pink-600 inline-block mb-3'>
                Step {item.step}
              </span>
              <h3 className='text-base font-bold text-slate-900 mb-2'>
                {item.name}
              </h3>
              <p className='text-xs sm:text-sm text-slate-600 leading-relaxed'>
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
