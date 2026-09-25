import React from "react";
import { motion } from "framer-motion";
import { aiNativeWorkflow } from "../constants";
import { Sparkles, Cpu, Check, ArrowRight } from "lucide-react";

const AiNativeWorkflow = () => {
  return (
    <section className='max-w-7xl mx-auto px-6 sm:px-12 py-20 relative z-10'>
      {/* Header */}
      <div className='max-w-3xl mb-14'>
        <div className='inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-xs font-mono font-semibold uppercase tracking-wider mb-3'>
          <Sparkles className='w-3.5 h-3.5' />
          <span>Engineering Multiplier</span>
        </div>
        <h2 className='text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight'>
          AI isn't a feature. <span className='text-emerald-gradient'>It's part of how I build</span>.
        </h2>
        <p className='text-secondary text-base sm:text-lg mt-4 leading-relaxed'>
          AI does not replace engineering judgment—it amplifies it. Here is how intelligence is woven into every stage of my software lifecycle from scoping to production deployment.
        </p>
      </div>

      {/* Flow Cards */}
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6'>
        {aiNativeWorkflow.map((item, idx) => (
          <motion.div
            key={item.step}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: idx * 0.07 }}
            className='p-6 rounded-2xl obsidian-card border border-white/10 hover:border-purple-500/40 transition-all flex flex-col justify-between'
          >
            <div>
              <span className='px-2.5 py-1 rounded bg-white/5 border border-white/10 text-xs font-mono font-semibold text-purple-400 inline-block mb-4'>
                Step {item.step}
              </span>
              <h3 className='text-base font-bold text-white mb-2'>
                {item.name}
              </h3>
              <p className='text-xs sm:text-sm text-gray-400 leading-relaxed'>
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
