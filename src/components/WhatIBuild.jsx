import React from "react";
import { motion } from "framer-motion";
import { capabilities } from "../constants";
import { Layers, Bot, Cloud, ShieldCheck, CheckCircle2, ArrowRight } from "lucide-react";
import EngineeringVisualizer from "./EngineeringVisualizer";

const getIcon = (id) => {
  switch (id) {
    case "fullstack":
      return <Layers className='w-6 h-6 text-emerald-400' />;
    case "ai":
      return <Bot className='w-6 h-6 text-purple-400' />;
    case "cloud":
      return <Cloud className='w-6 h-6 text-blue-400' />;
    case "security":
      return <ShieldCheck className='w-6 h-6 text-emerald-400' />;
    default:
      return <Layers className='w-6 h-6 text-emerald-400' />;
  }
};

const WhatIBuild = () => {
  return (
    <section className='max-w-7xl mx-auto px-6 sm:px-12 py-20 relative z-10'>
      {/* Section Header */}
      <div className='max-w-3xl mb-14'>
        <div className='inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono font-semibold uppercase tracking-wider mb-3'>
          <span>Disciplines & Scope</span>
        </div>
        <h2 className='text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight'>
          Software at the intersection of <span className='text-emerald-gradient'>four disciplines</span>.
        </h2>
        <p className='text-secondary text-base sm:text-lg mt-4 leading-relaxed'>
          Every system I design integrates full-stack product engineering, intelligence via AI services, resilient cloud infrastructure, and security validation from day one.
        </p>
      </div>

      {/* 4 Cards Grid */}
      <div className='grid grid-cols-1 md:grid-cols-2 gap-6 mb-16'>
        {capabilities.map((item, index) => {
          const isViolet = item.color === "violet";
          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`p-8 rounded-2xl obsidian-card border border-white/10 hover:border-${
                isViolet ? "purple" : "emerald"
              }-500/40 transition-all duration-300 flex flex-col justify-between group`}
            >
              <div>
                <div className='flex items-center justify-between mb-6'>
                  <div className='flex items-center gap-3'>
                    <div className='w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:scale-105 transition-transform'>
                      {getIcon(item.id)}
                    </div>
                    <div>
                      <span className='text-xs font-mono text-gray-500 uppercase tracking-wider'>
                        {item.number} · {item.tagline}
                      </span>
                      <h3 className='text-xl font-bold text-white tracking-wide group-hover:text-emerald-400 transition-colors'>
                        {item.title}
                      </h3>
                    </div>
                  </div>
                </div>

                <p className='text-gray-300 text-sm sm:text-base leading-relaxed mb-6'>
                  {item.description}
                </p>

                {/* Technical Skills Pill Matrix */}
                <div className='flex flex-wrap gap-1.5 mb-6'>
                  {item.skills.map((skill) => (
                    <span
                      key={skill}
                      className='text-xs font-mono px-2.5 py-1 rounded-md bg-white/5 border border-white/5 text-gray-300'
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Hover Detail Drawer */}
              <div className='pt-4 border-t border-white/10'>
                <p className='text-xs font-mono text-secondary leading-relaxed'>
                  <strong className='text-gray-200'>Engineering Focus: </strong>
                  {item.details}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Live System Topology Section */}
      <div className='p-8 sm:p-12 rounded-3xl bg-[#0A0C14] border border-white/10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center'>
        <div className='lg:col-span-6 space-y-4'>
          <span className='text-xs font-mono text-emerald-400 uppercase tracking-wider font-semibold'>
            System Architecture Flow
          </span>
          <h3 className='text-2xl sm:text-4xl font-extrabold text-white leading-tight'>
            How the layers <span className='text-emerald-gradient'>interact seamlessly</span>.
          </h3>
          <p className='text-secondary text-sm sm:text-base leading-relaxed'>
            From client frontend interactions to API gateway sanitization, background AI inference queues, and cloud security policies—click or hover each layer in the diagram to inspect its exact runtime responsibility.
          </p>
        </div>

        <div className='lg:col-span-6'>
          <EngineeringVisualizer />
        </div>
      </div>
    </section>
  );
};

export default WhatIBuild;
