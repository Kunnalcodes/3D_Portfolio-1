import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Hero,
  WhatIBuild,
  EngineeringEvolution,
  ProjectGallery,
  SelectedWork,
  ArchitectureLab,
  EngineeringPrinciples,
  HowIThink,
  AiNativeWorkflow,
  CapabilityMap,
} from "../components";
import { ArrowRight, Mail } from "lucide-react";

const Home = () => {
  return (
    <div className='relative z-0 bg-[#08090E] min-h-screen text-[#F1F5F9]'>
      {/* 01. 3D Hero Workstation */}
      <Hero />

      {/* 02. Disciplines & Live System Topology */}
      <div className='bg-gradient-to-b from-[#08090E] via-[#0B0E17] to-[#08090E] border-t border-white/5'>
        <WhatIBuild />
      </div>

      {/* 03. Visual Project Gallery */}
      <div className='bg-[#08090E]'>
        <ProjectGallery />
      </div>

      {/* 04. Engineering Evolution Timeline */}
      <div className='bg-[#0A0D16] border-y border-white/5'>
        <EngineeringEvolution />
      </div>

      {/* 05. Selected Engineering Work & Deep Case Studies */}
      <div className='bg-[#08090E]'>
        <SelectedWork />
      </div>

      {/* 06. Interactive Architecture Lab */}
      <div className='bg-[#0A0D16] border-y border-white/5'>
        <ArchitectureLab />
      </div>

      {/* 07. Engineering Principles */}
      <div className='bg-[#08090E]'>
        <EngineeringPrinciples />
      </div>

      {/* 08. Diagnostic Scenarios */}
      <div className='bg-[#0A0D16] border-y border-white/5'>
        <HowIThink />
      </div>

      {/* 09. Engineering Lifecycle */}
      <div className='bg-[#08090E]'>
        <AiNativeWorkflow />
      </div>

      {/* 10. Technical Capability Matrix */}
      <div className='bg-[#0A0D16] border-t border-white/5'>
        <CapabilityMap />
      </div>

      {/* 11. Direct Contact Callout Section */}
      <section id='contact-cta' className='max-w-7xl mx-auto px-6 sm:px-12 py-24 relative z-10'>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className='p-8 sm:p-14 rounded-3xl obsidian-card border border-white/15 relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-8'
        >
          <div className='absolute -top-24 -right-24 w-72 h-72 rounded-full bg-emerald-500/15 blur-[100px] pointer-events-none' />
          <div className='max-w-2xl space-y-4 relative z-10'>
            <p className='text-[11px] font-mono text-emerald-400 font-semibold uppercase tracking-[0.22em]'>
              Direct Connection
            </p>
            <h2 className='text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight'>
              Have a problem <span className='text-brand-gradient'>worth building</span>?
            </h2>
            <p className='text-slate-300 text-base sm:text-lg leading-relaxed'>
              I&apos;m interested in software engineering opportunities, intelligent systems, full-stack products and security-conscious engineering.
            </p>
          </div>

          <div className='flex flex-wrap items-center gap-4 shrink-0 relative z-10'>
            <Link
              to='/contact'
              className='px-8 py-4 rounded-full bg-emerald-500 hover:bg-emerald-400 text-black font-bold text-sm flex items-center gap-2 shadow-emerald-sm transition-all hover:scale-[1.03]'
            >
              <Mail className='w-4 h-4' />
              <span>Get In Touch</span>
              <ArrowRight className='w-4 h-4' />
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  );
};

export default Home;
