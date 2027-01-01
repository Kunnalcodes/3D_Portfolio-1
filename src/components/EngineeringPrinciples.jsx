import React from "react";
import { motion } from "framer-motion";
import { engineeringPrinciples } from "../constants";
import { ShieldCheck, Zap, BarChart2, CheckCircle, Cpu, RefreshCw } from "lucide-react";

const getPrincipleIcon = (index) => {
  switch (index) {
    case 0:
      return <ShieldCheck className='w-5 h-5 text-emerald-600' />;
    case 1:
      return <ShieldCheck className='w-5 h-5 text-pink-600' />;
    case 2:
      return <Zap className='w-5 h-5 text-emerald-600' />;
    case 3:
      return <BarChart2 className='w-5 h-5 text-pink-600' />;
    case 4:
      return <CheckCircle className='w-5 h-5 text-emerald-600' />;
    case 5:
      return <RefreshCw className='w-5 h-5 text-pink-600' />;
    default:
      return <Cpu className='w-5 h-5 text-emerald-600' />;
  }
};

const EngineeringPrinciples = () => {
  return (
    <section className='max-w-7xl mx-auto px-6 sm:px-12 py-24 relative z-10'>
      {/* Header */}
      <div className='max-w-3xl mb-14'>
        <p className='text-[11px] font-mono text-pink-600 font-semibold uppercase tracking-[0.2em] mb-2.5'>
          Core Tenets
        </p>
        <h2 className='text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight'>
          Things I <span className='text-emerald-gradient'>optimize for</span>.
        </h2>
        <p className='text-slate-600 text-base sm:text-lg mt-4 leading-relaxed'>
          Code is fleeting; architectural principles endure. These six tenets govern every line of code, infrastructure configuration, and schema I deploy.
        </p>
      </div>

      {/* Grid */}
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
        {engineeringPrinciples.map((item, index) => {
          const isPink = index % 2 === 1;
          return (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: index * 0.07 }}
              className='p-7 rounded-2xl obsidian-card border border-slate-200/80 hover:border-pink-300 transition-all flex flex-col justify-between group'
            >
              <div>
                <div className='flex items-center justify-between mb-4'>
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center group-hover:scale-105 transition-transform ${
                      isPink
                        ? "bg-pink-50 border border-pink-100"
                        : "bg-emerald-50 border border-emerald-100"
                    }`}
                  >
                    {getPrincipleIcon(index)}
                  </div>
                  <span className='text-[11px] font-mono text-slate-400'>0{index + 1}</span>
                </div>

                <span className={`text-xs font-mono font-semibold block mb-1 ${isPink ? "text-pink-600" : "text-emerald-700"}`}>
                  {item.tagline}
                </span>
                <h3 className='text-xl font-bold text-slate-900 mb-3'>
                  {item.title}
                </h3>
              </div>

              <p className='text-slate-600 text-sm leading-relaxed'>
                {item.description}
              </p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};

export default EngineeringPrinciples;
