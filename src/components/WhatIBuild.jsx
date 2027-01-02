import React from "react";
import { motion } from "framer-motion";
import { capabilities } from "../constants";
import { Layers, Bot, Cloud, ShieldCheck } from "lucide-react";
import WorkVideoShowcase from "./WorkVideoShowcase";

const getIcon = (id) => {
  switch (id) {
    case "fullstack":
      return <Layers className='w-5 h-5 text-emerald-400' />;
    case "ai":
      return <Bot className='w-5 h-5 text-violet-400' />;
    case "cloud":
      return <Cloud className='w-5 h-5 text-blue-400' />;
    case "security":
      return <ShieldCheck className='w-5 h-5 text-emerald-400' />;
    default:
      return <Layers className='w-5 h-5 text-emerald-400' />;
  }
};

const WhatIBuild = () => {
  return (
    <section id='disciplines' className='max-w-7xl mx-auto px-6 sm:px-12 py-24 relative z-10'>
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.5 }}
        className='max-w-3xl mb-14'
      >
        <p className='text-[11px] font-mono text-emerald-400 font-semibold uppercase tracking-[0.22em] mb-2.5'>
          Disciplines &amp; Scope
        </p>
        <h2 className='text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight'>
          Software at the intersection of <span className='text-brand-gradient'>four disciplines</span>.
        </h2>
        <p className='text-slate-400 text-base sm:text-lg mt-4 leading-relaxed'>
          Every system I design integrates full-stack product engineering, intelligence via AI services, resilient cloud infrastructure, and security validation from day one.
        </p>
      </motion.div>

      {/* 4 Cards Grid: Converging Story Choreography */}
      <div className='relative'>
        <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
          {capabilities.map((item, index) => {
            const isViolet = index % 2 === 1;
            const isLeft = index % 2 === 0;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: isLeft ? -28 : 28, y: 18 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  type: "spring",
                  stiffness: 110,
                  damping: 18,
                  delay: index * 0.1,
                }}
                whileHover={{ y: -5 }}
                className={`relative p-8 rounded-2xl obsidian-card border border-white/10 transition-colors duration-300 flex flex-col justify-between group overflow-hidden ${
                  isViolet ? "hover:border-violet-400/50" : "hover:border-emerald-400/50"
                }`}
              >
                {/* Animated top story bar */}
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
                  className={`absolute top-0 left-0 right-0 h-[2.5px] origin-left ${
                    isViolet
                      ? "bg-gradient-to-r from-violet-500 to-emerald-400"
                      : "bg-gradient-to-r from-emerald-400 to-violet-500"
                  }`}
                />

                <div>
                  <div className='flex items-center justify-between mb-6'>
                    <div className='flex items-center gap-3.5'>
                      <div
                        className={`w-12 h-12 rounded-xl flex items-center justify-center group-hover:scale-105 transition-transform ${
                          isViolet
                            ? "bg-violet-500/10 border border-violet-500/25"
                            : "bg-emerald-500/10 border border-emerald-500/25"
                        }`}
                      >
                        {getIcon(item.id)}
                      </div>
                      <div>
                        <span className='text-xs font-mono text-slate-400 uppercase tracking-wider'>
                          {item.number} · {item.tagline}
                        </span>
                        <h3 className='text-xl font-bold text-white tracking-tight group-hover:text-emerald-300 transition-colors'>
                          {item.title}
                        </h3>
                      </div>
                    </div>
                  </div>

                  <p className='text-slate-300 text-sm sm:text-base leading-relaxed mb-6'>
                    {item.description}
                  </p>

                  {/* Technical Skills Matrix */}
                  <div className='flex flex-wrap gap-1.5 mb-6'>
                    {item.skills.map((skill) => (
                      <span
                        key={skill}
                        className='text-xs font-mono px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/10 text-slate-300'
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Detail Strip */}
                <div className='pt-4 border-t border-white/10'>
                  <p className='text-xs font-mono text-slate-400 leading-relaxed'>
                    <strong className='text-slate-200'>Engineering Focus: </strong>
                    {item.details}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Landscape Video Snapshots */}
      <WorkVideoShowcase />
    </section>
  );
};

export default WhatIBuild;
