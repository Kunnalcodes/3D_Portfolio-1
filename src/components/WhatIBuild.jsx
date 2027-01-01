import React from "react";
import { motion } from "framer-motion";
import { capabilities } from "../constants";
import { Layers, Bot, Cloud, ShieldCheck } from "lucide-react";
import EngineeringVisualizer from "./EngineeringVisualizer";

const getIcon = (id) => {
  switch (id) {
    case "fullstack":
      return <Layers className='w-5 h-5 text-emerald-600' />;
    case "ai":
      return <Bot className='w-5 h-5 text-pink-600' />;
    case "cloud":
      return <Cloud className='w-5 h-5 text-emerald-600' />;
    case "security":
      return <ShieldCheck className='w-5 h-5 text-pink-600' />;
    default:
      return <Layers className='w-5 h-5 text-emerald-600' />;
  }
};

const WhatIBuild = () => {
  return (
    <section className='max-w-7xl mx-auto px-6 sm:px-12 py-24 relative z-10'>
      {/* Section Header */}
      <div className='max-w-3xl mb-14'>
        <p className='text-[11px] font-mono text-pink-600 font-semibold uppercase tracking-[0.2em] mb-2.5'>
          Disciplines &amp; Scope
        </p>
        <h2 className='text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight'>
          Software at the intersection of <span className='text-emerald-gradient'>four disciplines</span>.
        </h2>
        <p className='text-slate-600 text-base sm:text-lg mt-4 leading-relaxed'>
          Every system I design integrates full-stack product engineering, intelligence via AI services, resilient cloud infrastructure, and security validation from day one.
        </p>
      </div>

      {/* 4 Cards Grid */}
      <div className='grid grid-cols-1 md:grid-cols-2 gap-6 mb-16'>
        {capabilities.map((item, index) => {
          const isPink = index % 2 === 1;
          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className={`p-8 rounded-2xl obsidian-card border transition-all duration-300 flex flex-col justify-between group ${
                isPink ? "hover:border-pink-300" : "hover:border-emerald-300"
              }`}
            >
              <div>
                <div className='flex items-center justify-between mb-6'>
                  <div className='flex items-center gap-3.5'>
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center group-hover:scale-105 transition-transform ${
                        isPink
                          ? "bg-pink-50 border border-pink-100"
                          : "bg-emerald-50 border border-emerald-100"
                      }`}
                    >
                      {getIcon(item.id)}
                    </div>
                    <div>
                      <span className='text-xs font-mono text-slate-400 uppercase tracking-wider'>
                        {item.number} · {item.tagline}
                      </span>
                      <h3 className='text-xl font-bold text-slate-900 tracking-tight group-hover:text-pink-600 transition-colors'>
                        {item.title}
                      </h3>
                    </div>
                  </div>
                </div>

                <p className='text-slate-600 text-sm sm:text-base leading-relaxed mb-6'>
                  {item.description}
                </p>

                {/* Technical Skills Matrix */}
                <div className='flex flex-wrap gap-1.5 mb-6'>
                  {item.skills.map((skill) => (
                    <span
                      key={skill}
                      className='text-xs font-mono px-2.5 py-1 rounded-md bg-slate-50 border border-slate-200/80 text-slate-700'
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Detail Strip */}
              <div className='pt-4 border-t border-slate-100'>
                <p className='text-xs font-mono text-slate-500 leading-relaxed'>
                  <strong className='text-slate-800'>Engineering Focus: </strong>
                  {item.details}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Live System Topology Section */}
      <div className='p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-pink-50/70 via-white to-emerald-50/70 border border-pink-100/80 shadow-card grid grid-cols-1 lg:grid-cols-12 gap-10 items-center'>
        <div className='lg:col-span-6 space-y-4'>
          <span className='text-[11px] font-mono text-emerald-700 uppercase tracking-[0.2em] font-semibold'>
            System Architecture Flow
          </span>
          <h3 className='text-2xl sm:text-4xl font-extrabold text-slate-900 leading-tight'>
            How the layers <span className='text-emerald-gradient'>interact seamlessly</span>.
          </h3>
          <p className='text-slate-600 text-sm sm:text-base leading-relaxed'>
            From client frontend interactions to API gateway sanitization, background AI inference queues, and cloud security policies. Click or hover each layer in the diagram to inspect its exact runtime responsibility.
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
