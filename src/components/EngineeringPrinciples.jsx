import React from "react";
import { motion } from "framer-motion";
import { engineeringPrinciples } from "../constants";
import { ShieldCheck, Zap, BarChart2, CheckCircle, Cpu, RefreshCw } from "lucide-react";

const getPrincipleIcon = (index) => {
  switch (index) {
    case 0:
      return <ShieldCheck className='w-5 h-5 text-emerald-400' />;
    case 1:
      return <ShieldCheck className='w-5 h-5 text-blue-400' />;
    case 2:
      return <Zap className='w-5 h-5 text-amber-400' />;
    case 3:
      return <BarChart2 className='w-5 h-5 text-purple-400' />;
    case 4:
      return <CheckCircle className='w-5 h-5 text-emerald-400' />;
    case 5:
      return <RefreshCw className='w-5 h-5 text-blue-400' />;
    default:
      return <Cpu className='w-5 h-5 text-emerald-400' />;
  }
};

const EngineeringPrinciples = () => {
  return (
    <section className='max-w-7xl mx-auto px-6 sm:px-12 py-20 relative z-10'>
      {/* Header */}
      <div className='max-w-3xl mb-14'>
        <div className='inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono font-semibold uppercase tracking-wider mb-3'>
          <span>Core Tenets</span>
        </div>
        <h2 className='text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight'>
          Things I <span className='text-emerald-gradient'>optimize for</span>.
        </h2>
        <p className='text-secondary text-base sm:text-lg mt-4 leading-relaxed'>
          Code is fleeting; architectural principles endure. These six tenets govern every line of code, infrastructure configuration, and schema I deploy.
        </p>
      </div>

      {/* Grid */}
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
        {engineeringPrinciples.map((item, index) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.08 }}
            className='p-7 rounded-2xl obsidian-card border border-white/10 hover:border-emerald-500/40 transition-all flex flex-col justify-between group'
          >
            <div>
              <div className='flex items-center justify-between mb-4'>
                <div className='w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:scale-105 transition-transform'>
                  {getPrincipleIcon(index)}
                </div>
                <span className='text-[10px] font-mono text-gray-500'>0{index + 1}</span>
              </div>

              <span className='text-xs font-mono text-emerald-400 font-semibold block mb-1'>
                {item.tagline}
              </span>
              <h3 className='text-xl font-bold text-white mb-3'>
                {item.title}
              </h3>
            </div>

            <p className='text-gray-400 text-sm leading-relaxed'>
              {item.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default EngineeringPrinciples;
